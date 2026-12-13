# Interact2Hack · Organizador de tareas

Aplicación interna del staff. El administrador publica tareas, edita los lugares, asigna responsables y gestiona usuarios. El estudiante consulta sus asignaciones desde el celular, comparte el checklist con sus compañeros y confirma la ejecución. El calendario permite elegir un día para consultar sus vencimientos.

**Equipo:** Martin Bastidas y Ariel Bourgeat.

**Aplicación:** https://interact2hack-parte-de-turno.chattyounce8.chatgpt.site
**Repositorio del equipo:** https://github.com/REVERSE1406/Proyecto-Final-Preguntas

## Activar Supabase

1. Crea un proyecto en Supabase. En Authentication habilita el proveedor Email y desactiva el registro público.
2. En una Mac con la CLI de Supabase y Python 3, abre Terminal en esta carpeta y ejecuta `bash scripts/activar.sh`. Usa esta ruta en una base nueva. El asistente instala el esquema y las reglas, publica la función de cuentas, crea el administrador y genera la configuración.
3. Guarda el usuario **admin@interact2hack.ec** y la contraseña fija que muestra el asistente. Los estudiantes reciben una clave temporal desde Staff y deben cambiarla antes de consultar tareas.
4. Publica el contenido de `dist/` después de la activación. Para abrirlo en tu computadora, ejecuta `python3 -m http.server 8000 --directory dist` y visita http://localhost:8000. El acceso desde celulares requiere una dirección HTTPS compartida. En GitHub Pages con publicación desde la raíz, el `index.html` raíz conduce a la app.

**¿Dónde cambio la conexión?** El archivo `dist/config.js` contiene `url` y `publishableKey`. La clave privada solo se introduce en la terminal para crear la cuenta administradora. La alternativa paso a paso con SQL Editor está en [la guía de Supabase](docs/operacion/supabase.md).

## Durante el turno

- **Staff.** Crea usuarios, restablece sus claves y da de baja a estudiantes con confirmación. El resultado indica qué tareas quedaron sin asignar. Para asignar la primera tarea, crea primero al menos un estudiante.
- **Lugares.** Incluye Salón Azul, Casablanca, Patio Interno Da Vinci y Patio Calderón. Renombrar una sede conserva sus tareas.
- **Tareas.** Publica el título, instrucciones, lugar, vencimiento y checklist. La asignación admite varios estudiantes. La tarjeta final permite añadir observaciones.
- **Ejecución.** Cada responsable debe abrir la ficha antes del plazo. Con la ficha abierta puede terminar después. Al salir pierde el permiso de continuar tarde. Las confirmaciones posteriores al plazo conservan la señal «Tardía».
- **Tablero.** Muestra vencidas primero y advierte durante las dos horas anteriores al plazo. El cumplimiento cuenta tareas activas confirmadas una sola vez. Un clic en el porcentaje abre las completadas.
- **Calendario.** Los días se calculan en hora de Ecuador. Cada selección muestra las tareas de ese día.

## Verificación

`python3 .claude/hooks/revisar.py` comprueba trazabilidad y archivos públicos. `node docs/specs/verificacion/demo.mjs` ejecuta casos aislados del recorrido. Para verificar la migración en PostgreSQL/WASM instala `npm install --no-save --package-lock=false @electric-sql/pglite@0.6.1` y ejecuta `node tests/supabase-db.mjs`. Las comprobaciones visuales y sus capturas están en [el registro del recorrido](docs/specs/verificacion.md). La prueba final entre dos dispositivos requiere activar el proyecto del equipo.

Para ver las pantallas de error, abre `/404.html`, `/500.html` o `/503.html` al servir `dist/`. El texto «USFQ · Cumbayá, Ecuador» del pie abre la vista previa del 404. Para probar una URL inexistente con estado HTTP 404 real, usa `npx --yes serve dist -p 8000` y abre `/ruta-inexistente`. En producción el alojamiento debe devolver `404.html` como documento de error, sin convertirlo en una respuesta 200. Las pantallas 500/503 también se muestran si la carga inicial de una sesión recibe ese código de Supabase; los errores al guardar siguen en la vista donde ocurrieron.

