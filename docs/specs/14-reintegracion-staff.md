# 14 · Reintegración de staff

**Historia.** Como administrador quiero devolver el acceso a un integrante dado de baja, conservando su identidad, su historial y el efecto de la baja sobre las tareas (R3.01–R3.04).

- **DADO** un integrante dado de baja, **CUANDO** un administrador confirma «Reintegrar», **ENTONCES** el mismo perfil vuelve a estar activo y la persona puede iniciar sesión con su clave vigente.
- **DADO** el historial del integrante, **CUANDO** se reintegra o se reintenta la misma operación, **ENTONCES** no se duplica ningún perfil, asignación ni registro, y las tareas retiradas permanecen sin esa asignación.
- **DADO** un integrante reintegrado, **CUANDO** el administrador lo asigna explícitamente de nuevo a una tarea, **ENTONCES** se reutiliza el registro de asignación sin recuperar permisos de ejecución antiguos.
- **DADO** un token previo a la reintegración o un actor sin rol de administrador activo, **CUANDO** intenta acceder con la sesión anterior o reintegrar un perfil, **ENTONCES** la operación no se autoriza.
- **DADO** un fallo de lectura tras una reintegración confirmada, **CUANDO** el administrador reintenta, **ENTONCES** se recarga la ficha sin repetir la escritura.

## Pantallas

[Ficha, diálogo y resultado](14-reintegracion-staff/wireframes/reintegracion.md). La ficha usa los mismos patrones de confirmación y reintento de la [baja](12-baja-staff-interfaz.md).

## Verificación

- `node tests/supabase-db.mjs` (Node.js 22.13 o posterior): función Edge y RPC reales contra PostgreSQL/WASM con Auth simulado. Cubre baja y reintegración por el mismo UUID, control de roles, rollback, revocación de sesiones y tokens de refresco, clave temporal, historial y reasignación explícita.
- Chromium local a 390 px con Supabase simulado: botón solo en cuentas dadas de baja, cancelación, carga sin doble clic, fallo de escritura, reintento de lectura sin repetir la escritura, estado final activo y retorno del foco a la ficha.
- [GitHub Pages](https://reverse1406.github.io/Proyecto-Final-Preguntas/dist/) respondió HTTP 200 al verificar el nuevo enlace.

La prueba con Supabase Auth hospedado se realiza después de desplegar la migración y la función, con una cuenta de prueba. Véase [guía de operación](../operacion/supabase.md#3-reintegración-de-staff).
