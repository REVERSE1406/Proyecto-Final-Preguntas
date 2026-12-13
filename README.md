<p align="center">
  <img src="docs/assets/banner.svg" alt="Interact2Hack · Parte de turno. Organizador de tareas del staff, Campus USFQ, 19 al 21 de febrero de 2027." width="100%">
</p>

<p align="center">
  <img alt="Supabase: Auth y Postgres" src="https://img.shields.io/badge/Supabase-Auth%20%2B%20Postgres-A46CFB?style=for-the-badge&amp;labelColor=0B0612">
  <img alt="Frontend: JavaScript puro" src="https://img.shields.io/badge/Frontend-JavaScript%20puro-C6A3FF?style=for-the-badge&amp;labelColor=0B0612">
  <img alt="Seguridad: RLS activo" src="https://img.shields.io/badge/Seguridad-RLS%20activo-5B2BB5?style=for-the-badge&amp;labelColor=0B0612">
  <img alt="Evento: 19–21 de febrero de 2027" src="https://img.shields.io/badge/Evento-19%E2%80%9321%20FEB%202027-5CF000?style=for-the-badge&amp;labelColor=0B0612">
</p>

# Interact2Hack · Organizador de tareas

Aplicación interna del staff de Interact2Hack. El administrador publica tareas, edita los lugares, asigna responsables y gestiona usuarios. El estudiante consulta sus asignaciones desde el celular, comparte el checklist con sus compañeros y confirma la ejecución. El calendario permite elegir un día para consultar sus vencimientos.

- **Aplicación:** https://interact2hack-parte-de-turno.chattyounce8.chatgpt.site
- **Repositorio del equipo:** https://github.com/REVERSE1406/Proyecto-Final-Preguntas

## Cómo está hecho

- **Frontend:** HTML, CSS y JavaScript sin compilación, dentro de `dist/`. No requiere instalar dependencias para abrirlo.
- **Backend:** Supabase. Auth para el acceso, Postgres con políticas de acceso por fila (RLS) para los datos y la Edge Function `staff-access` para alta y baja de cuentas, restablecimiento y cambio de contraseña.
- **Esquema:** migraciones versionadas en `supabase/migrations/`. Los cambios de datos operativos pasan por funciones SQL con `security definer`; el rol anónimo no tiene permisos de escritura.
- **Actualización:** la pantalla consulta periódicamente a Supabase para reflejar los cambios de los compañeros.

## Pantallas

La barra superior muestra el logo, las secciones y el menú de cuenta. El administrador ve cinco secciones; el estudiante ve cuatro, porque **Staff** es solo del administrador.

### Acceso

| Pantalla | Quién | Qué hace |
|---|---|---|
| **Iniciar sesión** | Todos | Entrada única con dos pestañas visuales, **Administración** y **Staff**, sobre la imagen de la jornada («Parte de turno», 19–21 FEB 2027, Campus USFQ). Correo, contraseña y botón «Entrar al tablero». ([captura](docs/specs/06-acceso-unico/capturas/entrada-staff.png)) |
| **Elegir contraseña** | Estudiante con clave temporal | Se muestra antes de ver cualquier tarea. Pide una contraseña personal de mínimo 10 caracteres. |

### Secciones principales

| Sección | Quién | Qué muestra |
|---|---|---|
| **Tablero** | Todos | Resume el turno: porcentaje de cumplimiento, vencidas primero, advertencia en las dos horas previas al plazo, indicador del día del evento (01, 02, 03) y filtros por estado. Un clic en el porcentaje abre las tareas completadas. ([captura](docs/specs/03-tablero/capturas/tablero.jpg)) |
| **Tareas** | Todos | Lista de tareas con filtros por estado y lugar; administración también puede filtrar por responsable. El estudiante la ve como «Mis tareas». El administrador puede además ver las **Archivadas** y crear tareas. ([captura](docs/specs/01-publicacion/capturas/publicacion.jpg)) |
| **Calendario** | Todos | Calendario del evento en hora de Ecuador. Al elegir un día lista las tareas que vencen ese día. ([captura](docs/specs/03-tablero/capturas/calendario.jpg)) |
| **Lugares** | Todos | Las cuatro sedes (Salón Azul, Casablanca, Patio Interno Da Vinci y Patio Calderón) con su mapa y el número de tareas de cada una. El administrador puede crear y renombrar lugares. |
| **Staff** | Solo administrador | Equipo de estudiantes con buscador por nombre o correo, tareas asignadas por persona, creación de usuarios y restablecimiento de claves. |

