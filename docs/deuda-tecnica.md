# Deuda técnica del piloto

| Prioridad | Decisión o trabajo pendiente | Efecto en la jornada | Criterio de salida |
|---|---|---|---|
| Alta | Validar la configuración de Supabase con cuentas independientes. | La interfaz de producción requiere un proyecto conectado. El adaptador local se usa únicamente en pruebas automatizadas. | Crear un usuario desde administración, cambiar la clave, completar una tarea desde otro dispositivo y observar el cierre desde el escritorio. |
| Alta | Probar 60 sesiones simultáneas y cierres concurrentes (R14.01). | La hora de mayor actividad concentra escrituras sobre pasos compartidos. | Registrar latencia, errores y resultado final al marcar y confirmar desde dos responsables en paralelo. |
| Alta | Registrar revisión humana y decisiones del cliente. | El docente necesita comprobar autoría, revisión e integración. | Adjuntar la decisión humana a los PR del [registro de verificación](specs/verificacion.md#evidencia-de-pull-requests), el commit integrado y las notas reales de cliente. |
| Media | Validar base del porcentaje, permisos de consulta y bajas con varios responsables (S1–S3). | Estas decisiones cambian la interpretación de los números y los permisos. | Registrar la respuesta del cliente y ajustar las reglas afectadas. |
| Media | Ensayar recuperación de acceso, baja de staff, edición de un paso marcado y archivo con actividad. | Un cambio de turno puede exigir conservar el historial. | Verificar R1.04, R3, R5 y R9 con una tarea compartida y una cuenta de reemplazo. |
| Media | Validar foco, lector de pantalla, pérdidas de conexión y móvil físico. | El staff puede trabajar con una mano y red irregular. | Registrar dispositivo, navegador y resultado de D-03, D-08 y D-10. |
| Baja | Adjuntar evidencia opcional (Should). | Algunos cierres se beneficiarían de una foto. | Acordar necesidad, acceso y retención antes de desarrollar la carga. |
| Media | Alta de una cuenta `viewer` desde la interfaz. | El rol de consulta ya puede leer el tablero si la cuenta existe. Crearla cambia la función de servidor. | Hacerlo en un proceso aparte, sin mover las políticas actuales. |
| Media | Devolver desde la operación de baja los identificadores de las tareas que quedan sin responsable. | La interfaz compara dos lecturas y una asignación simultánea puede cambiar el resultado mostrado. | Comprobar el resultado de la operación con dos administradores y registrar la lista devuelta por la misma transacción. |
