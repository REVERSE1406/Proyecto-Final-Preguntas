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

- **R1 · Administración y acceso.** Los administradores pueden editar todas las tareas del evento, entregan los accesos de forma privada y restablecen el acceso de quien olvida la contraseña.
- **R2 · Publicación.** Publicar exige título, descripción, lugar, fecha y hora límite y al menos un paso. El administrador puede asignar la tarea después.
- **R3 · Bajas.** Al desactivar el acceso se conserva el historial. Cada tarea abierta que pierde a su último responsable queda sin asignar hasta su reasignación manual. Si queda otro responsable activo, conserva la asignación y el progreso (S3).
- **R4 · Marcar pasos.** Los pasos pueden marcarse en cualquier orden. El estudiante puede desmarcar un paso hasta que confirme la tarea.
- **R5 · Editar pasos.** Editar un paso marcado reinicia únicamente la marca de ese paso.
- **R6 · Asignación.** Todos los responsables comparten una lista. Cualquiera puede confirmar cuando todos los pasos están marcados. Una reasignación conserva el avance.
- **R7 · Estados y cierre.** El primer paso marcado cambia la tarea de Pendiente a En progreso. Con todos los pasos marcados, un responsable pulsa Confirmar y la tarea pasa a Completada sin aprobación adicional. Marcar el último paso por sí solo mantiene En progreso. Si se desmarcan todos antes de confirmar, vuelve a Pendiente (S8).
- **R8 · Observaciones y evidencia.** Las observaciones pertenecen a la tarea. Pueden verlas sus responsables asignados y los administradores. La evidencia es opcional al confirmar.
- **R9 · Archivo.** Al retirar una tarea con actividad, se conserva su historial mediante archivo y deja de figurar entre las activas.
- **R10 · Orden y ventana de aviso.** El tablero lista primero las tareas vencidas y después las pendientes de cierre a las que les quedan hasta dos horas. Un plazo a las 16:00 activa «Próxima a vencer» a las 14:00, inclusive. A las 16:00 exactas pasa a «Vencida» si sigue abierta (S5). Después vienen las demás tareas. El avance por estudiante se consulta mediante un filtro.
- **R11 · Cumplimiento.** El indicador general cuenta tareas confirmadas. El detalle de cada tarea muestra pasos marcados. La base del piloto comprende todas las tareas publicadas sin archivar, incluidas las que están sin asignar. Se cuenta cada tarea una vez aunque tenga varios responsables. Con cero tareas se lee «Sin tareas para calcular» (S2).
- **R12 · Plazo superado.** El estudiante puede completar una tarea vencida. Si confirma después del plazo queda Completada con la marca Tardía. Si confirma en el instante exacto, la entrega cuenta a tiempo (S5). Los avisos aparecen dentro de la web.
- **R13 · Uso durante el evento.** El dispositivo principal es el celular. Registrar cambios requiere conexión y la herramienta avisa al estudiante cuando un cambio no se ha guardado. El cambio fallido no modifica el avance compartido. Al recuperar conexión, el estudiante puede volver a intentarlo.
- **R14 · Capacidad prevista.** Se prevén hasta 60 personas usando la herramienta al mismo tiempo en el momento de mayor actividad.

- **R15 · Identidad de la edición.** La herramienta usa la identidad de Interact2Hack. La solución provisional de P-29 termina al recibirse los recursos Señal Neón 2027.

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
