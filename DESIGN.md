# DESIGN.md · Parte de turno

**Sistema de diseño para el staff de Interact2Hack · versión 1.0**
**Equipo del proyecto:** Martin Bastidas y Ariel Bourgeat.

## 1. Nombre, propósito y uso

Parte de turno adapta la identidad **Señal Neón** a la logística. Su unidad de lectura es una tarea con estado, responsable, lugar y hora límite. El PRD decide qué ocurre. Este archivo decide cómo se presenta. El brand board representa esta especificación y se abre por sí solo.

## 2. Brief

**Directa, legible, coordinada.** El referente es el parte de turno de la mesa de acreditaciones: al recibir un relevo hay que distinguir en segundos qué falta y quién continúa. En escritorio, el administrador distribuye y corrige el trabajo, y el organizador lee los retrasos. En un celular, un estudiante consulta su tarea entre actividades. Los fallos de conexión se anuncian junto a la acción afectada (R13).

La respuesta P-29 preveía una identidad provisional hasta la llegada de los recursos oficiales. El PDF «Recursos Interact2Hack 2027» identifica el brandboard «Señal Neón». Ese HTML suministra el logotipo, la fotografía y las dos familias tipográficas incrustadas. La paleta operativa que se amplía para los estados es una decisión de diseño, no una respuesta nueva del cliente.

## 3. Principios

1. **La hora siempre tiene contexto.** La vista de tarea muestra hora local y día junto a su lugar. La cola prioriza tareas abiertas vencidas y luego próximas a vencer (R10).
2. **Una lista, dos niveles de avance.** La ficha cuenta pasos; el tablero cuenta tareas confirmadas. Ambos indicadores expresan también su fracción (R6, R7, R11).
3. **Todo estado admite lectura en voz alta.** El nombre acompaña a un símbolo. El color refuerza la diferencia. El lector de pantalla recibe el texto una sola vez.
4. **Señal Neón en el sitio de trabajo.** Negro dominante, esquinas rectas y logotipo sin alterar. La fotografía permanece en la portada de referencia. Los datos operativos descansan sobre fondos sólidos.

## 4. Decisiones de diseño

- La dirección elegida, **Parte de turno**, mantiene el plazo junto al estado y al responsable. «Línea de plazos» privilegia la comparación de horas y «Cartel de jornada» privilegia la foto. Las tres están en `docs/diseno/criticas/02-direcciones.html`.
- La ficha usa un texto de ejecución y una señal de plazo separados: «En progreso» y «Próxima a vencer» pueden coexistir. Una tarea completada tarde conserva «Tardía».
- La única acción primaria sólida ocupa el punto de decisión. El lima destaca el porcentaje global una sola vez por vista. Las confirmaciones ordinarias usan verde salvia, un color operativo distinto.
- El borde esencial de un campo usa un valor opaco medido. El borde tenue del referente queda reservado a divisiones decorativas.
- El logotipo original mantiene su proporción, sobre negro, con ancho mínimo 96 px y margen libre equivalente a la altura del «2». El uso operativo de una mano requiere controles amplios sin adornos sobre la lista.

## 5. Tokens

### 5.1 Paleta

| Token | Valor | Función |
|---|---|---|
| `--fondo` | `#050307` | Fondo de la página y de los campos. |
| `--tinta` | `#0B0612` | Superficie elevada y texto sobre botones sólidos. |
| `--blanco` | `#FFFFFF` | Texto principal e iconos. |
| `--secundario` | `#BFB8C7` | Texto auxiliar, rótulos y horas secundarias. |
| `--neon` | `#A46CFB` | Marca, enlaces subrayados, acción principal y foco en oscuro. |
| `--profundo` | `#5B2BB5` | Grado de fotografía y realce de acción. |
| `--lima` | `#5CF000` | Únicamente el dato principal de cumplimiento. |
| `--borde` | `#84798F` | Límite visible de controles. |
| `--linea` | `#342D3D` | Separadores exclusivamente decorativos. |
| `--pendiente` | `#D0C8D9` | Pendiente y Archivada; distinguir mediante texto y símbolo. |
| `--progreso` | `#C6A3FF` | En progreso. |
| `--completada` | `#B0DFC7` | Completada; confirmación guardada. |
| `--proxima` | `#FFD18A` | Próxima a vencer; advertencia. |
| `--vencida` | `#FFA7AE` | Vencida, Tardía, error de guardado y validación. |

### 5.2 Estados y señales

