# Registro de verificación

Fecha de revisión de esta rama · 13 de diciembre de 2026, Ecuador.

| Spec | Recorrido | Resultado y evidencia |
|---|---|---|
| 01 | Publicación con dos responsables y con asignación pendiente | Superado con el adaptador local para cero y dos responsables. [Captura de publicación](01-publicacion/capturas/publicacion.jpg). |
| 02 | Dos cuentas, checklist compartido, plazo y cierre tardío | Superado con el adaptador local y PostgreSQL/WASM. [Captura de ejecución móvil](02-ejecucion/capturas/movil.jpg). |
| 03 | Cumplimiento, selección de día y selección de lugar | Cumplimiento verificado con el adaptador local. La selección de día y la vista de lugares tienen [evidencia visual previa](../cliente/recorrido-visual.html). |
| 04 | Cuenta temporal, cambio obligatorio y aislamiento de datos | Superado con el adaptador local y PostgreSQL/WASM. [Captura del acceso](04-acceso/capturas/acceso.jpg). |
| 12 | Baja de staff, tareas sin asignar y reintentos | Superado en PostgreSQL/WASM y en Chromium con respuestas HTTP simuladas. [Capturas y criterios](12-baja-staff-interfaz.md#resultados). |

El ensayo con cuentas de prueba en el Supabase publicado y dos dispositivos físicos sigue por ejecutar. Los resultados siguientes corresponden a los entornos indicados.

## Prueba ejecutada sobre el adaptador de demostración

El comando `node docs/specs/verificacion/demo.mjs` ejecuta el recorrido con el fixture de pruebas de lógica, almacenes aislados y reloj controlado. Las ejecuciones del 2 y del 13 de diciembre devolvieron código 0 y superaron los cuatro grupos.

| Spec | Comportamiento observado |
|---|---|
| 01 | Renombrar una sede conservó su identificador. Se guardaron título, observación y dos responsables. Una segunda tarea se guardó sin asignación. |
| 02 | El segundo responsable leyó el paso marcado por el primero. Se rechazó el cierre incompleto. La ficha abierta antes del plazo permitió un cierre tardío. Se rechazó una segunda confirmación. |
| 03 | Los datos de cumplimiento aumentaron en una tarea. Se rechazó abrir una tarea pendiente justo al vencer. |
| 04 | Una cuenta recién creada necesitó cambiar su contraseña. La clave anterior dejó de servir. Una cuenta ajena a la tarea no pudo consultarla ni abrirla mediante el adaptador. |

La prueba usa Node y no cubre la presentación visual, dos dispositivos ni las políticas de la base de datos. La comparación de capturas y la validación en el proyecto conectado se registran por separado.

La interfaz publicada utiliza el adaptador de Supabase. El fixture de Node se mantiene fuera de dist y se usa únicamente para pruebas aisladas.

## Recorrido verificado en navegador

[Ver las seis capturas](../cliente/recorrido-visual.html). En la interfaz real con un adaptador aislado, el administrador publicó «Verificar las pulseras de ingreso» en Casablanca para Ana Torres. Ana inició sesión, marcó los dos pasos y confirmó. El tablero pasó de cuatro a cinco tareas completas sobre nueve. La selección de febrero mostró las nueve en su fecha. Una ficha compartida se abrió en una ventana de 390 px. El acceso publicado exige configuración de Supabase.


## Salida de pruebas del 13 de diciembre

```text
$ python3 .claude/hooks/revisar.py
Revisión estática completada: trazabilidad, wireframes y publicación de claves.

$ node docs/specs/verificacion/demo.mjs
01 · Lugar editable y tareas con dos o cero responsables guardadas.
04 · Cambio de clave obligatorio y aislamiento de asignaciones en el adaptador local.
02 · Avance compartido, cierre tardío desde la ficha abierta y bloqueo de confirmación duplicada.
03 · El cierre suma una tarea. Abrir una tarea pendiente en el instante exacto del límite se rechaza.

$ node tests/supabase-db.mjs
OK · RLS, permisos, rotación, checklist compartido, apertura, vencimiento, cierre y archivo.
OK · Baja: rollback atómico, bloqueo de Auth en BD, historial, reasignación, corresponsabilidad, JWT previo y último administrador.

Chromium con respuestas HTTP simuladas
OK · Chromium a 390 px y escritorio: cancelación por teclado, baja con 503 recuperable, resultado, corresponsable e historial.
OK · Escritura interrumpida, formulario preservado, lectura posterior fallida y reintento sin duplicar una escritura confirmada.
OK · Checklist: el último valor guardado se conserva durante el fallo y el reintento se muestra junto al paso.
OK · Una creación sin respuesta conserva el formulario y evita repetir la escritura a ciegas.
OK · Texto literal en nombre y título, atributo SVG escapado, sin errores JavaScript.
```

`node --check dist/app.js`, `node --check dist/live.js` y `git diff --check` finalizaron con código 0.

## Auditoría de renderizado

| Uso de `innerHTML` en `dist/app.js` | Comprobación |
|---|---|
| Encabezado | Nombre, iniciales y valores de los atributos variables pasan por `esc()`. |
| Vista principal | Los renderizadores escapan títulos, descripciones, nombres y demás texto de usuario. |
| Mapa compacto | Se asigna una cadena vacía. |
| Mapa de escritorio | `data-for` pasa por `esc()`. Las coordenadas proceden de medidas del DOM. |
| Diálogos | Se escapan encabezados, nombres y títulos del resultado de baja. Los mensajes de error se insertan con `textContent`. |

## Evidencia de pull requests

| PR | Trabajo integrado en `main` | Evidencia disponible |
|---|---|---|
| [#3](https://github.com/REVERSE1406/Proyecto-Final-Preguntas/pull/3) | Entrada única | Descripción y plan de prueba del PR. |
| [#4](https://github.com/REVERSE1406/Proyecto-Final-Preguntas/pull/4) | Animaciones, búsquedas y mapa | Verificación descrita por el autor en el PR. |
| [#5](https://github.com/REVERSE1406/Proyecto-Final-Preguntas/pull/5) | Baja de staff en el backend | Verificación descrita en el PR y prueba de base ejecutada el 13 de diciembre. |
| [#6](https://github.com/REVERSE1406/Proyecto-Final-Preguntas/pull/6) | Pantallas 404, 500 y 503 | Verificación descrita por el autor en el PR. |

En #3, #4 y #5, GitHub registra el merge por la misma cuenta que abrió cada PR. La revisión formal y los comentarios en la conversación del PR estaban vacíos al consultar GitHub el 13 de diciembre. Falta adjuntar la revisión humana independiente que el equipo pueda respaldar.

## Cotejo con la consigna de entrega

Se usó la consigna «Entrega final: herramienta de organización de staff del Interact2Hack» compartida en la conversación. La página oficial de D2L queda por cotejar directamente.

| Punto | Comprobación |
|---|---|
| Aplicación y entrega | El README identifica al equipo, la URL publicada y las instrucciones para ejecutar. El enlace del commit integrado, la URL y las dos cuentas de prueba se presentan en D2L. |
| Harness y trazabilidad | Existen `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, las reglas del flujo y las carpetas de PRD, backlog, specs, cliente y deuda. Esta rama añade su spec y wireframe. |
| Evidencia del cliente | [El acta del 2 de diciembre](../cliente/demo-2-dic.md#acta-de-la-presentación) todavía requiere el registro real de la conversación. |
| Seguridad | El hook comprobó los archivos públicos y la exclusión de `.env.local`. Las pruebas locales verificaron RLS y la baja. Las credenciales de las cuentas de revisión se manejan fuera del repositorio. |
