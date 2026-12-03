begin;
create schema if not exists staff_private;
revoke all on schema staff_private from public;
grant usage on schema staff_private to authenticated;
create table public.staff_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 name text not null, email text not null, role text not null check (role in ('student','admin','viewer')),
 must_change boolean not null default true, changed_at timestamptz
);
create table public.staff_places (
 id uuid primary key default gen_random_uuid(), name text not null check (length(trim(name)) between 1 and 100)
);
create unique index staff_place_name on public.staff_places (lower(trim(name)));
create table public.staff_tasks (
 id uuid primary key default gen_random_uuid(),
 title text not null check (length(trim(title)) between 1 and 180),
 description text not null check (length(trim(description)) between 1 and 3000),
 place_id uuid not null references public.staff_places, due timestamptz not null,
 notes text not null default '' check(length(notes)<=3000),
 completed_at timestamptz, completed_by uuid references public.staff_profiles, archived_at timestamptz
);
create table public.staff_assignments (
 task_id uuid references public.staff_tasks on delete cascade, user_id uuid references public.staff_profiles,
 primary key(task_id,user_id)
);
create index staff_assigned_user on public.staff_assignments(user_id,task_id);
create table public.staff_steps (
 id uuid primary key default gen_random_uuid(), task_id uuid not null references public.staff_tasks on delete cascade,
 position int not null, text text not null check(length(trim(text)) between 1 and 400), done boolean not null default false,
 unique(task_id,position)
);
create table public.staff_observations (
 id uuid primary key default gen_random_uuid(), task_id uuid not null references public.staff_tasks on delete cascade,
 user_id uuid not null references public.staff_profiles, text text not null check(length(trim(text)) between 1 and 3000),
 at timestamptz not null default now()
);
-- El permiso de continuar se entrega únicamente al abrir antes del plazo.
create table staff_private.opens (
 token uuid primary key default gen_random_uuid(), task_id uuid not null, user_id uuid not null, opened_at timestamptz not null default now(),
 session_id uuid not null, closed_at timestamptz,
 foreign key (task_id,user_id) references public.staff_assignments(task_id,user_id) on delete cascade
);
create index staff_open_task_user on staff_private.opens(task_id,user_id);
create function staff_private.sync_profile() returns trigger language plpgsql security definer set search_path='' as $$
declare m jsonb := new.raw_app_meta_data;
begin
 if coalesce(m->>'staff_role','') not in ('admin','student','viewer') then return new; end if;
 insert into public.staff_profiles(id,name,email,role,must_change,changed_at)
 values(new.id,coalesce(nullif(m->>'staff_name',''),new.email),new.email,m->>'staff_role',coalesce((m->>'must_change')::boolean,true),(m->>'staff_changed_at')::timestamptz)
 on conflict(id) do update set name=excluded.name,email=excluded.email,role=excluded.role,must_change=excluded.must_change,changed_at=excluded.changed_at;
 return new;
end $$;
create trigger sync_staff_user after insert or update of raw_app_meta_data,email on auth.users for each row execute function staff_private.sync_profile();

-- El rol y la rotación se leen de la BD y la sesión; un JWT anterior al cambio no desbloquea datos.
create function staff_private.role() returns text language sql stable security definer set search_path='' as $$
 select p.role from public.staff_profiles p join auth.sessions s on s.user_id=p.id
 where p.id=auth.uid() and not p.must_change and s.id=(auth.jwt()->>'session_id')::uuid
 and (p.changed_at is null or s.created_at>=p.changed_at)
