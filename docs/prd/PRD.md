# Interact2Hack · Requisitos de la herramienta de staff
Avance 2 · Versión 1.0 · Martin Bastidas y Ariel Bourgeat

D1 identifica la descripción disponible del Avance 1. P-01 a P-31 identifican las respuestas ratificadas por el equipo en `docs/cliente/preguntas.md`. S identifica un supuesto o una decisión por resolver.

## 1. Problema y contexto

Durante el evento, el staff necesita saber quién se encarga de cada tarea logística y qué trabajo sigue pendiente. El administrador asigna el trabajo, el estudiante registra lo que hace y el equipo organizador dirige la atención a los retrasos. La preparación de acreditaciones que ilustra el prototipo sirve como ejemplo de ese recorrido. (D1).

## 2. Usuarios y perfiles

- **Administrador.** Crea, edita, archiva y asigna tareas. Entrega y restablece accesos. Los administradores del evento pueden modificar las tareas de sus colegas. (D1, P-01, P-03 a P-06, P-10, P-11).
- **Estudiante.** Consulta las tareas que le asignan y registra pasos, observaciones y confirmaciones desde su dispositivo. Solo modifica pasos y observaciones de sus propias tareas abiertas. La administración de usuarios, la publicación y la asignación corresponden al administrador. (D1, P-08, P-09, P-13, P-16, P-19, P-20, P-26).
- **Equipo organizador.** El equipo organizador consulta el tablero. En el piloto tiene acceso de lectura. Para crear, editar o reasignar debe tener también el perfil Administrador (S1).

## 3. Objetivos y éxito

El organizador debe poder identificar el trabajo atrasado y el administrador debe poder recuperar una tarea que haya quedado sin responsable. El estudiante debe poder completar su parte sin perder el avance de un compañero. (D1, P-03, P-12 a P-14, P-21).

**Prueba de aceptación propuesta (S4).** Un administrador publica una tarea de acreditaciones y la asigna a dos estudiantes. Uno marca un paso, el otro comprueba que lo ve y termina el checklist. Al confirmar, el tablero cuenta una tarea terminada. En otra tarea con plazo a las 16:00, el organizador debe reconocer la advertencia de proximidad a las 14:00. Criterio de aceptación del piloto (S4): se cumplen los cuatro resultados observables de esta prueba: el compañero ve el paso marcado, la lista sigue abierta al marcar el último paso, una sola confirmación suma exactamente una tarea y el aviso aparece dos horas antes. Un intento sin conexión debe señalar el fallo y mantener el último avance guardado (P-27). (P-06, P-12, P-13, P-16, P-17, P-21 a P-23).

## 4. Alcance priorizado con MoSCoW

La prioridad de entrega es una decisión de planificación para la demostración (S6).

- **Must.** Gestionar el acceso del staff, publicar, archivar y asignar tareas, compartir el avance, dejar observaciones y confirmar el cierre. Consultar atrasos, vencimientos y cumplimiento desde el tablero. Trabajar desde un celular conectado e informar de fallos al guardar. Aplicar la identidad recibida de Interact2Hack. (P-01 a P-29).
- **Should.** Adjuntar evidencia opcional al confirmar y consultar el detalle de pasos de cada tarea. (P-18, P-23).
- **Could.** Después del piloto, evaluar qué merece reutilizarse en otra edición. (P-31).
- **Won’t en esta versión.** Administrar varios eventos, ofrecer una app nativa, enviar mensajes externos, exportar resultados, incorporar otros idiomas o exigir evidencia. (P-18, P-25, P-30, P-31).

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
- **R3.03** Si queda otro responsable activo tras una baja, conserva su asignación.
- **R3.04** Si queda otro responsable activo tras una baja, conserva el avance.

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
- **R7.08** Marcar el último paso mantiene En progreso hasta la confirmación.
- **R7.09** Desmarcar todos los pasos devuelve una tarea asignada y abierta a Pendiente (S8).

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
- **R10.06** Las tareas abiertas fuera de la ventana de proximidad se muestran después de las próximas a vencer.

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
- **R12.07** Confirmar exactamente en el instante del vencimiento cuenta como entrega a tiempo (S5).

- **R13.01** El estudiante debe poder ejecutar el recorrido desde un celular.
- **R13.02** Con Supabase, los cambios requieren conexión.
- **R13.03** Un fallo de guardado se comunica junto a la acción afectada.
- **R13.04** Una escritura fallida conserva el último avance compartido que sí se guardó.
- **R13.05** Al recuperar la conexión se puede reintentar la escritura.

- **R14.01** La capacidad prevista es de 60 personas simultáneas.

