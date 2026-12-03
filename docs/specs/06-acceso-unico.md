# 06 · Entrada única

## Historia y reglas

HU-06 · Como persona del evento quiero entrar sin pensar que administración tiene otra pantalla.

La pantalla de acceso presenta R1.02, R1.04 y R1.05. No agrega una regla de negocio. El control «Administración / Staff» solo indica quién está entrando: el formulario de correo y contraseña es el mismo y no cambia el rol de la cuenta. El cambio de clave temporal sigue en esta pantalla cuando la base lo exige, sin ese control.

La palabra «staff» junto al logotipo y el rótulo «Acceso de staff» salen de esta pantalla porque sugerían una entrada distinta.

## Criterios de aceptación

1. **DADO** la pantalla de inicio, **CUANDO** miro el logotipo, **ENTONCES** no aparece la palabra staff a su lado ni en el pie.
2. **DADO** la misma pantalla, **CUANDO** miro el control de la entrada, **ENTONCES** los segmentos dicen «Administración» y «Staff».
3. **DADO** «Administración» activo, **CUANDO** elijo «Staff», **ENTONCES** el indicador recorre el carril y cambia de ancho: más grande sobre Administración y más pequeño sobre Staff, cubriendo icono y título. El formulario no cambia. El control no elige el rol de la cuenta.
4. **DADO** el teclado, **CUANDO** uso las flechas sobre el control, **ENTONCES** cambia el segmento y el foco sigue visible.
5. **DADO** `prefers-reduced-motion`, **CUANDO** cambio de segmento, **ENTONCES** no hay transición.

## Pantallas

[Wireframe de la entrada única](06-acceso-unico/wireframes/acceso.html). Esquinas rectas y morado de DESIGN.md. El control de referencia aporta la estructura (carril, segmento activo, etiqueta e icono), no otra paleta.

## Archivos

| Ruta | Función |
|---|---|
| `dist/app.js` | Control, textos y ocultar «staff» en la entrada |
| `dist/styles.css` | Carril, ancho del segmento activo y deslizamiento |
| `dist/index.html` | Pie sin la palabra staff |
| `index.html` | Título de la pestaña de redirección |

## Verificación

Servir `dist/` y abrir la entrada sin sesión. Pulsar ambos segmentos, recorrerlos con Tab y flechas, y comprobar que el envío sigue siendo el inicio de sesión. Repetir con movimiento reducido.

## Resultados y pendientes

Verificado en el navegador el 2 de diciembre de 2026, en `http://127.0.0.1:8000/`, contra el wireframe `acceso.html`. El indicador de Administración mide 161 px y el de Staff 89 px; cada uno cubre el icono y el título de su segmento. Al pasar a Staff el ancho baja de forma continua (143 px, 116 px, 89 px) en 0,56 s y el correo sigue en el formulario. Con `prefers-reduced-motion` la transición queda en `none` y el ancho llega al destino en el primer frame. A 390 px el indicador de Staff cubre su segmento y la página no desborda en horizontal. Las capturas son [Administración](06-acceso-unico/capturas/entrada-administracion.png) y [Staff](06-acceso-unico/capturas/entrada-staff.png). No se modificó la función de cuentas ni las políticas de la base. Crear una cuenta con rol de consulta (`viewer`) sigue fuera de esta entrega porque esa alta vive en el servidor.
