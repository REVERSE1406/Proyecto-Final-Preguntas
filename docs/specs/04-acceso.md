# 04 · Acceso y alta de estudiantes

**Historia.** Como coordinador quiero entregar a cada estudiante una clave temporal, de modo que pueda escoger su propia contraseña antes de abrir sus tareas. Cubre R1.02–R1.06, R12.02–R12.04 y R13.02.

| Dado | Cuando | Entonces |
|---|---|---|
| Un administrador autenticado | Registra nombre y correo de un estudiante | Se crea una identidad con clave temporal |
| Una cuenta con cambio pendiente | Entra por primera vez | Solo tiene acceso a su perfil y al cambio de clave |
| La nueva contraseña ya se guardó | Se inicia la nueva sesión | La base permite leer las tareas asignadas |
| Un estudiante sin asignación | Consulta su tablero | Recibe cero tareas |
| Una tarea abierta antes del vencimiento | Llega el plazo y el estudiante permanece en el detalle | Puede terminar y confirmar |
| Una tarea vencida | Intenta abrirla de nuevo | La base rechaza la apertura |

## Pantallas

[Acceso, cambio de clave y equipo](04-acceso/wireframes/acceso.txt).

## Archivos

| Archivo | Función |
|---|---|
| supabase/migrations/202612020001_staff.sql | Tablas, claves, políticas por rol, permisos, operaciones compartidas y reloj de servidor |
| supabase/functions/staff-access/index.ts | Alta, restablecimiento y rotación de claves |
| supabase/config.toml | Configuración de la Edge Function |
| dist/live.js | Adaptador de Auth, PostgREST y Edge Functions |
| dist/config.js | URL de proyecto y clave pública |
| scripts/conectar-supabase.py | Alta inicial del administrador y configuración |
| tests/supabase-db.mjs | Prueba de integración PostgreSQL con identidades de prueba |

## Verificación y resultados

La migración se ejecutó sobre PostgreSQL/WASM con PGlite 0.6.1. El arnés simula las tablas de identidad y los identificadores de sesión usados por Supabase Auth. La prueba cubre asignación, lectura por rol, cambio obligatorio, bloqueo de sesiones anteriores, progreso compartido, observaciones, confirmación, archivo y apertura antes/después del vencimiento. Ejecutar con `npm install --no-save --package-lock=false @electric-sql/pglite@0.6.1` y `node tests/supabase-db.mjs` desde la raíz. La aplicación publicada no depende de ese paquete de pruebas.

**Pendientes.** Ejecutar Authentication y la Edge Function en el proyecto del equipo, verificar el cambio en dos dispositivos físicos y registrar los resultados de clase. El despliegue requiere la referencia y las credenciales del propietario de la instancia.