### Ventanas emergentes

| Ventana | Quién | Para qué sirve |
|---|---|---|
| **Detalle de tarea** | Todos | Instrucciones, lugar, plazo, responsables y checklist compartido. El estudiante marca pasos, añade observaciones y confirma la ejecución. ([captura](docs/specs/02-ejecucion/capturas/ejecucion.jpg), [vista móvil](docs/specs/02-ejecucion/capturas/movil.jpg)) |
| **Nueva tarea / Editar tarea** | Administrador | Título, instrucciones, lugar, vencimiento y pasos del checklist. |
| **Asignar responsables** | Administrador | Selecciona uno o varios estudiantes activos para una tarea. |
| **Archivar tarea** | Administrador | Retira la tarea del tablero y conserva su historial. |
| **Nuevo lugar / Editar lugar** | Administrador | Alta y renombrado de sedes sin perder sus tareas. |
| **Crear usuario** | Administrador | Alta de un estudiante. Al terminar aparece **Acceso generado** con la clave temporal. |
| **Restablecer acceso / Clave temporal** | Administrador | Reemplaza la contraseña de un estudiante y muestra la nueva clave temporal para entregarla en privado. |
| **Cuenta** | Todos | Se abre desde el perfil de la barra superior. Muestra el nombre y el correo, y permite cerrar sesión. |

### Pantallas de error

| Pantalla | Cuándo aparece |
|---|---|
| **404 · Página no encontrada** | La dirección no existe. |
| **500 · Error del servicio** | Supabase devuelve 500 durante la carga inicial. |
| **503 · Servicio no disponible** | Supabase devuelve 503 durante la carga inicial. |

Los errores al guardar no cambian de pantalla: se muestran en la vista donde ocurrieron.

## Activar Supabase

1. Crea un proyecto en Supabase. En Authentication habilita el proveedor Email y desactiva el registro público.
2. En una Mac con la CLI de Supabase y Python 3, abre Terminal en esta carpeta y ejecuta `bash scripts/activar.sh`. Usa esta ruta en una base nueva. El asistente vincula el proyecto, aplica todas las migraciones de `supabase/migrations/` en orden (esquema, reglas y baja de staff), publica la función de cuentas, crea el administrador y genera la configuración.
3. Guarda el usuario **admin@interact2hack.ec** y la contraseña fija que muestra el asistente. Los estudiantes reciben una clave temporal desde Staff y deben cambiarla antes de consultar tareas.
4. Publica el contenido de `dist/` después de la activación. Para abrirlo en tu computadora, ejecuta `python3 -m http.server 8000 --directory dist` y visita http://localhost:8000. El acceso desde celulares requiere una dirección HTTPS compartida. En GitHub Pages con publicación desde la raíz, el `index.html` raíz conduce a la app.

**¿Dónde cambio la conexión?** El archivo `dist/config.js` contiene `url` y `publishableKey`. La clave privada solo se introduce en la terminal para crear la cuenta administradora. Consulta [la guía de Supabase](docs/operacion/supabase.md) para los pasos manuales.

**Si ya tienes un proyecto activado antes de la baja de staff,** vincúlalo con `supabase link --project-ref TU_REFERENCIA` si aún no está vinculado. Revisa el historial con `supabase migration list` y confirma que la migración base esté registrada y que solo figuren los cambios esperados antes de usar `supabase db push`. Aplica `202612110001` si está pendiente y después actualiza la función con `supabase functions deploy staff-access --project-ref TU_REFERENCIA --use-api`. Si el esquema base se instaló desde el SQL Editor, no lo ejecutes de nuevo.

