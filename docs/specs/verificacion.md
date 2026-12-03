# Registro de verificación

Este registro distingue evidencia de ejecución y criterios que todavía requieren validación. Vincular cada captura con la spec, el tamaño de pantalla y el wireframe correspondientes.

| Spec | Recorrido por verificar en el proyecto de clase | Evidencia humana |
|---|---|---|
| 01 | Publicación con dos responsables y con asignación pendiente | Pendiente |
| 02 | Dos cuentas, checklist compartido, plazo y cierre tardío | Pendiente |
| 03 | Cumplimiento, selección de día y selección de lugar | Pendiente |
| 04 | Cuenta temporal, cambio obligatorio y aislamiento de datos | Pendiente |

Las pruebas de integración contra un proyecto Supabase y el ensayo con dos dispositivos requieren la configuración indicada en el README. La auditoría del Avance 2 corresponde únicamente a sus láminas de diseño.

## Prueba ejecutada sobre el adaptador de demostración

El comando `node docs/specs/verificacion/demo.mjs` ejecuta el recorrido con el fixture de pruebas de lógica, almacenes aislados y reloj controlado. Resultado de la ejecución del 2 de diciembre: cuatro grupos superados, código de salida 0.

| Spec | Comportamiento observado |
|---|---|
| 01 | Renombrar una sede conservó su identificador. Se guardaron título, observación y dos responsables. Una segunda tarea se guardó sin asignación. |
| 02 | El segundo responsable leyó el paso marcado por el primero. Se rechazó el cierre incompleto. La ficha abierta antes del plazo permitió un cierre tardío. Se rechazó una segunda confirmación. |
| 03 | Los datos de cumplimiento aumentaron en una tarea. Se rechazó abrir una tarea pendiente justo al vencer. |
| 04 | Una cuenta recién creada necesitó cambiar su contraseña. La clave anterior dejó de servir. Una cuenta ajena a la tarea no pudo consultarla ni abrirla mediante el adaptador. |

La prueba usa Node y no cubre la presentación visual, dos dispositivos ni las políticas de la base de datos. La comparación de capturas y la validación en el proyecto conectado se registran por separado.

La interfaz publicada utiliza el adaptador de Supabase. El fixture de Node se mantiene fuera de dist y se usa únicamente para pruebas aisladas.

## Recorrido verificado en navegador

[Ver las seis capturas](../cliente/recorrido-visual.html). En la interfaz real con un adaptador aislado, el administrador publicó «Verificar las pulseras de ingreso» en Casablanca para Ana Torres. Ana inició sesión, marcó los dos pasos y confirmó. El tablero pasó de cuatro a cinco tareas completas sobre nueve. La selección de febrero mostró las nueve en su fecha. Una ficha compartida se abrió en una ventana de 390 px. El acceso publicado exige configuración de Supabase.
