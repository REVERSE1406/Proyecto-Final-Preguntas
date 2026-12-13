# Backlog final · Interact2Hack Staff

Las casillas marcan historias con implementación integrada en `main`. El [registro de verificación](../specs/verificacion.md) reúne los resultados de las pruebas y las capturas.

| Estado | Historia | Épica | Prioridad | Reglas del PRD | Trazabilidad |
|---|---|---|---|---|---|
| ✅ Hecho | HU-01 · Publicar tareas y gestionar lugares | E1 | Must | R2, R8.01 | [Spec 01](../specs/01-publicacion.md) |
| ✅ Hecho | HU-02 · Ejecutar tareas y registrar observaciones | E3 | Must | R4, R6.01, R7.02–R7.09, R8.02–R8.04, R12.02–R12.05, R13.01 | [Spec 02](../specs/02-ejecucion.md) |
| ✅ Hecho | HU-03 · Supervisar plazos y cumplimiento | E4 | Must | R7.01, R10, R11, R12.01, R12.05–R12.06 | [Spec 03](../specs/03-tablero.md) |
| ✅ Hecho | HU-04 · Gestionar accesos de staff | E2 | Must | R1.02–R1.06 | [Spec 04](../specs/04-acceso.md) |
| ✅ Hecho | HU-05 · Reconocer la identidad de Interact2Hack | E1 | Must | R15.01 | [Spec 05](../specs/05-favicon.md) · [Diseño](../../DESIGN.md) |
| ✅ Hecho | HU-06 · Entrar desde un acceso común | E2 | Must | R1.02, R1.04–R1.06 | [Spec 06](../specs/06-acceso-unico.md) |
| ✅ Hecho | HU-07 · Corregir instrucciones y archivar tareas | E1 | Must | R1.01, R5.01, R9.01–R9.02 | [Specs 01](../specs/01-publicacion.md) y [03](../specs/03-tablero.md) · [Implementación](../../supabase/migrations/202612020001_staff.sql) |
| ✅ Hecho | HU-08 · Reasignar trabajo conservando el avance | E2 | Must | R2.06–R2.07, R6.02, R7.01 | [Spec 01](../specs/01-publicacion.md) · [Prueba de base](../../tests/supabase-db.mjs) |
| ✅ Hecho | HU-09 · Dar de baja a un integrante de staff | E2 | Must | R3.01–R3.04 | [Spec 12](../specs/12-baja-staff-interfaz.md) |
| ✅ Hecho | HU-10 · Recuperar una acción de guardado | E3 | Must | R13.02–R13.05 | [Spec 12](../specs/12-baja-staff-interfaz.md) |

## HU-01 · Publicar tareas y gestionar lugares

- DADO un formulario incompleto, CUANDO intento publicar sin un dato obligatorio, ENTONCES se conserva lo escrito y se identifica el campo requerido.
- DADO el catálogo inicial, CUANDO elijo Salón Azul, añado un plazo y un checklist y selecciono dos estudiantes, ENTONCES la tarea se guarda con ese lugar y ambos responsables.
- DADO que aún se está organizando el turno, CUANDO publico con todos los datos obligatorios y dejo vacía la selección de responsables, ENTONCES la tarea aparece como sin asignar.
- DADO un lugar con tareas, CUANDO cambio su nombre, ENTONCES las tareas conservan el mismo lugar y muestran el nuevo nombre.

## HU-02 · Ejecutar tareas y registrar observaciones

- DADO dos estudiantes con asignaciones distintas, CUANDO uno entra a la aplicación desde su celular, ENTONCES puede consultar sus tareas asignadas.
- DADO una tarea compartida de dos pasos, CUANDO un responsable marca el segundo primero, ENTONCES ambos responsables pueden consultar el avance guardado de 1/2.
- DADO el checklist completo, CUANDO un responsable agrega una observación y confirma, ENTONCES la observación queda vinculada a la tarea y el checklist pasa a solo lectura.
- DADO una tarea abierta antes de su vencimiento, CUANDO el estudiante confirma después del plazo con la ficha abierta, ENTONCES la tarea queda completada con la marca Tardía.