| Texto visible | Símbolo | Token de primer plano | Criterio |
|---|---|---|---|
| Pendiente | Círculo vacío | `--pendiente` | No hay pasos marcados. |
| En progreso | Círculo medio lleno | `--progreso` | Hay pasos marcados y falta confirmar, incluso con 4/4. |
| Completada | Marca de verificación | `--completada` | Un responsable confirmó; la tarea cuenta una vez. |
| Próxima a vencer | Reloj | `--proxima` | Tarea abierta con más de 0 y hasta 120 minutos por delante. |
| Vencida | Triángulo de alerta | `--vencida` | Tarea abierta al llegar o superar el plazo. |
| Tardía | Reloj con marca | `--vencida` | La confirmación se produjo después del plazo. |
| Archivada | Caja de archivo | `--pendiente` | Fuera de la lista activa; conserva el historial. |

### 5.3 Tipografía

| Uso | Familia | Peso | Tamaño | Interlínea | Aplicación |
|---|---|---|---|---|---|
| Display | Big Shoulders Display | 900 | clamp(48px, 8vw, 104px) | 0.94 | Portada. |
| Sección | Big Shoulders Display | 700 | clamp(32px, 4.5vw, 54px) | 1 | Secciones. |
| Tarea | Big Shoulders Display | 700 | 30px | 1.05 | Título de tarea. |
| Cuerpo | Sora | 400 | 16px | 1.55 | Contenido y campos. |
| Control | Sora | 600 | 15px | 1.4 | Acciones y énfasis. |
| Detalle | Sora | 400 | 14px | 1.5 | Fechas y responsables. |

Los títulos se componen en mayúsculas. Los nombres, las instrucciones y las horas mantienen su grafía natural. En cifras comparables se usan números tabulares si la tipografía los admite. Reservas locales: Arial Narrow y Arial para titulares, system-ui para lectura. El HTML incluye los cuatro pesos oficiales, de modo que la muestra funciona sin internet.

### 5.4 Medidas y movimiento

| Token de medida | Valor | Aplicación |
|---|---|---|
| `--e1` | 4px | Ajuste mínimo |
| `--e2` | 8px | Elementos de una misma línea |
| `--e3` | 12px | Metadatos |
| `--e4` | 16px | Relleno y margen móvil |
| `--e5` | 24px | Distancia entre bloques |
| `--e6` | 32px | Sección compacta |
| `--e7` | 48px | Separación de secciones |
| `--e8` | 64px | Ritmo de portada |
| `--radio` | 0px | Tarjetas, botones y campos de esquinas rectas |
| `--toque` | 48px | Alto y ancho táctil mínimo |
| `--trazo` | 2px | Borde de controles e iconos |
| `--foco` | 3px | Anillo de foco exterior; separación de 3 px |
| `--duracion` | 120ms | Cambio de color al pasar el puntero o activar |
| `--reducida` | 0ms | Movimiento reducido |

Curva de transición: `cubic-bezier(.16,1,.3,1)`. El cambio de estado es inmediato. La animación no retrasa el mensaje, no parpadea y no bloquea la interacción. Con movimiento reducido se elimina la transición.

## 6. Distribución

Contenedor máximo de 1200 px. Desde 960 px, la zona de ejemplos usa dos columnas, con la cola de tareas en la izquierda y la ficha seleccionada en la derecha. Entre 600 y 959 px se emplea una columna operativa y margen de 24 px. Por debajo de 600 px se usa una columna y 16 px de margen. Cada elemento conserva un orden de lectura continuo a 320 px y con ampliación. El organizador lee la cola y la fracción general; el estudiante abre sus tareas y actúa sobre el detalle; el administrador dispone además del formulario de publicación.

## 7. Componentes y comportamiento

