# Avance 1 · Entrevista para la herramienta de staff

El registro conserva las preguntas del Avance 1 y las respuestas confirmadas por el equipo para esta entrega. La última columna contrasta cada hipótesis inicial con su respuesta. Una cuestión que la respuesta deja abierta se identifica con su código S en el PRD.


## Usuarios y perfiles

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-01 | Media | Si hay dos administradores, ¿uno puede modificar las tareas creadas por el otro? | sí. Ambos administran todas las tareas del evento. | Todos los administradores pueden administrar todas las tareas. | Confirmado |
| P-02 | Media | Si un estudiante deja de participar durante el evento, ¿debe conservarse el historial de las tareas que completó? | sí. Se desactiva su acceso, pero se conserva el historial. | Se desactiva la cuenta y se conserva el historial. | Confirmado |
| P-03 | Alta | Si se desactiva a un estudiante con tareas pendientes, ¿esas tareas deben quedar sin asignar o reasignarse automáticamente? | quedan sin asignar y un administrador las reasigna manualmente. | Quedan sin asignar y visibles para reasignación manual. | Confirmado para baja del único responsable. Pendiente: baja con corresponsable (S3). |

## Acceso

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-04 | Media | Cuando se registra a un estudiante, ¿cómo debe recibir sus datos de acceso: correo, entrega privada u otro medio? | el administrador los entrega de forma privada antes del evento. | Un administrador entrega el acceso de forma privada. | Confirmado |
| P-05 | Alta | Si un estudiante olvida su contraseña durante el evento, ¿la recupera por sí mismo o la restablece un administrador? | un administrador restablece el acceso durante el evento. | El administrador puede restablecer el acceso. | Confirmado |

## Tareas y checklist

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-06 | Alta | ¿Qué datos mínimos debe completar un administrador para publicar una tarea? | título, descripción, lugar, fecha y hora límite, y al menos un paso. La asignación puede hacerse después. | Título, descripción, lugar, plazo y al menos un paso. | Confirmado |
| P-07 | Media | ¿Se permite publicar una tarea que todavía no tiene pasos en su checklist? | no; debe tener al menos un paso. | No; se exige al menos un paso para publicarla. | Confirmado |
| P-08 | Media | Cuando un estudiante realiza el checklist, ¿puede completar sus pasos en cualquier orden? | sí; no hay orden obligatorio. | Los pasos pueden marcarse en cualquier orden. | Confirmado |
| P-09 | Media | Si un estudiante marca un paso por error, ¿puede desmarcarlo antes de confirmar la tarea? | sí, mientras la tarea no esté confirmada. | Sí, hasta que la tarea sea confirmada. | Confirmado |
| P-10 | Alta | Si el administrador modifica un paso que ya estaba marcado, ¿debe conservarse o reiniciarse esa marca? | se reinicia únicamente la marca del paso editado. | Se reinicia la marca del paso modificado. | Confirmado |
| P-11 | Media | Si se retira una tarea que ya tiene actividad, ¿debe archivarse en lugar de eliminarse definitivamente? | se archiva y deja de aparecer entre las tareas activas. | Se archiva y no aparece como activa. | Confirmado |

## Asignación

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-12 | Alta | Si una tarea se asigna a dos estudiantes, ¿comparten un único checklist o cada uno debe completar su propia copia? | comparten un checklist único. | Los asignados comparten un único checklist. | Confirmado |
| P-13 | Alta | Si uno de los responsables completa todos los pasos de una tarea compartida, ¿la tarea queda lista para confirmar por cualquiera de ellos? | cualquiera de los responsables puede confirmarla cuando todos los pasos estén marcados. | Cualquiera de los responsables puede confirmarla. | Confirmado |
| P-14 | Media | Si cambia el responsable de una tarea ya iniciada, ¿el nuevo estudiante debe conservar el avance registrado? | sí; el nuevo responsable recibe el avance existente. | El progreso existente se conserva. | Confirmado |

