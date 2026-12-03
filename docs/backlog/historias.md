# Tablero del Avance 3

| Historia | Épica | Prioridad | Spec |
|---|---|---|---|
| HU-01 | E1, E2 | Must | [Publicar y asignar trabajo](../specs/01-publicacion.md) |
| HU-02 | E3 | Must | [Ejecutar el checklist desde el celular](../specs/02-ejecucion.md) |
| HU-03 | E4 | Must | [Supervisar la jornada](../specs/03-tablero.md) |
| HU-04 | E2 | Must | [Accesos y permisos](../specs/04-acceso.md) |
| HU-05 | E1 | Must | [Icono de pestaña](../specs/05-favicon.md) |
| HU-06 | E2 | Must | [Entrada única](../specs/06-acceso-unico.md) |

## HU-01 · Como administrador quiero preparar el puesto de acreditaciones y dejar claro quién lo atiende.

- DADO un formulario vacío, CUANDO intento publicar sin título, lugar o pasos, ENTONCES la aplicación conserva lo escrito y solicita completar los campos obligatorios.
- DADO el catálogo inicial, CUANDO elijo Salón Azul y dos estudiantes, ENTONCES la tarea se guarda con ese espacio y ambos responsables.

## HU-02 · Como estudiante quiero saber qué me toca y confirmar el trabajo desde mi celular.

- DADO dos cuentas con asignaciones diferentes, CUANDO entro como estudiante, ENTONCES solo puedo consultar mis tareas.
- DADO una tarea compartida con dos pasos, CUANDO marco el segundo paso primero, ENTONCES el avance guardado pasa a 1/2 y la tarea sigue abierta.

## HU-03 · Como administrador quiero ver dónde hace falta apoyo y qué tareas ya se confirmaron.

- DADO un turno con tareas abiertas y cerradas, CUANDO consulto el tablero, ENTONCES distingo completadas, vencidas y próximas a vencer.
- DADO una tarea asignada a dos personas, CUANDO una persona la confirma, ENTONCES el numerador aumenta en una tarea.

## HU-04 · Entregar accesos de staff

- DADO un administrador autenticado, CUANDO crea un estudiante, ENTONCES obtiene una clave temporal para entregar en privado.
- DADO un estudiante con clave temporal, CUANDO inicia sesión, ENTONCES debe definir su clave propia antes de consultar las tareas.
- DADO un estudiante autenticado, CUANDO intenta consultar los datos de otra persona, ENTONCES las reglas de base de datos limitan los resultados a lo autorizado.

## Secuencia del tablero

Preparación → En desarrollo → Revisión adversarial → Revisión humana → Integrada. Los estados reales de integración y las decisiones se registran en los pull requests del repositorio de clase. El tablero de esta entrega vive en Git.
