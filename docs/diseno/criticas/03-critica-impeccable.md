# Crítica de la dirección Parte de turno

Martin Bastidas y Ariel Bourgeat · Avance 2

La evaluación A juzgó la dirección sin consultar el detector. La evaluación B ejecutó el detector de Impeccable sobre el HTML y las vistas de Chromium sin consultar la evaluación A. La revisión corresponde a «Parte de turno» en `02-direcciones.html`. Las otras láminas conservan sus diferencias para documentar la comparación.

## Evaluación de diseño

En escritorio (1280 × 900) y móvil (390 × 844), la muestra se reconoce como un relevo de acreditaciones. Lugar, responsables y pasos concretos permanecen juntos. El reloj y el aviso de plazo se distinguen de «En progreso». Big Shoulders Display y Sora vinculan la muestra con Señal Neón.

En la rúbrica de Nielsen la lámina obtuvo 15/20 en los criterios aplicables. Visibilidad, correspondencia con el trabajo, consistencia, reconocimiento y jerarquía obtuvieron 3/4 cada uno. Las cinco heurísticas restantes requieren una interfaz operable. Hubo dos puntos de carga cognitiva: adivinar a qué correspondía «16:00» y volver a situarse entre el aviso y el checklist en escritorio.

## Hallazgos y decisión

| Hallazgo | Gravedad | Decisión y motivo |
|---|---|---|
| Las filas de la lámina medían 24 px y las marcas se leían como una sola línea en el árbol de accesibilidad. | P1 | Aceptado. El componente usa casillas con etiqueta, filas de 48 px y un recuento visible. |
| La hora «16:00» podía confundirse con el inicio de la tarea. | P2 | Aceptado. La ficha identifica la hora con «Plazo» y un día. Junto a ella se muestran el lugar y los responsables. |
| El hueco entre el estado y el progreso llegó a 110 px en escritorio. | P2 | Aceptado. El detalle del brand board usa altura natural. Las insignias, la ficha de la tarea y el checklist se leen seguidos. |
| El encabezado de la lámina se salía de su ancho a 320 px al ampliar el texto al 200 %. | P2 | Aceptado. La versión operativa pasó la prueba a 320 px y la prueba de ampliación al 200 % en escritorio. |
| El escáner estático atribuyó al texto un fondo blanco y señaló tres contrastes bajos. | Informativo | Rechazado. El fondo computado de la lámina es #050307. Ámbar 11,62:1, violeta 5,98:1 y lima 13,61:1. La inspección en navegador tampoco reprodujo la advertencia. |
| Sustituir el violeta por un color señalado como menos común por el detector. | Informativo | Rechazado. #A46CFB pertenece a Señal Neón y supera el mínimo de texto sobre el fondo oscuro. |
| Dos viudas de texto en las láminas de comparación y recomendación de acortar el pie. | P3 | Aceptado para la pieza operativa. Los textos del board se redactaron para su distribución. Las láminas mantienen la evidencia de la comparación. |

**Pregunta para el cliente.** Al recibir el relevo a las 14:00, ¿qué necesita localizar primero el estudiante: el siguiente paso pendiente o el plazo de las 16:00?

**Método.** Impeccable, revisión fijada en `9e460a8`. Los dos informes se sintetizaron después de las lecturas independientes. La evidencia técnica proviene del detector y de vistas de Chromium. La revisión deja los cambios y sus motivos registrados aquí.
