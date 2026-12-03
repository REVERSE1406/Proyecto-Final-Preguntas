---
name: siguiente-spec
description: Tomar la siguiente historia de staff, verificar sus reglas y preparar el cambio para revisión.
---
1. Leer AGENTS.md y la historia solicitada en docs/backlog. Seleccionar solo una funcionalidad.
2. Localizar sus reglas atómicas en el PRD. Antes del trabajo visual leer DESIGN.md y abrir el wireframe.
3. Partir de main actualizado. Crear spec/NN-slug, o continuar la rama que corresponda al cambio abierto. Escribir y revisar los criterios antes de programar.
4. Registrar en la spec la historia, reglas, criterios DADO / CUANDO / ENTONCES, archivos y plan de verificación. Si habrá pantalla, crear el wireframe en docs/specs/NN-slug/wireframes/.
5. Implementar y verificar, incluida una prueba negativa de acceso o de estado. Registrar resultados observados, capturas y deuda. Hacer commits separados por paso.
6. Abrir el PR y pedir al revisor-de-turno que compruebe los casos límite. Atender los hallazgos y pedir revisión al otro integrante. Registrar su decisión antes del merge.
