# Interact2Hack · Parte de turno

La aplicación coordina el trabajo del staff durante el evento en Cumbayá. El administrador prepara y distribuye tareas. Cada estudiante consulta y ejecuta las propias desde su celular.

## Antes de empezar

1. Leer la historia de `docs/backlog/historias.md` y la sección 6 de `docs/prd/PRD.md`. Cada decisión tiene un ID que se puede verificar por separado.
2. Antes de cualquier cambio visual, leer `DESIGN.md` completo y el wireframe de la spec. Consultar el brand board en `docs/diseno/`.
3. Usar `/siguiente-spec`. Cada funcionalidad parte de criterios DADO / CUANDO / ENTONCES, una rama `spec/NN-slug` y su pull request. Conservar autoría real. Solicitar revisión humana antes de integrar en main.

## Stack y convenciones

HTML, CSS y JavaScript sin compilación en `dist/`. Supabase proporciona Auth y Postgres. Las migraciones y funciones de servidor viven en `supabase/`. Usar datos ficticios de logística para la demostración. Presentar fechas y horas del evento en America/Guayaquil.

Reutilizar las interfaces de datos del proyecto. Guardar el cambio antes de mostrar una confirmación en modo conectado. Exponer fallos de guardado sin perder el último estado válido. Limitar el acceso en la base y validar las operaciones de administración en el servidor. La clave con privilegios se mantiene en el entorno del servidor. Los archivos de entorno local se excluyen de Git.

## Contrato de interacción

La selección de sede utiliza tarjetas. La confirmación de tarea requiere todos los pasos. Comprobar el caso con dos responsables, el cambio de fecha y la entrada en el instante del límite. Un estudiante con el detalle abierto desde antes del vencimiento puede terminar allí. El permiso es individual. Comprobar interacción con teclado y desde 390 px, además de la vista de escritorio. Respetar la preferencia de movimiento reducido.

## Verificación y entrega

Ejecutar `python3 .claude/hooks/revisar.py` y las pruebas pertinentes descritas en el README. Registrar resultados observados y limitaciones en la spec. Contrastar la pantalla con el wireframe y vincular la captura. Pedir revisión adversarial con `revisor-de-turno`. Quien integra deja en el PR su decisión con fecha, observaciones y las comprobaciones realizadas.

Registrar deudas en `docs/deuda-tecnica.md`. Las declaraciones del cliente se anotan después de escucharlas en `docs/cliente/demo-2-dic.md`. Usar URLs reales del repositorio de clase para los PR y para la entrega en D2L.