## Ejecución y estados

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-15 | Alta | Cuando se marca el primer paso, ¿la tarea debe pasar automáticamente de Pendiente a En progreso? | sí; pasa automáticamente de Pendiente a En progreso. | Sí, el cambio ocurre al marcar el primer paso. | Confirmado |
| P-16 | Alta | Cuando se completa el último paso, ¿la tarea se cierra automáticamente o requiere pulsar «Confirmar»? | requiere una confirmación explícita. | Hace falta una confirmación explícita. | Confirmado |
| P-17 | Alta | Después de la confirmación del estudiante, ¿el administrador debe aprobar la tarea para considerarla finalizada? | no; al confirmar, la tarea queda finalizada. | No; confirmar la deja finalizada. | Confirmado |
| P-18 | Media | Al confirmar una tarea, ¿es obligatorio adjuntar una fotografía u otra evidencia? | no. Una fotografía u otra evidencia es opcional. | No es obligatorio adjuntar evidencia. | Confirmado |

## Observaciones

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-19 | Media | Si surge un problema en un paso, ¿la observación debe asociarse a ese paso o a la tarea completa? | a la tarea completa. | Las observaciones se registran a nivel de tarea. | Confirmado |
| P-20 | Media | Cuando un estudiante escribe una observación, ¿los otros responsables de esa tarea pueden verla? | los responsables asignados y los administradores. | Es visible para responsables y administradores. | Confirmado |

## Tablero de cumplimiento

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-21 | Alta | Al abrir el tablero, ¿qué debe destacarse primero: tareas vencidas, próximas a vencer o avance por estudiante? | primero tareas vencidas, luego próximas a vencer. El avance por estudiante queda como filtro. | Se destacan vencidas y próximas a vencer. | Confirmado |
| P-22 | Alta | ¿Cuántas horas antes del plazo una tarea debe mostrarse como «Próxima a vencer»? | dos horas antes de la fecha y hora límite. | Se marca 24 horas antes de su vencimiento. | Descartado: la respuesta fija dos horas. Pendiente: instante exacto (S5). |
| P-23 | Alta | ¿El porcentaje de cumplimiento debe calcularse por tareas confirmadas o por pasos marcados? | el indicador principal usa tareas confirmadas. El detalle de una tarea muestra pasos marcados. | Se calcula por tareas confirmadas. | Confirmado para el numerador. Pendiente: denominador (S2). |

## Vencimientos

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-24 | Alta | Si una tarea vence con pasos pendientes, ¿el estudiante todavía puede terminarla después del plazo? | sí, pero se mantiene marcada como tardía en el tablero. | Puede completarse, pero queda señalada como tardía. | Confirmado |
| P-25 | Media | Cuando una tarea está próxima a vencer, ¿basta un aviso en el tablero o se necesita un mensaje externo? | con un aviso dentro de la web. No se usan mensajes externos en la primera versión. | Solo se muestra un aviso dentro de la web. | Confirmado |

## Contexto de uso

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-26 | Media | Durante el evento, ¿el staff trabajará principalmente desde celulares o desde computadoras? | principalmente celulares durante el evento. | El uso principal será desde celulares. | Confirmado |
| P-27 | Alta | Si se pierde internet después de marcar un paso, ¿el sistema debe permitir guardar y sincronizar el avance más tarde? | no. La herramienta requiere conexión e informa si un cambio no se guardó. | Se requiere conexión; se avisa si no se guardó. | Confirmado |
| P-28 | Media | ¿Cuántas personas esperan que utilicen la herramienta al mismo tiempo en el momento de mayor actividad? | hasta 60 personas durante el momento de mayor actividad. | Se planifica inicialmente para unas 100 conexiones simultáneas. | Descartado |

## Marca y diseño

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-29 | Baja | ¿Existe una identidad visual oficial de Interact2Hack que debamos respetar en la herramienta? | se usará la identidad provisional de Interact2Hack hasta recibir recursos oficiales. | Se usa una identidad provisional hasta recibir la oficial. | Confirmado como condición temporal. Ya se recibieron los recursos Señal Neón. |

## Alcance

| ID | Prioridad | Pregunta | Respuesta del cliente | Supuesto inicial | Resultado |
|---|---|---|---|---|---|
| P-30 | Alta | Para la primera versión, ¿qué funcionalidades deben quedar explícitamente fuera del producto? | app nativa, correos o mensajes automáticos, exportaciones, idiomas adicionales y evidencia obligatoria. | Sin app nativa, correos automáticos, exportaciones ni idiomas adicionales. | Confirmado |
| P-31 | Media | ¿La herramienta será utilizada solo en esta edición de Interact2Hack o debe servir también para eventos futuros? | la primera versión se usa en esta edición; después se evaluará su reutilización para futuros eventos. | La primera versión atenderá una sola edición. | Confirmado |
