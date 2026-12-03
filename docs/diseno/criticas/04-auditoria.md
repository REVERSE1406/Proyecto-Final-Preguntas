# Auditoría del brand board

Martin Bastidas y Ariel Bourgeat · Avance 2

## Verificación

| Área | Evidencia | Resultado |
|---|---|---|
| Contraste | Valores sRGB de DESIGN.md, cotejados con los tokens exportados. | Todos los pares prescritos superan el mínimo asignado de 4,5:1 para texto o 3:1 para controles. |
| Responsive | Chromium a 320, 390, 768, 960 y 1440 px. Ampliación al 200 % en escritorio. | Sin desplazamiento horizontal. |
| Áreas táctiles | Medición de botones, enlaces de navegación, campos, etiquetas del checklist y controles desplegables en los cinco anchos. | 48 × 48 px como mínimo. |
| Teclado | Tab inicial, enlace de salto, foco de 3 px y foco en el primer campo inválido. | El foco aparece y la recuperación del formulario lleva al campo correcto. |
| Movimiento | Preferencia de movimiento reducido en Chromium. | Duración computada de 0 s. |
| Estado y conexión | Marcar pasos sin conexión, volver a conectar, completar la lista y confirmar. | El fallo conserva el avance. Con 4/4 el tablero sigue en 25 %. Confirmar una vez lo lleva a 50 % y bloquea la lista. |
| Formulario | Validar sin título y repetir con título y responsable vacío. | Se identifica el error. Con los datos mínimos se acepta la muestra. |
| Portabilidad y fuentes | Apertura con red bloqueada. Inspección de fuentes, dimensiones de imágenes y solicitudes. | Cuatro fuentes incrustadas cargadas, logo y foto visibles, cero solicitudes HTTP. |
| Integridad | Detector de Impeccable sobre brand-board.html. | Cero hallazgos devueltos por el escáner estático. |

## Alcance de las pruebas

Los recorridos evaluados son los de la muestra autocontenida. La persistencia y concurrencia entre dispositivos y la prueba con 60 personas corresponden al producto funcional del Avance 3. Tampoco se realizaron pruebas con un lector de pantalla real o un dispositivo móvil físico. Las láminas se auditaron con el detector en escritorio y móvil. Se distinguieron sus alertas automáticas de los defectos comprobados en navegador, registrados en la [crítica](03-critica-impeccable.md).

[Referencia de la auditoría de Impeccable](https://impeccable.style/docs/audit/)
