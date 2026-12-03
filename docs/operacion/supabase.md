# Conectar la aplicación a tu proyecto Supabase

La aplicación usa Supabase Auth, Postgres y una Edge Function para altas, restablecimiento y cambio de contraseña. En una instalación nueva el tablero empieza vacío y el catálogo ya incluye los cuatro espacios. Una configuración vacía mantiene la pantalla de acceso bloqueada.

## 1. Crear y preparar el proyecto

1. En Supabase crea un proyecto. Guarda su contraseña de base de datos. En Authentication → Sign In / Providers, habilita Email y desactiva el registro público. Las cuentas del staff las crea el administrador. El frontend necesita la Data API con el esquema public habilitado.
2. En SQL Editor ejecuta una vez el contenido completo de `supabase/migrations/202612020001_staff.sql`. Instala permisos, políticas, funciones, tablas y lugares dentro de una transacción. En una base compartida revisa previamente que los nombres con prefijo staff estén disponibles.
3. Desde la raíz de este proyecto, con la CLI oficial de Supabase instalada, ejecuta `supabase login` y luego `supabase functions deploy staff-access --project-ref TU_REFERENCIA --use-api`. La referencia es el identificador de tu proyecto. La configuración versionada en `supabase/config.toml` deja la verificación del token a la función, que consulta Supabase Auth en cada petición. La función desplegada obtiene SUPABASE_URL, SUPABASE_ANON_KEY y SUPABASE_SERVICE_ROLE_KEY del entorno de Supabase. En instalaciones personalizadas deben estar configuradas en el entorno de la función.
4. Ejecuta `python3 scripts/conectar-supabase.py`. Introduce la Project URL, la **publishable key** y la **secret key** solicitadas. También se admiten las claves heredadas anon y service_role en sus campos correspondientes. El script solicita la clave privada sin mostrarla, crea el administrador y escribe en dist/config.js únicamente los dos valores públicos. Guarda en privado la contraseña que se imprime una vez. El usuario fijo es **admin@interact2hack.ec**. Una segunda ejecución conserva su clave.
5. Vuelve a publicar la carpeta `dist/` o ejecuta `python3 -m http.server 8000 --directory dist` y abre http://localhost:8000. Para la prueba entre dos dispositivos, abre la misma URL publicada con el mismo config.js. Accede como administrador, crea una cuenta desde Equipo y entrega al estudiante la clave temporal en privado. Debe elegir una nueva antes de ver tareas.

Usa como alternativa de migración la CLI con `supabase link --project-ref TU_REFERENCIA` y `supabase db push` en vez del SQL Editor. Elige una sola vía porque el script SQL de instalación está pensado para una base nueva. Las credenciales privadas permanecen en Supabase y en la sesión interactiva del script. La configuración pública puede versionarse. El acceso inicial temporal queda bloqueado por la base incluso si se omite la pantalla de cambio. Mantén desactivada la inscripción pública del proyecto.

## Comprobación en tu instancia

Abre dos sesiones independientes. Desde Admin crea una tarea con dos pasos para Ana y Leo. Entra como Ana y comprueba que completar un paso se refleja en Leo después de actualizar. Una tercera cuenta sin asignación debe recibir la lista vacía. Completa el segundo paso como Leo y confirma. El tablero debe sumar una sola tarea. En una tarea adicional abre el detalle antes del vencimiento, espera y confirma sin salir. Con otra tarea, espera hasta el plazo antes de abrirla para verificar el bloqueo.

Si el formulario no permite entrar, revisa dist/config.js en la **versión publicada**. Un error de función al crear cuentas suele indicar que falta el despliegue de staff-access. Si ya existe una cuenta con el correo de coordinación y carece de perfil administrador, revisa su propietario en Authentication antes de continuar. La creación del administrador se detiene en ese caso.

## Referencias de integración

- [Políticas de acceso por fila](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Autenticación de Edge Functions](https://supabase.com/docs/guides/functions/auth)
- [Creación administrativa de usuarios](https://supabase.com/docs/reference/javascript/auth-admin-createuser)
- [Actualización administrativa de credenciales](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid)
