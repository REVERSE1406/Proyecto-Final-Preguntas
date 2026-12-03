# 03 · Supervisar la jornada

## Historia y reglas

HU-03 · Como administrador quiero ver dónde hace falta apoyo y qué tareas ya se confirmaron.

Épicas E4. Reglas del PRD R7.01–R7.07, R9.02, R10.01–R10.05, R11.01–R11.04, R12.01, R12.05.

## Criterios de aceptación

1. **DADO** un turno con tareas abiertas y cerradas, **CUANDO** consulto el tablero, **ENTONCES** distingo completadas, vencidas y próximas a vencer.
2. **DADO** una tarea asignada a dos personas, **CUANDO** una persona la confirma, **ENTONCES** el numerador aumenta en una tarea.
3. **DADO** un calendario con tareas en días distintos, **CUANDO** selecciono un día, **ENTONCES** veo las tareas con vencimiento en esa fecha local.
4. **DADO** tareas distribuidas en varias sedes, **CUANDO** selecciono una tarjeta de lugar, **ENTONCES** veo las tareas de la sede seleccionada.
5. **DADO** una selección sin tareas, **CUANDO** consulto sus resultados, **ENTONCES** la vista explica que la lista está vacía.

## Pantallas

[Wireframe de supervisar la jornada](03-tablero/wireframes/flujo.html). Los bloques delimitan las decisiones visibles y su orden de lectura. El acabado sigue DESIGN.md.

## Archivos

| Ruta | Función |
|---|---|
| `dist/*.js` | Interacción y datos |
| `dist/*.css` | Tarjetas, estados y adaptación móvil |
| `dist/assets/` | Recursos de identidad |

## Verificación

Seleccionar el mismo día y lugar antes y después del cierre. Comparar los recuentos con las fichas visibles y verificar el criterio de 120 minutos. Para la comparación visual, abrir el wireframe y la vista equivalente a 390 y 1440 px. Registrar captura, ancho, diferencia y decisión.

## Resultados y pendientes

La evidencia ejecutada se registra en [Verificación del avance](verificacion.md). El equipo debe anotar la revisión humana en el PR y completar la validación de esta historia en su proyecto de Supabase.
