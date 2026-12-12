begin;

alter table public.staff_profiles add column active boolean not null default true;
alter table public.staff_assignments add column withdrawn_at timestamptz;
alter table staff_private.opens enable row level security;

create or replace function staff_private.role() returns text language sql stable security definer set search_path='' as $$
 select p.role from public.staff_profiles p join auth.sessions s on s.user_id=p.id
 where p.id=auth.uid() and p.active and not p.must_change and s.id=(auth.jwt()->>'session_id')::uuid
 and (p.changed_at is null or s.created_at>=p.changed_at)
$$;
create or replace function public.staff_can_rotate() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.staff_profiles p join auth.sessions s on s.user_id=p.id
 where p.id=auth.uid() and p.active and p.must_change and p.role='student' and s.id=(auth.jwt()->>'session_id')::uuid
 and (p.changed_at is null or s.created_at>=p.changed_at))
$$;
create or replace function staff_private.assigned(t uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.staff_assignments a where a.task_id=t and a.user_id=auth.uid() and a.withdrawn_at is null)
$$;
create or replace function public.staff_close(p_task uuid,p_token uuid) returns void language sql security definer set search_path='' as $$
 update staff_private.opens set closed_at=coalesce(closed_at,clock_timestamp())
 where token=p_token and task_id=p_task and user_id=auth.uid() and staff_private.role()='student'
$$;

alter policy profile_read on public.staff_profiles using (
 (id=auth.uid() and active) or staff_private.role() in ('admin','viewer') or
 (staff_private.role()='student' and (
   exists(select 1 from public.staff_assignments a where a.user_id=staff_profiles.id and staff_private.visible(a.task_id))
   or exists(select 1 from public.staff_observations o where o.user_id=staff_profiles.id)
 ))
);
alter policy assignment_read on public.staff_assignments using (
 withdrawn_at is null and staff_private.visible(task_id)
);

create or replace function public.staff_assign(p_task uuid,p_ids uuid[]) returns void language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_admin();
 perform 1 from public.staff_tasks where id=p_task and completed_at is null and archived_at is null for update;
 if not found then raise exception 'Tarea cerrada o no disponible.'; end if;
 -- La baja y la asignación validan el estado en el mismo orden serial.
 perform pg_advisory_xact_lock(hashtext('staff:assign-and-deactivate'));
 perform staff_private.require_admin();
 if exists(select 1 from unnest(p_ids) u(id) left join public.staff_profiles p on p.id=u.id
 where p.role is distinct from 'student' or p.active is distinct from true)
 then raise exception 'Selecciona estudiantes activos del equipo.'; end if;
 delete from public.staff_assignments where task_id=p_task and withdrawn_at is null
 and not(user_id=any(coalesce(p_ids,'{}'::uuid[])));
 insert into public.staff_assignments(task_id,user_id) select p_task,id from unnest(p_ids) u(id) on conflict do nothing;
end $$;

create function public.staff_deactivate(p_user uuid) returns void language plpgsql security definer set search_path='' as $$
declare target public.staff_profiles; withdrawn timestamptz;
begin
 if staff_private.role() is distinct from 'admin' then
  raise exception 'Se requiere un administrador activo.' using errcode='42501';
 end if;
 perform pg_advisory_xact_lock(hashtext('staff:assign-and-deactivate'));
 if staff_private.role() is distinct from 'admin' then
  raise exception 'Se requiere un administrador activo.' using errcode='42501';
 end if;
 if p_user is null then raise exception 'Identificador de cuenta inválido.' using errcode='22023'; end if;
 if p_user=auth.uid() then raise exception 'No puedes dar de baja tu propia cuenta.' using errcode='23514'; end if;
 select * into target from public.staff_profiles where id=p_user;
 if not found then raise exception 'Cuenta de staff no encontrada.' using errcode='P0002'; end if;
 if target.active and target.role='admin' and not exists(
  select 1 from public.staff_profiles where id<>p_user and role='admin' and active
 ) then raise exception 'Debe quedar un administrador activo.' using errcode='23514'; end if;

 -- GoTrue comprueba banned_until al iniciar sesión. Actualizarlo aquí evita
 -- una segunda operación HTTP que podría confirmar solo parte de la baja.
 update auth.users set banned_until=greatest(banned_until,timestamptz '9999-12-31 00:00:00+00') where id=p_user;
 if not found then raise exception 'Cuenta de Auth no encontrada.' using errcode='P0002'; end if;
 if not target.active then return; end if;

 withdrawn:=clock_timestamp();
 update public.staff_profiles set active=false where id=p_user;
 update public.staff_assignments a set withdrawn_at=withdrawn
 from public.staff_tasks t where t.id=a.task_id and a.user_id=p_user and a.withdrawn_at is null
 and t.completed_at is null and t.archived_at is null;
 -- Cierra el permiso de ejecución sin perder el registro de apertura.
 update staff_private.opens set closed_at=withdrawn where user_id=p_user and closed_at is null;
end $$;
revoke all on function public.staff_deactivate(uuid) from public,anon,authenticated;
grant execute on function public.staff_deactivate(uuid) to authenticated;

commit;
