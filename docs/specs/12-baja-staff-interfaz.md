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
| docs/specs/verificacion.md | Resultados técnicos, recorridos y revisión humana |

## Verificación

Comprobar la cancelación, la baja, una tarea con corresponsable y el resultado vacío. Simular un fallo de escritura en el navegador y otro después de una escritura confirmada. Comprobar que los valores escritos se conservan y que la petición de guardado se emite una sola vez si falla únicamente la lectura. Verificar a 390 px y con teclado.
