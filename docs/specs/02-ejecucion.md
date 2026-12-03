# 02 · Ejecutar el checklist desde el celular

## Historia y reglas

HU-02 · Como estudiante quiero saber qué me toca y confirmar el trabajo desde mi celular.

Épicas E3. Reglas del PRD R1.05–R1.06, R4.01–R4.02, R6.01, R7.02–R7.07, R8.02–R8.04, R12.01–R12.06, R13.01–R13.03.

## Criterios de aceptación

1. **DADO** dos cuentas con asignaciones diferentes, **CUANDO** entro como estudiante, **ENTONCES** solo puedo consultar mis tareas.
2. **DADO** una tarea compartida con dos pasos, **CUANDO** marco el segundo paso primero, **ENTONCES** el avance guardado pasa a 1/2 y la tarea sigue abierta.
3. **DADO** todos los pasos marcados, **CUANDO** confirmo la ejecución, **ENTONCES** la tarea queda completada una sola vez y se bloquea el checklist.
4. **DADO** un vencimiento a las 15:00, **CUANDO** mantengo abierto el detalle desde las 14:50 y confirmo a las 15:01, **ENTONCES** puedo terminar y el cierre queda tardío.
5. **DADO** la misma tarea abierta y ya vencida, **CUANDO** intento abrir una nueva ejecución a las 15:00 o después, **ENTONCES** la apertura queda bloqueada. El avance de un compañero no me transfiere su permiso.

## Pantallas

[Wireframe de ejecutar el checklist desde el celular](02-ejecucion/wireframes/flujo.html). Los bloques delimitan las decisiones visibles y su orden de lectura. El acabado sigue DESIGN.md.

## Archivos

| Ruta | Función |
|---|---|
| `dist/*.js` | Interacción y datos |
| `dist/*.css` | Tarjetas, estados y adaptación móvil |
| `supabase/` | Persistencia y control de acceso |

## Verificación

Probar con dos estudiantes y una tarea compartida. Comparar el avance tras actualizar. Usar otra tarea con plazo cercano para abrir antes y para intentar una apertura nueva después. Para la comparación visual, abrir el wireframe y la vista equivalente a 390 y 1440 px. Registrar captura, ancho, diferencia y decisión.

## Resultados y pendientes

La evidencia ejecutada se registra en [Verificación del avance](verificacion.md). El equipo debe anotar la revisión humana en el PR y completar la validación de esta historia en su proyecto de Supabase.