$$;
create function staff_private.assigned(t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.staff_assignments a where a.task_id=t and a.user_id=auth.uid())
$$;
create function staff_private.visible(t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select case staff_private.role() when 'admin' then true when 'viewer' then true when 'student' then
 staff_private.assigned(t) and exists(select 1 from public.staff_tasks where id=t and archived_at is null) else false end
$$;
create function staff_private.detail(t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select staff_private.visible(t) and (staff_private.role() in ('admin','viewer') or exists(
 select 1 from public.staff_tasks where id=t and due>statement_timestamp())
 or exists(select 1 from staff_private.opens where task_id=t and user_id=auth.uid() and closed_at is null and session_id=(auth.jwt()->>'session_id')::uuid))
$$;

alter table public.staff_profiles enable row level security;
alter table public.staff_places enable row level security;
alter table public.staff_tasks enable row level security;
alter table public.staff_assignments enable row level security;
alter table public.staff_steps enable row level security;
alter table public.staff_observations enable row level security;
create policy profile_read on public.staff_profiles for select to authenticated using (
 id=auth.uid() or staff_private.role() in ('admin','viewer') or
 (staff_private.role()='student' and exists(select 1 from public.staff_assignments a where a.user_id=id and staff_private.visible(a.task_id)))
);
create policy places_read on public.staff_places for select to authenticated using (staff_private.role() is not null);
create policy task_read on public.staff_tasks for select to authenticated using (staff_private.visible(id));
create policy assignment_read on public.staff_assignments for select to authenticated using (staff_private.visible(task_id));
create policy step_read on public.staff_steps for select to authenticated using (staff_private.detail(task_id));
create policy observation_read on public.staff_observations for select to authenticated using (staff_private.role() in ('admin','student') and staff_private.detail(task_id));
revoke all on public.staff_tasks,public.staff_steps,public.staff_profiles,public.staff_places,public.staff_assignments,public.staff_observations from anon,authenticated,public;
grant select (id,title,description,place_id,due,completed_at,completed_by,archived_at) on public.staff_tasks to authenticated;
grant select on public.staff_steps,public.staff_profiles,public.staff_places,public.staff_assignments,public.staff_observations to authenticated;
grant select on public.staff_profiles to service_role;

create function staff_private.require_admin() returns void language plpgsql stable set search_path='' as $$
begin if staff_private.role() is distinct from 'admin' then raise exception 'Se requiere un administrador.'; end if; end $$;
create function public.staff_place(p_id uuid,p_name text) returns uuid language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_admin();
 if p_id is null then insert into public.staff_places(name) values(trim(p_name)) returning id into p_id;
 else update public.staff_places set name=trim(p_name) where id=p_id; if not found then raise exception 'Lugar no encontrado.'; end if; end if;
 return p_id;
end $$;
create function public.staff_assign(p_task uuid,p_ids uuid[]) returns void language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_admin();
 perform 1 from public.staff_tasks where id=p_task and completed_at is null and archived_at is null for update;
 if not found then raise exception 'Tarea cerrada o no disponible.'; end if;
 if exists(select 1 from unnest(p_ids) u(id) left join public.staff_profiles p on p.id=u.id where p.role is distinct from 'student')
 then raise exception 'Selecciona estudiantes del equipo.'; end if;
 delete from public.staff_assignments where task_id=p_task and not(user_id=any(coalesce(p_ids,'{}'::uuid[])));
 insert into public.staff_assignments(task_id,user_id) select p_task,id from unnest(p_ids) u(id) on conflict do nothing;
end $$;
create function public.staff_create(p_title text,p_description text,p_place uuid,p_due timestamptz,p_notes text,p_steps text[],p_ids uuid[])
returns uuid language plpgsql security definer set search_path='' as $$
declare t uuid;
begin
 perform staff_private.require_admin();
 if coalesce(cardinality(p_steps),0) not between 1 and 80 then raise exception 'Incluye entre 1 y 80 pasos.'; end if;
 insert into public.staff_tasks(title,description,place_id,due,notes) values(trim(p_title),trim(p_description),p_place,p_due,trim(coalesce(p_notes,''))) returning id into t;
 insert into public.staff_steps(task_id,position,text) select t,n,trim(v) from unnest(p_steps) with ordinality as s(v,n);
 perform public.staff_assign(t,p_ids); return t;
end $$;
create function public.staff_open(p_task uuid) returns uuid language plpgsql security definer set search_path='' as $$
declare t public.staff_tasks; v uuid;
begin
 select * into t from public.staff_tasks where id=p_task for update;
 if staff_private.role() is distinct from 'student' or not staff_private.assigned(p_task) or t.archived_at is not null then raise exception 'Tarea no disponible.'; end if;
 if clock_timestamp()>=t.due then raise exception 'El plazo terminó. Ya no puedes abrir esta tarea.'; end if;
 if t.completed_at is not null then return null; end if;
 update staff_private.opens set closed_at=clock_timestamp() where user_id=auth.uid() and session_id=(auth.jwt()->>'session_id')::uuid and closed_at is null;
 insert into staff_private.opens(task_id,user_id,session_id) values(p_task,auth.uid(),(auth.jwt()->>'session_id')::uuid) returning token into v; return v;
end $$;
create function staff_private.require_open(t uuid, tok uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 perform 1 from public.staff_tasks where id=t and archived_at is null and completed_at is null for update;
 if not found or staff_private.role() is distinct from 'student' or not exists(
 select 1 from staff_private.opens where token=tok and task_id=t and user_id=auth.uid() and closed_at is null and session_id=(auth.jwt()->>'session_id')::uuid)
 then raise exception 'La tarea está cerrada o debes abrirla antes del vencimiento.'; end if;
end $$;
create function public.staff_close(p_task uuid,p_token uuid) returns void language sql security definer set search_path='' as $$
 update staff_private.opens set closed_at=coalesce(closed_at,clock_timestamp()) where token=p_token and task_id=p_task and user_id=auth.uid()
$$;
create function public.staff_step(p_task uuid,p_token uuid,p_step uuid,p_done boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_open(p_task,p_token);
 update public.staff_steps set done=p_done where id=p_step and task_id=p_task;
 if not found then raise exception 'Paso no disponible.'; end if;
end $$;
create function public.staff_observe(p_task uuid,p_token uuid,p_text text) returns void language plpgsql security definer set search_path='' as $$
begin perform staff_private.require_open(p_task,p_token);
 insert into public.staff_observations(task_id,user_id,text) values(p_task,auth.uid(),trim(p_text));
end $$;
create function public.staff_complete(p_task uuid,p_token uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_open(p_task,p_token);
 if exists(select 1 from public.staff_steps where task_id=p_task and not done) then raise exception 'Marca todos los pasos antes de confirmar.'; end if;
 update public.staff_tasks set completed_at=clock_timestamp(),completed_by=auth.uid() where id=p_task;
end $$;
create function public.staff_archive(p_task uuid) returns void language plpgsql security definer set search_path='' as $$
begin perform staff_private.require_admin(); update public.staff_tasks set archived_at=coalesce(archived_at,now()) where id=p_task; end $$;
create function public.staff_started() returns table(task_id uuid,user_id uuid) language sql stable security definer set search_path='' as $$
select distinct o.task_id,o.user_id from staff_private.opens o where staff_private.visible(o.task_id)
$$;

-- Limita los permisos de estas funciones sin afectar otras aplicaciones de la base.
do $$ declare f record; begin
 for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid=p.pronamespace where
 n.nspname='staff_private' or (n.nspname='public' and p.proname in ('staff_place','staff_assign','staff_create','staff_open','staff_close','staff_step','staff_observe','staff_complete','staff_archive','staff_started'))
 loop execute format('revoke all on function %s from public,anon,authenticated',f.sig); end loop;
end $$;
grant execute on function staff_private.role(),staff_private.assigned(uuid),staff_private.visible(uuid),staff_private.detail(uuid) to authenticated;
grant execute on function public.staff_place(uuid,text),public.staff_assign(uuid,uuid[]),public.staff_create(text,text,uuid,timestamptz,text,text[],uuid[]),
 public.staff_open(uuid),public.staff_close(uuid,uuid),public.staff_step(uuid,uuid,uuid,boolean),public.staff_observe(uuid,uuid,text),public.staff_complete(uuid,uuid),
 public.staff_archive(uuid),public.staff_started() to authenticated;
-- Editar conserva los identificadores existentes. Solo una instrucción modificada pierde su marca.
create function public.staff_edit(p_task uuid,p_title text,p_description text,p_place uuid,p_due timestamptz,p_notes text,p_steps jsonb,p_ids uuid[])
returns void language plpgsql security definer set search_path='' as $$
declare item jsonb; sid uuid; next_position int:=0; kept uuid[]:='{}';
begin
 perform staff_private.require_admin();
 perform 1 from public.staff_tasks where id=p_task and completed_at is null and archived_at is null for update;
 if not found then raise exception 'Solo puedes editar una tarea activa.'; end if;
 if p_steps is null or jsonb_typeof(p_steps)<>'array' or jsonb_array_length(p_steps) not between 1 and 80
 then raise exception 'Incluye entre 1 y 80 pasos.'; end if;
 update public.staff_steps set position=-position where task_id=p_task;
 for item in select value from jsonb_array_elements(p_steps) loop
  next_position:=next_position+1;
  sid:=nullif(item->>'id','')::uuid;
  if sid is null then
    insert into public.staff_steps(task_id,position,text) values(p_task,next_position,trim(item->>'text')) returning id into sid;
  else
    if sid=any(kept) then raise exception 'Identificador de paso repetido.'; end if;
    update public.staff_steps set position=next_position,text=trim(item->>'text'),
      done=done and text=trim(item->>'text') where id=sid and task_id=p_task;
    if not found then raise exception 'El checklist cambió. Vuelve a abrir la tarea.'; end if;
  end if;
  kept:=array_append(kept,sid);
 end loop;
 delete from public.staff_steps where task_id=p_task and not(id=any(kept));
 update public.staff_tasks set title=trim(p_title),description=trim(p_description),place_id=p_place,due=p_due,notes=trim(coalesce(p_notes,'')) where id=p_task;
 perform public.staff_assign(p_task,p_ids);
end $$;
create function public.staff_initial_notes() returns table(task_id uuid,notes text) language sql stable security definer set search_path='' as $$
 select t.id,t.notes from public.staff_tasks t where staff_private.role()='admin'
 or (staff_private.role()='student' and staff_private.detail(t.id))
$$;
create function public.staff_can_rotate() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.staff_profiles p join auth.sessions s on s.user_id=p.id
 where p.id=auth.uid() and p.must_change and p.role='student' and s.id=(auth.jwt()->>'session_id')::uuid
 and (p.changed_at is null or s.created_at>=p.changed_at))
$$;
revoke all on function public.staff_edit(uuid,text,text,uuid,timestamptz,text,jsonb,uuid[]),public.staff_initial_notes(),public.staff_can_rotate() from public,anon;
grant execute on function public.staff_edit(uuid,text,text,uuid,timestamptz,text,jsonb,uuid[]),public.staff_initial_notes(),public.staff_can_rotate() to authenticated;

create function public.staff_assert_admin() returns void language sql stable security definer set search_path='' as $$ select staff_private.require_admin() $$;
revoke all on function public.staff_assert_admin() from public,anon;
grant execute on function public.staff_assert_admin() to authenticated;
insert into public.staff_places(name) values('Salón Azul'),('Casablanca'),('Patio Interno Da Vinci'),('Patio Calderón');
commit;
