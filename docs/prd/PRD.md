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

Revisión del Avance 3. El prefijo conserva la trazabilidad con las respuestas del Avance 2. La selección de lugares, el calendario, la primera clave y el permiso de terminar después del plazo proceden del encargo del equipo del 2 de diciembre. La sesión de ejecución comienza al abrir el detalle antes del plazo; la señal de progreso representa pasos guardados.

- **R1.01** Cada administrador puede gestionar las tareas de los demás administradores.
- **R1.02** El administrador crea las cuentas del staff.
- **R1.03** El administrador entrega las credenciales por un canal privado.
- **R1.04** El administrador puede restablecer el acceso olvidado.
- **R1.05** El estudiante debe cambiar la clave temporal antes de acceder a sus tareas.
- **R1.06** Cada estudiante únicamente consulta tareas que tiene asignadas.

- **R2.01** El título es obligatorio.
- **R2.02** La descripción es obligatoria.
- **R2.03** El lugar debe elegirse mediante una tarjeta del catálogo.
- **R2.04** La tarea debe tener un vencimiento con fecha y hora local de Ecuador.
- **R2.05** El checklist debe contener al menos un paso con texto.
- **R2.06** Se permite publicar sin responsables.
- **R2.07** El administrador puede asignar varios estudiantes a la misma tarea.
- **R2.08** El catálogo inicial contiene Salón Azul, Casablanca, Patio Interno Da Vinci y Patio Calderón.
- **R2.09** El administrador puede editar el catálogo de lugares.

- **R3.01** La baja de una cuenta conserva su historial.
- **R3.02** La baja del único responsable de una tarea pendiente deja la tarea sin asignar.

- **R4.01** Los pasos pueden marcarse en cualquier orden.
- **R4.02** Un responsable puede desmarcar un paso antes del cierre.

- **R5.01** Al modificar el texto de un paso marcado se reinicia únicamente ese paso.

- **R6.01** Los responsables de una tarea comparten el checklist.
- **R6.02** La reasignación conserva los pasos guardados.

- **R7.01** Una tarea abierta sin responsables se identifica como No asignada.
- **R7.02** Una tarea asignada sin pasos marcados se identifica como Pendiente.
- **R7.03** Una tarea asignada con avance sin confirmar se identifica como En progreso.
- **R7.04** La confirmación se habilita cuando se han marcado todos los pasos.
- **R7.05** Cualquier responsable habilitado puede confirmar la tarea.
- **R7.06** La confirmación produce el estado Completada.
- **R7.07** El cierre bloquea cambios al checklist.

- **R8.01** La observación inicial de la tarea es opcional.
- **R8.02** Un responsable puede registrar una observación durante la ejecución.
- **R8.03** Las observaciones pertenecen a la tarea.
- **R8.04** Las observaciones son visibles para sus responsables y administradores.
- **R8.05** La evidencia adjunta es opcional.

- **R9.01** Retirar una tarea con actividad conserva su historial mediante archivo.
- **R9.02** El tablero activo excluye los registros archivados.

- **R10.01** Las tareas vencidas tienen la primera prioridad de atención.
- **R10.02** Las tareas abiertas con más de cero y hasta 120 minutos para el plazo se identifican como próximas a vencer.
- **R10.03** El administrador puede consultar el avance por responsable.
- **R10.04** Al seleccionar una fecha del calendario se muestran las tareas que vencen ese día en Ecuador.
- **R10.05** Al seleccionar una tarjeta de lugar se muestran las tareas de ese espacio.

- **R11.01** El numerador de cumplimiento cuenta cada tarea confirmada una vez.
- **R11.02** El detalle expresa los pasos marcados sobre los pasos totales.
- **R11.03** Para el piloto, el denominador incluye las tareas activas sin asignar (S2).
- **R11.04** Cuando no hay tareas, se informa que falta una base para calcular el cumplimiento.

- **R12.01** Una tarea abierta se identifica como Vencida desde el instante del plazo.
- **R12.02** El estudiante solo puede abrir una tarea para ejecutarla antes del vencimiento.
- **R12.03** El estudiante que mantiene abierto el detalle desde antes del plazo puede continuar hasta confirmar allí.
- **R12.04** Salir del detalle termina la posibilidad de continuar esa ejecución después del vencimiento.
- **R12.05** Un cierre posterior al plazo conserva la indicación Tardía.
- **R12.06** Los avisos de plazo aparecen en la web.

- **R13.01** El estudiante debe poder ejecutar el recorrido desde un celular.
- **R13.02** Con Supabase, los cambios requieren conexión.
- **R13.03** Un fallo de guardado se comunica junto a la acción afectada.

- **R14.01** La capacidad prevista es de 60 personas simultáneas.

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
- **S5 [SUPUESTO].** El piloto considera vencida la tarea en el instante del plazo. Confirmar con el cliente este límite de apertura. (P-22, P-24).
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
