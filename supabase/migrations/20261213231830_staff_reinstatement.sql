begin;

-- Una cuenta activa no puede leer ni siquiera su perfil con una sesión revocada.
-- Conserva el acceso al perfil para estudiantes que aún deben rotar su clave.
create function staff_private.has_active_session() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.staff_profiles p join auth.sessions s on s.user_id=p.id
 where p.id=auth.uid() and p.active and s.id=(auth.jwt()->>'session_id')::uuid
 and (p.changed_at is null or s.created_at>=p.changed_at))
$$;
revoke all on function staff_private.has_active_session() from public,anon,authenticated;
grant execute on function staff_private.has_active_session() to authenticated;

alter policy profile_read on public.staff_profiles using (
 (id=auth.uid() and staff_private.has_active_session()) or staff_private.role() in ('admin','viewer') or
 (staff_private.role()='student' and (
   exists(select 1 from public.staff_assignments a where a.user_id=staff_profiles.id and staff_private.visible(a.task_id))
   or exists(select 1 from public.staff_observations o where o.user_id=staff_profiles.id)
 ))
);

create function public.staff_reinstate(p_user uuid) returns void language plpgsql security definer set search_path='' as $$
declare was_active boolean;
begin
 if staff_private.role() is distinct from 'admin' then
  raise exception 'Se requiere un administrador activo.' using errcode='42501';
 end if;
 perform pg_advisory_xact_lock(hashtext('staff:assign-and-deactivate'));
 if staff_private.role() is distinct from 'admin' then
  raise exception 'Se requiere un administrador activo.' using errcode='42501';
 end if;
 if p_user is null then raise exception 'Identificador de cuenta inválido.' using errcode='22023'; end if;
 select active into was_active from public.staff_profiles where id=p_user;
 if not found then raise exception 'Cuenta de staff no encontrada.' using errcode='P0002'; end if;
 if was_active then return; end if;

 -- Solo se levanta el bloqueo impuesto por staff_deactivate (o uno ya caducado).
 update auth.users set banned_until=null where id=p_user and
 (banned_until is null or banned_until<=clock_timestamp() or banned_until=timestamptz '9999-12-31 00:00:00+00');
 if not found then
  if not exists(select 1 from auth.users where id=p_user) then
   raise exception 'Cuenta de Auth no encontrada.' using errcode='P0002';
  end if;
  raise exception 'La cuenta tiene otro bloqueo de autenticación.' using errcode='23514';
 end if;
 -- Auth elimina los refresh tokens dependientes. El historial de tareas no
 -- depende de auth.sessions, y las asignaciones retiradas siguen retiradas.
 delete from auth.sessions where user_id=p_user;
 update public.staff_profiles set active=true where id=p_user;
end $$;
revoke all on function public.staff_reinstate(uuid) from public,anon,authenticated;
grant execute on function public.staff_reinstate(uuid) to authenticated;

create or replace function public.staff_assign(p_task uuid,p_ids uuid[]) returns void language plpgsql security definer set search_path='' as $$
begin
 perform staff_private.require_admin();
 perform 1 from public.staff_tasks where id=p_task and completed_at is null and archived_at is null for update;
 if not found then raise exception 'Tarea cerrada o no disponible.'; end if;
 perform pg_advisory_xact_lock(hashtext('staff:assign-and-deactivate'));
 perform staff_private.require_admin();
 if exists(select 1 from unnest(p_ids) u(id) left join public.staff_profiles p on p.id=u.id
 where p.role is distinct from 'student' or p.active is distinct from true)
 then raise exception 'Selecciona estudiantes activos del equipo.'; end if;
 delete from public.staff_assignments where task_id=p_task and withdrawn_at is null
 and not(user_id=any(coalesce(p_ids,'{}'::uuid[])));
 -- Una reasignación explícita reutiliza la fila anterior y sus aperturas cerradas.
 insert into public.staff_assignments as a(task_id,user_id)
 select distinct p_task,id from unnest(p_ids) u(id)
 on conflict (task_id,user_id) do update set withdrawn_at=null where a.withdrawn_at is not null;
end $$;

commit;
