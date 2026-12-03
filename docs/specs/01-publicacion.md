# 01 · Publicar y asignar trabajo

## Historia y reglas

HU-01 · Como administrador quiero preparar el puesto de acreditaciones y dejar claro quién lo atiende.

Épicas E1, E2. Reglas del PRD R2.01–R2.09, R8.01.

## Criterios de aceptación

1. **DADO** un formulario vacío, **CUANDO** intento publicar sin título, lugar o pasos, **ENTONCES** la aplicación conserva lo escrito y solicita completar los campos obligatorios.
2. **DADO** el catálogo inicial, **CUANDO** elijo Salón Azul y dos estudiantes, **ENTONCES** la tarea se guarda con ese espacio y ambos responsables.
3. **DADO** una tarea con checklist y vencimiento, **CUANDO** la publico sin responsables ni observaciones, **ENTONCES** queda disponible para el administrador como No asignada.
4. **DADO** una observación inicial sobre credenciales, **CUANDO** publico y abro la tarea, **ENTONCES** la indicación se conserva junto a la tarea.

## Pantallas

[Wireframe de publicar y asignar trabajo](01-publicacion/wireframes/flujo.html). Los bloques delimitan las decisiones visibles y su orden de lectura. El acabado sigue DESIGN.md.

## Archivos

| Ruta | Función |
|---|---|
| `dist/index.html` | Entrada de la app |
| `dist/*.js` | Interacción y datos |
| `dist/*.css` | Tarjetas, estados y adaptación móvil |

## Verificación

Crear la tarea de muestra con dos estudiantes. Recargar. Revisar lugar, vencimiento, pasos y observación. Repetir sin responsable. Para la comparación visual, abrir el wireframe y la vista equivalente a 390 y 1440 px. Registrar captura, ancho, diferencia y decisión.

## Resultados y pendientes

La evidencia ejecutada se registra en [Verificación del avance](verificacion.md). El equipo debe anotar la revisión humana en el PR y completar la validación de esta historia en su proyecto de Supabase.
