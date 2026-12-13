# 12 · Baja de staff y recuperación de guardado

**Historia.** Como administrador quiero retirar el acceso de un estudiante y saber qué tareas debo reasignar. Como integrante del equipo quiero recuperar una escritura fallida desde el control que utilicé. Cubre R3.01–R3.04 y R13.02–R13.05.

| DADO | CUANDO | ENTONCES |
|---|---|---|
| Un estudiante activo y un administrador | Se abre la baja y luego se cancela | La cuenta y sus asignaciones se conservan |
| El estudiante tiene tareas abiertas, solo y con corresponsables | El administrador confirma la baja | Se desactiva su acceso y se muestran las tareas que ahora no tienen responsable. Se conservan el progreso compartido y el historial |
| El cambio no se pudo guardar | La interfaz recibe el error de escritura | Muestra el error y «Reintentar» junto a la acción. Conserva los datos de la vista |
| La escritura sí se guardó | Falla la lectura siguiente | El reintento actualiza los datos sin repetir la escritura |
| Un nombre o título contiene caracteres HTML | Se muestra dentro de la baja | Se lee como texto |

## Pantallas

[Confirmación, resultado y error de guardado](12-baja-staff-interfaz/wireframes/baja.md).

## Archivos

| Archivo | Función |
|---|---|
| dist/app.js | Confirmación, resultado, escape de texto y recuperación junto al control |
| dist/live.js | Conexión con la baja existente y estado de los perfiles |
| dist/styles.css | Disposición del aviso junto al control |
| dist/index.html | Nombre accesible del diálogo |
| docs/specs/verificacion.md | Resultados técnicos, recorridos y revisión humana |

## Verificación

Comprobar la cancelación, la baja, una tarea con corresponsable y el resultado vacío. Simular un fallo de escritura en el navegador y otro después de una escritura confirmada. Comprobar que los valores escritos se conservan y que la petición de guardado se emite una sola vez si falla únicamente la lectura. Verificar a 390 px y con teclado.


## Resultados

Se usó el código real de la interfaz y del adaptador en Chromium con respuestas de Supabase simuladas. PostgreSQL/WASM y el adaptador de demostración se ejecutaron por separado. [Consultar las salidas](verificacion.md#salida-de-pruebas-del-13-de-diciembre).

| Captura | Comparación con el wireframe |
|---|---|
| [Confirmación a 390 px](12-baja-staff-interfaz/capturas/confirmacion-390.jpg) | Identifica a la persona, describe el efecto y pide confirmar. La cancelación devuelve el foco al botón de origen. |
| [Error y reintento a 390 px](12-baja-staff-interfaz/capturas/reintento-390.jpg) | El aviso y el botón aparecen junto a «Confirmar baja». |
| [Resultado en escritorio](12-baja-staff-interfaz/capturas/resultado-escritorio.jpg) | Muestra la baja y únicamente la tarea que quedó sin responsable en el recorrido. La tarea compartida conserva el otro responsable y el avance. |

La revisión adversarial detectó riesgos de repetir escrituras tras perder su respuesta, conservar avisos de diálogos cerrados y mover el foco al actualizar el checklist. Se ajustaron esos casos y se ejecutaron de nuevo las pruebas del navegador. La decisión de revisión humana corresponde al PR.

El servidor actual confirma la baja sin devolver los identificadores de tareas afectadas. La interfaz cruza asignaciones leídas inmediatamente antes y después de la operación. Un cambio simultáneo de otro administrador puede modificar la lista presentada. Para una escritura sin respuesta que podría duplicar un alta o una observación, la interfaz pide comprobar el resultado antes de repetirla.