## Durante el turno

- **Staff.** Crea usuarios y restablece sus claves. Para asignar la primera tarea, crea primero al menos un estudiante.
- **Baja de staff.** El administrador puede dar de baja una cuenta mediante la acción `deactivate` de `staff-access`. La cuenta no se borra: se bloquea el acceso y se conserva su historial. Se retiran sus asignaciones abiertas: si era la única responsable, la tarea queda sin asignar; si la compartía, sus compañeros conservan la asignación y el avance. Un administrador no puede darse de baja a sí mismo ni dejar el sistema sin un administrador activo. El botón en la pantalla Staff está en desarrollo.
- **Lugares.** Incluye Salón Azul, Casablanca, Patio Interno Da Vinci y Patio Calderón. Renombrar una sede conserva sus tareas.
- **Tareas.** Publica el título, instrucciones, lugar, vencimiento y checklist. La asignación admite varios estudiantes. La tarjeta final permite añadir observaciones.
- **Ejecución.** Cada responsable debe abrir la ficha antes del plazo. Con la ficha abierta puede terminar después. Al salir pierde el permiso de continuar tarde. Las confirmaciones posteriores al plazo conservan la señal «Tardía».
- **Tablero.** Muestra vencidas primero y advierte durante las dos horas anteriores al plazo. El cumplimiento cuenta tareas activas confirmadas una sola vez. Un clic en el porcentaje abre las completadas.
- **Calendario.** Los días se calculan en hora de Ecuador. Cada selección muestra las tareas de ese día.
- **Movimiento.** Las pantallas usan animaciones breves de entrada. Con la preferencia de movimiento reducido del dispositivo se desactivan y el cambio de estado es inmediato.

## Verificación

`python3 .claude/hooks/revisar.py` comprueba trazabilidad y archivos públicos. `node docs/specs/verificacion/demo.mjs` ejecuta casos aislados del recorrido. Para verificar las migraciones en PostgreSQL/WASM instala `npm install --no-save --package-lock=false @electric-sql/pglite@0.6.1` y ejecuta `node tests/supabase-db.mjs`. Las comprobaciones visuales y sus capturas están en [el registro del recorrido](docs/specs/verificacion.md). La prueba final entre dos dispositivos requiere activar el proyecto del equipo.

Para ver las pantallas de error, abre `/404.html`, `/500.html` o `/503.html` al servir `dist/`. El texto «USFQ · Cumbayá, Ecuador» del pie abre la vista previa del 404. Para probar una URL inexistente con estado HTTP 404 real, usa `npx --yes serve dist -p 8000` y abre `/ruta-inexistente`. En producción el alojamiento debe devolver `404.html` como documento de error, sin convertirlo en una respuesta 200.

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| `dist/` | Aplicación publicable: `index.html`, `app.js`, `live.js`, estilos, pantallas de error y recursos. |
| `supabase/` | Migraciones SQL y la Edge Function `staff-access`. |
| `scripts/` | `activar.sh` y `conectar-supabase.py` para preparar un proyecto nuevo. |
| `tests/` | Pruebas de la base de datos sobre PostgreSQL/WASM. |
| `docs/` | PRD, specs numeradas con sus capturas y wireframes, backlog, deuda técnica, notas del cliente y guía de operación. |
| `.claude/` | Revisión automática de trazabilidad y agentes de apoyo del equipo. |
| `archivo/` | Primer avance del proyecto, conservado como referencia. |

## Documentación

- [Descripción del proyecto](docs/fuentes/descripcion-proyecto.md) y [PRD](docs/prd/PRD.md)
- [Historias de usuario](docs/backlog/historias.md) y [deuda técnica](docs/deuda-tecnica.md)
- [Guía de diseño](DESIGN.md)
- [Guía de Supabase](docs/operacion/supabase.md)
- [Registro de verificación](docs/specs/verificacion.md)