## HU-03 · Supervisar plazos y cumplimiento

- DADO tareas abiertas vencidas, próximas a vencer y completadas, CUANDO consulto el tablero, ENTONCES puedo distinguir los estados y atender primero las vencidas.
- DADO una tarea con dos responsables, CUANDO uno confirma el cierre, ENTONCES el numerador del cumplimiento aumenta en una sola tarea.
- DADO un conjunto de tareas en fechas y lugares distintos, CUANDO selecciono un día o un lugar, ENTONCES el listado muestra las tareas correspondientes.
- DADO un tablero sin tareas activas, CUANDO consulto el cumplimiento, ENTONCES aparece un mensaje que explica que aún falta una base para calcularlo.

## HU-04 · Gestionar accesos de staff

- DADO un administrador autenticado, CUANDO crea una cuenta de estudiante, ENTONCES obtiene una clave temporal para entregar en privado.
- DADO un estudiante con clave temporal, CUANDO inicia sesión, ENTONCES debe definir su clave propia antes de consultar sus tareas.
- DADO un estudiante que perdió acceso, CUANDO un administrador restablece su clave, ENTONCES el estudiante recibe una clave temporal nueva y el sistema le pide cambiarla.
- DADO un estudiante autenticado, CUANDO intenta consultar los datos de otra persona, ENTONCES las reglas de base de datos limitan los resultados a lo autorizado.

## HU-05 · Reconocer la identidad de Interact2Hack

- DADO que abro la aplicación, CUANDO cargo el acceso y el tablero, ENTONCES ambos muestran la identidad visual Señal Neón 2027.
- DADO el acceso abierto en el navegador, CUANDO miro la pestaña, ENTONCES aparece el icono de Hacker Cat.

## HU-06 · Entrar desde un acceso común

- DADO el formulario de entrada, CUANDO paso de Administración a Staff, ENTONCES se conserva el correo ingresado y el formulario de inicio de sesión sigue disponible.
- DADO una cuenta autenticada, CUANDO inicio sesión, ENTONCES la aplicación abre la vista correspondiente al rol de la cuenta.

## HU-07 · Corregir instrucciones y archivar tareas

- DADO una tarea abierta con varios pasos marcados, CUANDO un administrador modifica el texto de uno, ENTONCES ese paso vuelve a estar sin marcar y los demás conservan su avance.
- DADO una tarea con actividad, CUANDO un administrador la archiva, ENTONCES conserva su historial y queda disponible en la vista de archivadas.

## HU-08 · Reasignar trabajo conservando el avance

- DADO una tarea abierta con avance, CUANDO un administrador sustituye a uno o más responsables, ENTONCES se guardan las nuevas asignaciones y se conservan los pasos marcados.
- DADO una tarea abierta, CUANDO un administrador retira todos los responsables, ENTONCES aparece en el tablero como sin asignar y queda disponible para reasignación.

## HU-09 · Dar de baja a un integrante de staff

- DADO un integrante de staff activo, CUANDO abro la confirmación de baja y la cancelo, ENTONCES su acceso y asignaciones se conservan.
- DADO un integrante con una tarea individual, otra compartida y actividad previa, CUANDO confirmo la baja, ENTONCES se retira su acceso, se conserva el historial y el resultado muestra qué tareas quedaron sin responsable. El corresponsable activo conserva su tarea y su avance.

## HU-10 · Recuperar una acción de guardado

- DADO un fallo de conexión antes de enviar un cambio, CUANDO intento guardar, ENTONCES aparece el aviso junto a la acción, se conserva el avance confirmado y puedo reintentar al recuperar la conexión.
- DADO que el servidor confirmó la escritura, CUANDO falla la actualización siguiente, ENTONCES el reintento vuelve a consultar la vista y conserva esa única escritura.
