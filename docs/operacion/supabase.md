# Conectar la aplicación a tu proyecto Supabase

La aplicación usa Supabase Auth, Postgres y una Edge Function para altas, bajas, reintegración, restablecimiento y cambio de contraseña. En una instalación nueva el tablero empieza vacío y el catálogo ya incluye los cuatro espacios. Una configuración vacía mantiene la pantalla de acceso bloqueada.

## 1. Crear y preparar el proyecto

1. En Supabase crea un proyecto. Guarda su contraseña de base de datos. En Authentication → Sign In / Providers, habilita Email y desactiva el registro público. Las cuentas del staff las crea el administrador. El frontend necesita la Data API con el esquema public habilitado.
2. Desde la raíz del repositorio, ejecuta `supabase login`, `supabase link --project-ref TU_REFERENCIA` y `supabase db push --dry-run`. Confirma la referencia y la lista de migraciones pendientes antes de ejecutar `supabase db push`. En una instalación nueva se aplican las migraciones de esquema, baja y reintegración en orden.
3. Con las migraciones aplicadas, ejecuta `supabase functions deploy staff-access --project-ref TU_REFERENCIA --use-api`. La configuración de `supabase/config.toml` deja la verificación del token a la función, que consulta Supabase Auth en cada petición. La función obtiene `SUPABASE_URL`, `SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` del entorno de Supabase. En instalaciones personalizadas deben estar configuradas en el entorno de la función.
4. Ejecuta `python3 scripts/conectar-supabase.py`. Introduce la Project URL, la **publishable key** y la **secret key** solicitadas. También se admiten las claves heredadas anon y service_role en sus campos correspondientes. El script solicita la clave privada sin mostrarla, crea el administrador y escribe en dist/config.js únicamente los dos valores públicos. Guarda en privado la contraseña que se imprime una vez. El usuario fijo es **admin@interact2hack.ec**. Una segunda ejecución conserva su clave.
5. Vuelve a publicar la carpeta `dist/` o ejecuta `python3 -m http.server 8000 --directory dist` y abre http://localhost:8000. Para la prueba entre dos dispositivos, abre la misma URL publicada con el mismo config.js. Accede como administrador, crea una cuenta desde Equipo y entrega al estudiante la clave temporal en privado. Debe elegir una nueva antes de ver tareas.

Si el esquema base se instaló desde el SQL Editor, compara primero el esquema y el historial de migraciones. No vuelvas a ejecutar `202612020001_staff.sql` si sus objetos ya existen. Las credenciales privadas permanecen en Supabase y en la sesión interactiva del script. La configuración pública puede versionarse. El acceso inicial temporal queda bloqueado por la base incluso si se omite la pantalla de cambio. Mantén desactivada la inscripción pública del proyecto.

## 2. Baja de staff en producción

En [ProyectoWebFinal](https://supabase.com/dashboard/project/agpcspbavuismseodyol), el 12 de diciembre de 2026 (hora de Quito) se confirmó la migración `202612110001` en el historial y se activó la versión 3 de `staff-access`. Se comprobaron las columnas `staff_profiles.active` y `staff_assignments.withdrawn_at`, la RPC `staff_deactivate(uuid)` y que `anon` no tiene permiso para ejecutarla. El endpoint respondió `200` a `OPTIONS` y `405` a `GET`. No se desactivaron cuentas de producción durante el despliegue.

Para comprobar la baja de punta a punta, usa una cuenta de staff de prueba. Asígnale una tarea abierta individual y otra compartida, y registra avance antes de la baja. Con una sesión de administrador, llama `POST /functions/v1/staff-access` con `{"action":"deactivate","userId":"<uuid de la cuenta de prueba>"}`; debe responder `200` con `{"ok":true}`. Verifica que la primera tarea queda sin asignar, que la segunda conserva al otro responsable y su avance, que el historial sigue disponible y que la cuenta de prueba no puede iniciar sesión ni usar los datos de la app con su sesión anterior. Las pruebas automatizadas se ejecutan con `node tests/supabase-db.mjs`.

## 3. Reintegración de staff

Para actualizar un proyecto existente, aplica `20261213231830_staff_reinstatement.sql` con `supabase db push` y después vuelve a desplegar `staff-access` con el comando del paso 3. Haz ambos pasos antes de publicar la interfaz: la versión anterior de la función no reconoce `reinstate`.

Si al confirmar aparece «Operación desconocida» o «El servidor aún no admite la reintegración», comprueba el proyecto al que apunta `dist/config.js` en la versión publicada. En ese proyecto, confirma que el historial de migraciones contiene `20261213231830`, que existe `public.staff_reinstate(uuid)` y que la versión activa de `staff-access` contiene la acción `reinstate`. Un despliegue de GitHub Pages actualiza la interfaz, no Supabase.

En [ProyectoWebFinal](https://supabase.com/dashboard/project/agpcspbavuismseodyol) quedaron verificadas la migración `20261213231830` y la versión 4 de `staff-access`. La RPC está disponible para `authenticated` (con control de administrador dentro de la RPC), pero no para `anon`. El endpoint público respondió `200` a `OPTIONS` y `405` a `GET`; esta comprobación no reintegra cuentas ni sustituye la prueba con una cuenta de staff de prueba.

El administrador puede seleccionar **Staff → Reintegrar**, o enviar `{"action":"reinstate","userId":"<uuid de la cuenta>"}` al endpoint `POST /functions/v1/staff-access` con su sesión. Un éxito o un reintento sobre una cuenta ya activa devuelve `200 {"ok":true}`. La función devuelve `400` ante un UUID inválido, `401` si falta la sesión o no es válida, `403` sin rol de administrador activo, `404` ante una cuenta inexistente y `409` si existe un bloqueo de Auth independiente de la baja.

Con la misma cuenta de prueba usada en la baja, confirma que la ficha vuelve a activa, que su sesión anterior sigue sin acceso y que puede iniciar una nueva con su clave vigente. Comprueba que no se recuperan las asignaciones retiradas automáticamente. Asigna de nuevo una tarea abierta y verifica que puede ejecutarla con la nueva sesión y que conserva el historial previo.

## Comprobación en tu instancia

Abre dos sesiones independientes. Desde Admin crea una tarea con dos pasos para Ana y Leo. Entra como Ana y comprueba que completar un paso se refleja en Leo después de actualizar. Una tercera cuenta sin asignación debe recibir la lista vacía. Completa el segundo paso como Leo y confirma. El tablero debe sumar una sola tarea. En una tarea adicional abre el detalle antes del vencimiento, espera y confirma sin salir. Con otra tarea, espera hasta el plazo antes de abrirla para verificar el bloqueo.

Si el formulario no permite entrar, revisa dist/config.js en la **versión publicada**. Un error de función al crear cuentas suele indicar que falta el despliegue de staff-access. Si ya existe una cuenta con el correo de coordinación y carece de perfil administrador, revisa su propietario en Authentication antes de continuar. La creación del administrador se detiene en ese caso.

## Referencias de integración

- [Políticas de acceso por fila](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Autenticación de Edge Functions](https://supabase.com/docs/guides/functions/auth)
- [Creación administrativa de usuarios](https://supabase.com/docs/reference/javascript/auth-admin-createuser)
- [Actualización administrativa de credenciales](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid)
