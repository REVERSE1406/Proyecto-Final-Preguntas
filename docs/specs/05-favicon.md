# 05 · Icono de pestaña

## Historia y reglas

HU-05 · Como visitante quiero reconocer Interact2Hack en la pestaña del navegador.

Cubre la identidad de la edición (R15.01) en el cromo del navegador. No cambia reglas de acceso ni de tareas. La mascota es la imagen entregada del Hacker Cat. La paleta de la aplicación sigue DESIGN.md.

## Criterios de aceptación

1. **DADO** cualquier página HTML del proyecto abierta en el navegador, **CUANDO** miro la pestaña, **ENTONCES** el icono es el Hacker Cat y no el globo predeterminado.
2. **DADO** la aplicación en `dist/`, **CUANDO** recargo, **ENTONCES** la misma imagen se usa como icono y como icono de inicio en el dispositivo.

## Archivos

| Ruta | Función |
|---|---|
| `dist/assets/hacker-cat.png` | Imagen del icono |
| `dist/index.html` | Icono de la aplicación |
| `index.html` | Icono de la redirección |
| `docs/diseno/brand-board.html` | Icono del brand board |
| `docs/diseno/criticas/02-direcciones.html` | Icono de las direcciones |
| `docs/cliente/recorrido-visual.html` | Icono del recorrido |
| `docs/specs/*/wireframes/flujo.html` | Icono de los wireframes |

## Verificación

Abrir `dist/index.html` servido por HTTP y confirmar el icono de la pestaña. Abrir el brand board y un wireframe en otras pestañas y comparar el mismo archivo.

## Resultados y pendientes

Pendiente de captura en el navegador de esta sesión. La imagen conserva el fondo negro del archivo recibido.