1. **Tarjeta de tarea (R2, R6, R10).** Título, estado de ejecución, señal de plazo si corresponde, fecha/hora local, lugar y responsables. La tarea sin responsable dice «Sin asignar». En lectura no hay controles de edición. Si la ficha es seleccionable, se activa con teclado y muestra foco; en el muestrario las fichas de la cola son de lectura.
2. **Ítem de checklist (R4–R7).** Con etiqueta que activa toda la fila. Estados sin marcar, marcado, foco y bloqueado tras el cierre. El indicador «2 de 4 pasos» se actualiza junto a la marca. A 4/4 se habilita «Confirmar tarea» y se muestra «Lista para confirmar»; el cierre todavía requiere acción. Una confirmación bloquea la lista compartida.
3. **Insignia (R7, R9, R10, R12).** Icono de 18 px y nombre completo, sin abreviaturas. Las siete variantes están en §5.2. «Archivada» identifica una condición de visibilidad. «Próxima a vencer», «Vencida» y «Tardía» son señales de plazo, nunca sustituyen el estado de ejecución.
4. **Formulario de publicación (R2).** Título, descripción, lugar, fecha, hora y al menos un paso. Responsable opcional. Cada campo tiene etiqueta visible. Se mantiene el contenido ante errores, se indica el primer campo inválido y se asocia la explicación. El muestrario ofrece una validación local de los seis datos; no crea tareas en el evento.
5. **Botón.** Primario en neón con texto tinta; al pasar el puntero o pulsar, profundo con texto blanco y contorno neón. Secundario con borde visible; foco externo y espacio de separación. Deshabilitado de forma nativa, con el requisito escrito junto al botón. El mensaje de éxito aparece una sola vez aunque se repita la acción.
6. **Aviso (R10, R12, R13).** Información, éxito, advertencia y error con símbolo, texto y causa. El error de conexión usa «No se guardó el cambio» y permite reintentar al recuperar conexión. Nunca anuncia éxito antes de guardar. En el tablero de muestra se puede ensayar una interrupción sin afectar datos reales.
7. **Indicador de cumplimiento (R11).** Nombre, fracción y porcentaje. Divide completadas por publicadas no archivadas, incluidas las sin asignar (S2). Redondea al entero más cercano para lectura. El filtro por estudiante afecta el detalle, no la cifra rotulada «Cumplimiento general». Total cero: «Sin tareas para calcular»; no se dibuja un porcentaje ficticio. El indicador de una tarea siempre dice «pasos».
8. **Estados de pantalla.** Carga con texto «Cargando tareas»; lista vacía con «Sin tareas asignadas»; error con recuperación y detalle de consulta sin acciones administrativas. Una tarea tardía confirmada sigue completada y muestra la marca histórica Tardía.

## 8. Accesibilidad

Contrastes recalculados sobre colores opacos en sRGB. Para cada canal normalizado, usar c/12,92 si c ≤ 0,04045, o ((c+0,055)/1,055)^2,4. L = 0,2126R + 0,7152G + 0,0722B. Relación = (L mayor + 0,05)/(L menor + 0,05). Valores redondeados a dos decimales; el cumplimiento se evalúa antes de redondear. Solo se autorizan los pares siguientes para texto, controles y foco.

| Primer plano | Fondo | Aplicación | Relación | Mínimo |
|---|---|---|---:|---:|
| `--blanco` | `--fondo` | Texto e iconos | 20.54:1 | 4.5:1 |
| `--blanco` | `--tinta` | Texto e iconos | 20.02:1 | 4.5:1 |
| `--secundario` | `--fondo` | Texto e iconos | 10.66:1 | 4.5:1 |
| `--secundario` | `--tinta` | Texto e iconos | 10.39:1 | 4.5:1 |
| `--neon` | `--fondo` | Texto e iconos | 5.98:1 | 4.5:1 |
| `--neon` | `--tinta` | Texto e iconos | 5.83:1 | 4.5:1 |
| `--lima` | `--fondo` | Texto e iconos | 13.61:1 | 4.5:1 |
| `--lima` | `--tinta` | Texto e iconos | 13.27:1 | 4.5:1 |
| `--pendiente` | `--fondo` | Texto e iconos | 12.66:1 | 4.5:1 |
| `--pendiente` | `--tinta` | Texto e iconos | 12.34:1 | 4.5:1 |
| `--progreso` | `--fondo` | Texto e iconos | 9.86:1 | 4.5:1 |
| `--progreso` | `--tinta` | Texto e iconos | 9.61:1 | 4.5:1 |
| `--completada` | `--fondo` | Texto e iconos | 13.91:1 | 4.5:1 |
| `--completada` | `--tinta` | Texto e iconos | 13.56:1 | 4.5:1 |
| `--proxima` | `--fondo` | Texto e iconos | 14.41:1 | 4.5:1 |
| `--proxima` | `--tinta` | Texto e iconos | 14.05:1 | 4.5:1 |
| `--vencida` | `--fondo` | Texto e iconos | 11.14:1 | 4.5:1 |
| `--vencida` | `--tinta` | Texto e iconos | 10.86:1 | 4.5:1 |
| `--tinta` | `--neon` | Texto del botón | 5.83:1 | 4.5:1 |
| `--blanco` | `--profundo` | Texto de acción al pasar el puntero | 8.54:1 | 4.5:1 |
| `--borde` | `--tinta` | Borde de control | 4.87:1 | 3:1 |
| `--borde` | `--fondo` | Borde de control | 5.00:1 | 3:1 |
| `--neon` | `--tinta` | Foco y progreso de la lista | 5.83:1 | 3:1 |
| `--neon` | `--fondo` | Foco y progreso de la lista | 5.98:1 | 3:1 |
| `--lima` | `--tinta` | Indicador general | 13.27:1 | 3:1 |
| `--tinta` | `--lima` | Reserva de marca para texto sobre lima | 13.27:1 | 4.5:1 |

