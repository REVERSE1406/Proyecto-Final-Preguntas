# Avance 1 · Preguntas y respuestas del cliente

Las preguntas, prioridades y temas proceden del código del Avance 1. Las respuestas se reproducen tal como figuran en el registro que el equipo ratificó en esta conversación. El formulario guarda las entradas en el navegador de quien realizó la sesión. La columna de respuesta conserva el texto ratificado por el equipo.

## Usuarios y perfiles

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-01 | Media | Si hay dos administradores, ¿uno puede modificar las tareas creadas por el otro? | sí. Ambos administran todas las tareas del evento. |
| P-02 | Media | Si un estudiante deja de participar durante el evento, ¿debe conservarse el historial de las tareas que completó? | sí. Se desactiva su acceso, pero se conserva el historial. |
| P-03 | Alta | Si se desactiva a un estudiante con tareas pendientes, ¿esas tareas deben quedar sin asignar o reasignarse automáticamente? | quedan sin asignar y un administrador las reasigna manualmente. |

## Acceso

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-04 | Media | Cuando se registra a un estudiante, ¿cómo debe recibir sus datos de acceso: correo, entrega privada u otro medio? | el administrador los entrega de forma privada antes del evento. |
| P-05 | Alta | Si un estudiante olvida su contraseña durante el evento, ¿la recupera por sí mismo o la restablece un administrador? | un administrador restablece el acceso durante el evento. |

## Tareas y checklist

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-06 | Alta | ¿Qué datos mínimos debe completar un administrador para publicar una tarea? | título, descripción, lugar, fecha y hora límite, y al menos un paso. La asignación puede hacerse después. |
| P-07 | Media | ¿Se permite publicar una tarea que todavía no tiene pasos en su checklist? | no; debe tener al menos un paso. |
| P-08 | Media | Cuando un estudiante realiza el checklist, ¿puede completar sus pasos en cualquier orden? | sí; no hay orden obligatorio. |
| P-09 | Media | Si un estudiante marca un paso por error, ¿puede desmarcarlo antes de confirmar la tarea? | sí, mientras la tarea no esté confirmada. |
| P-10 | Alta | Si el administrador modifica un paso que ya estaba marcado, ¿debe conservarse o reiniciarse esa marca? | se reinicia únicamente la marca del paso editado. |
| P-11 | Media | Si se retira una tarea que ya tiene actividad, ¿debe archivarse en lugar de eliminarse definitivamente? | se archiva y deja de aparecer entre las tareas activas. |

## Asignación

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-12 | Alta | Si una tarea se asigna a dos estudiantes, ¿comparten un único checklist o cada uno debe completar su propia copia? | comparten un checklist único. |
| P-13 | Alta | Si uno de los responsables completa todos los pasos de una tarea compartida, ¿la tarea queda lista para confirmar por cualquiera de ellos? | cualquiera de los responsables puede confirmarla cuando todos los pasos estén marcados. |
| P-14 | Media | Si cambia el responsable de una tarea ya iniciada, ¿el nuevo estudiante debe conservar el avance registrado? | sí; el nuevo responsable recibe el avance existente. |

## Ejecución y estados

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-15 | Alta | Cuando se marca el primer paso, ¿la tarea debe pasar automáticamente de Pendiente a En progreso? | sí; pasa automáticamente de Pendiente a En progreso. |
| P-16 | Alta | Cuando se completa el último paso, ¿la tarea se cierra automáticamente o requiere pulsar «Confirmar»? | requiere una confirmación explícita. |
| P-17 | Alta | Después de la confirmación del estudiante, ¿el administrador debe aprobar la tarea para considerarla finalizada? | no; al confirmar, la tarea queda finalizada. |
| P-18 | Media | Al confirmar una tarea, ¿es obligatorio adjuntar una fotografía u otra evidencia? | no. Una fotografía u otra evidencia es opcional. |

## Observaciones

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-19 | Media | Si surge un problema en un paso, ¿la observación debe asociarse a ese paso o a la tarea completa? | a la tarea completa. |
| P-20 | Media | Cuando un estudiante escribe una observación, ¿los otros responsables de esa tarea pueden verla? | los responsables asignados y los administradores. |

## Tablero de cumplimiento

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-21 | Alta | Al abrir el tablero, ¿qué debe destacarse primero: tareas vencidas, próximas a vencer o avance por estudiante? | primero tareas vencidas, luego próximas a vencer. El avance por estudiante queda como filtro. |
| P-22 | Alta | ¿Cuántas horas antes del plazo una tarea debe mostrarse como «Próxima a vencer»? | dos horas antes de la fecha y hora límite. |
| P-23 | Alta | ¿El porcentaje de cumplimiento debe calcularse por tareas confirmadas o por pasos marcados? | el indicador principal usa tareas confirmadas. El detalle de una tarea muestra pasos marcados. |

## Vencimientos

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-24 | Alta | Si una tarea vence con pasos pendientes, ¿el estudiante todavía puede terminarla después del plazo? | sí, pero se mantiene marcada como tardía en el tablero. |
| P-25 | Media | Cuando una tarea está próxima a vencer, ¿basta un aviso en el tablero o se necesita un mensaje externo? | con un aviso dentro de la web. No se usan mensajes externos en la primera versión. |

## Contexto de uso

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-26 | Media | Durante el evento, ¿el staff trabajará principalmente desde celulares o desde computadoras? | principalmente celulares durante el evento. |
| P-27 | Alta | Si se pierde internet después de marcar un paso, ¿el sistema debe permitir guardar y sincronizar el avance más tarde? | no. La herramienta requiere conexión e informa si un cambio no se guardó. |
| P-28 | Media | ¿Cuántas personas esperan que utilicen la herramienta al mismo tiempo en el momento de mayor actividad? | hasta 60 personas durante el momento de mayor actividad. |

## Marca y diseño

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-29 | Baja | ¿Existe una identidad visual oficial de Interact2Hack que debamos respetar en la herramienta? | se usará la identidad provisional de Interact2Hack hasta recibir recursos oficiales. |

## Alcance

| ID | Prioridad | Pregunta | Respuesta del cliente |
| --- | --- | --- | --- |
| P-30 | Alta | Para la primera versión, ¿qué funcionalidades deben quedar explícitamente fuera del producto? | app nativa, correos o mensajes automáticos, exportaciones, idiomas adicionales y evidencia obligatoria. |
| P-31 | Media | ¿La herramienta será utilizada solo en esta edición de Interact2Hack o debe servir también para eventos futuros? | la primera versión se usa en esta edición; después se evaluará su reutilización para futuros eventos. |
