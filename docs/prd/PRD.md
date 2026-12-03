# Interact2Hack · Requisitos de la herramienta de staff
Avance 2 · 23 de noviembre de 2026

D1 identifica la descripción disponible del Avance 1. P-01 a P-31 identifican las respuestas ratificadas por el equipo en `docs/cliente/preguntas.md`. S identifica un supuesto o una decisión por resolver.

## 1. Problema y contexto

Durante el evento, el staff necesita saber quién se encarga de cada tarea logística y qué trabajo sigue pendiente. El administrador asigna el trabajo, el estudiante registra lo que hace y el equipo organizador dirige la atención a los retrasos. La preparación de acreditaciones que ilustra el prototipo sirve como ejemplo de ese recorrido. (D1).

## 2. Usuarios y perfiles

- **Administrador.** Crea, edita, archiva y asigna tareas. Entrega y restablece accesos. Los administradores del evento pueden modificar las tareas de sus colegas. (D1, P-01, P-03 a P-06, P-10, P-11).
- **Estudiante.** Consulta las tareas que le asignan y registra pasos, observaciones y confirmaciones desde su dispositivo. (D1, P-08, P-09, P-13, P-16, P-19, P-20, P-26).
- **Equipo organizador.** El equipo organizador consulta el tablero. Sus permisos de edición quedan abiertos en S1.

## 3. Objetivos y éxito

El organizador debe poder identificar el trabajo atrasado y el administrador debe poder recuperar una tarea que haya quedado sin responsable. El estudiante debe poder completar su parte sin perder el avance de un compañero. (D1, P-03, P-12 a P-14, P-21).

**Prueba de aceptación propuesta (S4).** Un administrador publica una tarea de acreditaciones y la asigna a dos estudiantes. Uno marca un paso, el otro comprueba que lo ve y termina el checklist. Al confirmar, el tablero cuenta una tarea terminada. En otra tarea con plazo a las 16:00, el organizador debe reconocer la advertencia de proximidad a las 14:00. La meta de éxito del piloto sigue abierta. (P-06, P-12, P-13, P-16, P-17, P-21 a P-23).

## 4. Alcance priorizado con MoSCoW

Prioridades de entrega propuestas en S6.

| Prioridad | Trabajo previsto | Fuente |
| --- | --- | --- |
| Must · imprescindible | Publicar y asignar tareas, ejecutar un checklist compartido, registrar observaciones y confirmar el cierre. Consultar en el tablero los vencimientos y el cumplimiento. Acceso desde celular con conexión. | D1, P-04 a P-09, P-12 a P-27 |
| Should · importante | Consultar el detalle de pasos y adjuntar evidencia opcional. Aplicar la identidad provisional mientras se reciben los recursos oficiales. | P-18, P-23, P-29 |
| Could · posterior | Evaluar la reutilización después de la primera edición. | P-31 |
| Won’t · fuera del avance | Aplicación nativa, mensajes o correos automáticos, exportaciones, otros idiomas y evidencia obligatoria. | P-25, P-30 |

**Decisión sobre futuras ediciones.** Won’t en este avance: administrar varias ediciones. Could después del piloto: evaluar qué se reutilizará.

## 5. No-alcance

La primera versión atiende esta edición. El aviso de vencimiento aparece dentro de la web. Adjuntar evidencia queda a elección del responsable. Las exclusiones de P-30 delimitan el producto que se presentará el 2 de diciembre. (P-18, P-25, P-30, P-31).

## 6. Reglas de negocio