El anillo neón se dibuja sobre una franja de fondo oscuro que lo separa del control. Los iconos que repiten la etiqueta son decorativos. La etiqueta de cada casilla y el botón tienen un objetivo mínimo de 48 × 48 px. Los estados dinámicos se anuncian sin mover el foco salvo en errores de formulario. Un texto de ayuda persiste junto a los botones no disponibles. Los lectores de pantalla pueden saltar al contenido. Los enlaces se distinguen por subrayado o posición inequívoca dentro de la navegación.

## 9. Reglas para el agente

Implementar primero R2, R6, R7 y R10; conservar los demás criterios en la misma especificación. Respetar los roles y las decisiones S1–S8 en el PRD. Usar solo los pares de contraste autorizados para controles y texto. Reutilizar el logotipo original sin recoloración y aplicar el grado morado solo a las fotografías. Para mostrar una alerta, añadir también su texto accesible. Mantener el avance de los otros pasos si el administrador edita uno. Respetar el último guardado si falla la conexión. Quedan excluidos del piloto la sincronización sin conexión, la evidencia obligatoria, el envío de mensajes externos y la administración de otras ediciones.

## 10. Criterios verificables

| ID | Resultado esperado | Cómo comprobarlo |
|---|---|---|
| D-01 | Identidad oficial reconocible, logotipo ≥96 px y sin distorsión. | Comparar con el archivo Señal Neón y medir ancho y proporción. |
| D-02 | Todos los pares de texto ≥4,5:1 y bordes esenciales ≥3:1. | Recalcular cada combinación de §8 y comparar con el estilo renderizado. |
| D-03 | Controles de al menos 48 × 48 px con foco visible. | Recorrer con Tab y Espacio y medir las áreas activables, incluidas etiquetas de pasos. |
| D-04 | Pendiente, En progreso y Completada tienen nombres e iconos distintos. | Revisar la muestra en escala de grises; comprobar que cada nombre sigue presente. |
| D-05 | Se distinguen el plazo y la ejecución. | En una tarea de las 16:00 comprobar aviso a las 14:00; si permanece abierta, comprobar Vencida a las 16:00. |
| D-06 | La lista compartida admite completar pasos en cualquier orden. | Partir de 2/4; marcar los otros dos. A 4/4 el cierre sigue pendiente hasta Confirmar. |
| D-07 | Una confirmación suma una tarea una sola vez. | En la muestra, pasar de 1/4 tareas a 2/4. Comprobar que ya no se puede cambiar el cierre. |
| D-08 | Un fallo de conexión conserva el avance guardado. | Activar el ejemplo sin conexión, intentar marcar y verificar el aviso. Recuperar conexión y repetir. |
| D-09 | Un total vacío y un cierre tardío se leen correctamente. | Comprobar «Sin tareas para calcular» y «Completada · Tardía» en las variantes. |
| D-10 | Sin desplazamiento horizontal a 320 px; controles con etiquetas visibles. | Abrir a 320, 390, 768 y 1440 px y ampliar al 200 %; revisar lectura y alcance del foco. |
| D-11 | Respeta movimiento reducido. | Activar la preferencia y comprobar duración efectiva de 0 ms. |
| D-12 | El formulario señala errores por campo y acepta omitir el responsable. | Intentar validar con título vacío, corregirlo y validar los seis campos mínimos. |
| D-13 | La tarjeta informa lugar, responsable y plazo; el perfil de consulta carece de edición. | Leer una tarea de la cola y el ejemplo sin asignar. |
| D-14 | El brand board abre sin conexión. | Abrir el HTML local con la red bloqueada y verificar fuentes, logotipo, foto y muestras. |

## 11. Datos de la muestra

Referencia visual del 20 de febrero, 14:00, hora local. Los nombres son datos de ejemplo para demostrar los componentes.

| Tarea | Lugar | Responsable | Plazo | Ejecución | Plazo visible |
|---|---|---|---|---|---|
| Probar el audio de la sala | Auditorio | Nora | 13:45 | En progreso | Vencida |
| Preparar acreditaciones | Mesa de registro | Ana y Leo | 16:00 | En progreso | Próxima a vencer |
| Reponer agua | Punto de hidratación | Sin asignar | 17:15 | Pendiente | — |
| Señalizar la entrada | Acceso principal | Luis | 13:00 | Completada | — |

En «Preparar acreditaciones», la ubicación y las credenciales ya están verificadas. Faltan preparar el material y verificar el punto de entrega. El tablero empieza en 1 de 4 tareas confirmadas, 25 %. Las demás muestras de estados son ejemplos aislados y no se suman a esta cola.