- **R15.01** La herramienta aplica la identidad Señal Neón 2027 recibida para esta edición.

## 7. Épicas

**E1 · Preparar el trabajo (Must).** El administrador describe la tarea, indica el lugar y el plazo y prepara los pasos. Puede publicarla antes de asignarla, corregir una instrucción o archivar una tarea que ya tuvo actividad. (R1, R2, R5, R9).

**E2 · Coordinar responsables (Must).** Dos estudiantes pueden encargarse de una misma tarea. La coordinación incluye conservar el avance cuando cambia el responsable y dejar a la vista del administrador el trabajo pendiente de quien abandona el staff. (R3, R6).

**E3 · Completar una tarea (Must).** Desde el celular, el estudiante marca y corrige pasos, explica incidencias a los responsables y confirma el cierre. Si pierde la conexión, debe poder distinguir un cambio guardado de uno que sigue pendiente. (R4, R7, R8, R13).

**E4 · Supervisar la jornada (Must).** El organizador usa el tablero para atender plazos, consultar el avance de cada estudiante y distinguir el cumplimiento general del avance de una sola tarea. El volumen previsto para la jornada sirve de referencia para la prueba del piloto. (R10 a R12, R14).

## 8. Supuestos y puntos abiertos

Las siguientes decisiones permiten construir y probar el piloto. Las preguntas indican qué validar en la siguiente sesión.

- **S1 [SUPUESTO].** El organizador que no es administrador consulta el tablero y el detalle de avance. Las observaciones siguen reservadas a responsables y administradores. ¿Qué organizadores requieren además acceso de administrador? (D1, P-01, P-20).
- **S2 [SUPUESTO].** El denominador incluye tareas publicadas sin archivar, incluso sin responsable. Al archivar se excluye tanto del total como del numerador. Si el total es cero, el porcentaje queda sin valor. ¿Aprueba el cliente esta base? (P-11, P-23).
- **S3 [SUPUESTO].** Si se desactiva a un corresponsable, la otra persona activa mantiene el avance. Solo queda sin asignar la tarea que pierde al último responsable. ¿Se conserva la responsabilidad conjunta así? (P-02, P-03, P-12 a P-14).
- **S4 [SUPUESTO].** La aceptación del piloto exige los cuatro resultados observables de §3 y que el fallo de conexión sea visible. ¿Qué meta de tiempo o de adopción interesa medir durante el evento?
- **S5 [SUPUESTO].** Se usa la hora local del evento en Ecuador continental. Una tarea abierta con plazo 16:00 se señala vencida a las 16:00. Confirmar exactamente a las 16:00 cuenta a tiempo. Desde el primer instante posterior, el cierre es tardío. ¿Ratifica el cliente ambos límites?
- **S6 [SUPUESTO].** Se adopta el orden MoSCoW de §4. ¿Hay alguna prioridad que el cliente quiera adelantar para la demostración?
- **S7 [SUPUESTO].** La reutilización se evalúa al cerrar el piloto. ¿Qué información debe pasar a una edición posterior? Esta pregunta no amplía el alcance. (P-31).
- **S8 [SUPUESTO].** Si una tarea abierta queda con cero pasos marcados, vuelve a Pendiente. Las tareas completadas conservan su cierre y se consultan en modo lectura. ¿Se necesita un procedimiento excepcional para corregir una tarea cerrada?

## 9. Trazabilidad

| Regla | Pregunta de origen o supuesto |
| --- | --- |
| R1 | P-01, P-04, P-05 |
| R2 | P-06, P-07 |
| R3 | P-02, P-03, S3 |
| R4 | P-08, P-09, S8 |
| R5 | P-10 |
| R6 | P-12, P-13, P-14 |
| R7 | P-15, P-16, P-17, S8 |
| R8 | P-18, P-19, P-20 |
| R9 | P-11 |
| R10 | P-21, P-22, S5 |
| R11 | P-23, S2 |
| R12 | P-24, P-25, S5 |
| R13 | P-26, P-27 |
| R14 | P-28 |
| R15 | P-29 y recursos de marca Señal Neón recibidos para la edición 2027 |

P-29, P-30 y P-31 sustentan las decisiones sobre marca, exclusiones y edición en §§4–5. D1 sustenta el propósito y los perfiles. S1, S4 y S6 identifican las decisiones de permisos, éxito y prioridad que requieren acuerdo.

| Ampliación del equipo · 2 de diciembre | Reglas |
|---|---|
| Alta de staff y clave temporal | R1.02, R1.05 |
| Sedes editables por tarjeta y calendario | R2.03, R2.08–R2.09, R10.04–R10.05 |
| Continuación de una ficha abierta antes del plazo | R12.02–R12.04 |