- **R1 · Administración y acceso.** Los administradores pueden editar todas las tareas del evento, entregan los accesos de forma privada y restablecen el acceso de quien olvida la contraseña.
- **R2 · Publicación.** Publicar exige título, descripción, lugar, fecha y hora límite y al menos un paso. El administrador puede asignar la tarea después.
- **R3 · Bajas.** Al desactivar el acceso se conserva el historial. Las tareas pendientes quedan sin asignar hasta su reasignación manual. El caso de varios responsables queda abierto en S3.
- **R4 · Marcar pasos.** Los pasos pueden marcarse en cualquier orden. El estudiante puede desmarcar un paso hasta que confirme la tarea.
- **R5 · Editar pasos.** Editar un paso marcado reinicia únicamente la marca de ese paso.
- **R6 · Asignación.** Todos los responsables comparten una lista. Cualquiera puede confirmar cuando todos los pasos están marcados. Una reasignación conserva el avance.
- **R7 · Estados y cierre.** El primer paso marcado cambia la tarea de Pendiente a En progreso. Con todos los pasos marcados, un responsable pulsa Confirmar y la tarea queda finalizada sin aprobación adicional.
- **R8 · Observaciones y evidencia.** Las observaciones pertenecen a la tarea. Pueden verlas sus responsables asignados y los administradores. La evidencia es opcional al confirmar.
- **R9 · Archivo.** Al retirar una tarea con actividad, se conserva su historial mediante archivo y deja de figurar entre las activas.
- **R10 · Orden y ventana de aviso.** El tablero lista primero las tareas vencidas y después las pendientes de cierre a las que les quedan hasta dos horas. El avance por estudiante se consulta mediante un filtro.
- **R11 · Cumplimiento.** El indicador general cuenta tareas confirmadas. El detalle de cada tarea muestra pasos marcados. La base del porcentaje queda abierta en S2.
- **R12 · Plazo superado.** El estudiante puede completar una tarea vencida. El tablero conserva la marca de tardía y muestra el aviso dentro de la web.
- **R13 · Uso durante el evento.** El dispositivo principal es el celular. Registrar cambios requiere conexión y la herramienta avisa al estudiante cuando un cambio no se ha guardado.
- **R14 · Capacidad prevista.** Se prevén hasta 60 personas usando la herramienta al mismo tiempo en el momento de mayor actividad.

## 7. Épicas

**E1 · Preparar el trabajo (Must).** El administrador describe la tarea, indica el lugar y el plazo y prepara los pasos. Puede publicarla antes de asignarla, corregir una instrucción o archivar una tarea que ya tuvo actividad. (R1, R2, R5, R9).

**E2 · Coordinar responsables (Must).** Dos estudiantes pueden encargarse de una misma tarea. La coordinación incluye conservar el avance cuando cambia el responsable y dejar a la vista del administrador el trabajo pendiente de quien abandona el staff. (R3, R6).

**E3 · Completar una tarea (Must).** Desde el celular, el estudiante marca y corrige pasos, explica incidencias a los responsables y confirma el cierre. Si pierde la conexión, debe poder distinguir un cambio guardado de uno que sigue pendiente. (R4, R7, R8, R13).

**E4 · Supervisar la jornada (Must).** El organizador usa el tablero para atender plazos, consultar el avance de cada estudiante y distinguir el cumplimiento general del avance de una sola tarea. El volumen previsto para la jornada sirve de referencia para la prueba del piloto. (R10 a R12, R14).

## 8. Supuestos y puntos abiertos

- **S1 [SUPUESTO].** Para la demostración, el organizador cuenta con consulta del tablero. ¿Qué acciones adicionales corresponden a cada organizador? (D1, P-01).
- **S2 [SUPUESTO].** La base exacta del porcentaje queda pendiente. ¿Se incluyen archivadas y sin asignar y qué se muestra si hay cero tareas? (P-11, P-23).
- **S3 [SUPUESTO].** La baja con más de un responsable requiere una decisión propia. ¿Se conserva la asignación de quien sigue activo? (P-03, P-12).
- **S4 [SUPUESTO].** Se propone aceptar el piloto mediante el recorrido descrito en §3. ¿Qué resultado mínimo, proporción de usuarios y tiempo de ejecución considera satisfactorios el cliente?
- **S5 [SUPUESTO].** La regla de dos horas tiene un caso límite. ¿En el instante exacto del plazo se considera vencida o solo después? (P-22, P-24).
- **S6 [SUPUESTO].** La planificación MoSCoW y las prioridades de las épicas son propuestas para el avance del 2 de diciembre. ¿El cliente acepta este orden para la demostración?
- **S7 [SUPUESTO].** El alcance de una edición está definido. ¿Qué información y configuraciones deberían conservarse para evaluar la siguiente edición? (P-31).

## 9. Trazabilidad

| Regla | Pregunta de origen o supuesto |
| --- | --- |
| R1 | P-01, P-04, P-05 |
| R2 | P-06, P-07 |
| R3 | P-02, P-03, S3 |
| R4 | P-08, P-09 |
| R5 | P-10 |
| R6 | P-12, P-13, P-14 |
| R7 | P-15, P-16, P-17 |
| R8 | P-18, P-19, P-20 |
| R9 | P-11 |
| R10 | P-21, P-22, S5 |
| R11 | P-23, S2 |
| R12 | P-24, P-25 |
| R13 | P-26, P-27 |
| R14 | P-28 |

P-29, P-30 y P-31 sustentan las decisiones sobre marca, exclusiones y edición en §§4–5. D1 sustenta el propósito y los perfiles. S1, S4 y S6 identifican las decisiones de permisos, éxito y prioridad que requieren acuerdo.
