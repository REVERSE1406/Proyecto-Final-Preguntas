import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const url = Deno.env.get("SUPABASE_URL")!;
const key = Deno.env.get("SUPABASE_ANON_KEY")!;
const service = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers });
const hash = async (s: string) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)),
    ),
    (n) => n.toString(16).padStart(2, "0"),
  ).join("");
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers });
  if (req.method !== "POST")
    return reply({ error: "Método no disponible." }, 405);
  const bearer = req.headers.get("Authorization") || "";
  if (!bearer.startsWith("Bearer "))
    return reply({ error: "Inicia sesión." }, 401);
  const caller = createClient(url, key, {
    global: { headers: { Authorization: bearer } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const {
    data: { user },
    error,
  } = await caller.auth.getUser(bearer.slice(7));
  if (error || !user) return reply({ error: "La sesión caducó." }, 401);
  try {
    const body = await req.json();
    const deactivate = body.action === "deactivate";
    const reinstate = body.action === "reinstate";
    if (
      body.action === "create" || body.action === "reset" ||
      deactivate || reinstate
    ) {
      // Un JWT preexistente de una cuenta rotada tampoco sirve para administrar.
      const { error: adminError } = await caller.rpc("staff_assert_admin");
      if (adminError)
        return reply({ error: "Se requiere un administrador activo." }, 403);
      if (deactivate || reinstate) {
        const userId = body.userId;
        if (
          typeof userId !== "string" ||
          !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(userId)
        )
          return reply({ error: "Identificador de cuenta inválido." }, 400);
        // Las RPC vuelven a verificar el rol y cambian Auth y el perfil en la misma transacción.
        const { error: statusError } = await caller.rpc(
          deactivate ? "staff_deactivate" : "staff_reinstate",
          { p_user: userId },
        );
        if (!statusError) return reply({ ok: true });
        if (statusError.code === "42501")
          return reply({ error: "Se requiere un administrador activo." }, 403);
        if (statusError.code === "P0002")
          return reply({ error: "Cuenta de staff no encontrada." }, 404);
        if (statusError.code === "23514")
          return reply({ error: statusError.message }, 409);
        return reply({
          error: deactivate
            ? "No se pudo dar de baja la cuenta."
            : "No se pudo reintegrar la cuenta.",
        }, 500);
      }
      const password =
        "I2h!" + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
      if (body.action === "reset") {
        const { data: target, error: lookup } =
          await service.auth.admin.getUserById(String(body.userId || ""));
        if (lookup || target.user?.app_metadata.staff_role !== "student")
          return reply(
            { error: "Solo se restablecen cuentas de estudiantes." },
            400,
          );
        const { data: profile, error: stateError } = await service
          .from("staff_profiles")
          .select("active")
          .eq("id", target.user.id)
          .maybeSingle();
        if (stateError)
          return reply({ error: "No se pudo verificar el estado de la cuenta." }, 500);
        if (!profile?.active)
          return reply({ error: "Solo se restablecen cuentas activas." }, 409);
        const { error: reset } = await service.auth.admin.updateUserById(
          target.user.id,
          {
            password,
            app_metadata: {
              ...target.user.app_metadata,
              must_change: true,
              staff_temp_hash: await hash(password),
              staff_changed_at: new Date().toISOString(),
            },
          },
        );
        return reset
          ? reply({ error: "No se pudo restablecer la cuenta." }, 400)
          : reply({ password });
      }
      const name = String(body.name ?? "").trim();
      const email = String(body.email ?? "")
        .trim()
        .toLowerCase();
      if (
        !name ||
        name.length > 100 ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      )
        return reply({ error: "Revisa el nombre y el correo." }, 400);
      const { error: creation } = await service.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        app_metadata: {
          staff_role: "student",
          staff_name: name,
          must_change: true,
          staff_temp_hash: await hash(password),
        },
      });
      if (creation)
        return reply(
          {
            error:
              "No se pudo crear la cuenta. Comprueba si ese correo ya está registrado.",
          },
          400,
        );
      return reply({ password });
    }
    if (body.action === "rotate") {
      const { data: canRotate, error: checkError } =
        await caller.rpc("staff_can_rotate");
      if (checkError || !canRotate)
        return reply(
          { error: "Inicia sesión con la clave temporal vigente." },
          403,
        );
      const m = user.app_metadata;
      if (m.must_change !== true || m.staff_role !== "student")
        return reply(
          { error: "Esta cuenta no tiene un cambio pendiente." },
          403,
        );
      const password = String(body.password ?? "");
      if (
        password.length < 10 ||
        new TextEncoder().encode(password).length > 72 ||
        (await hash(password)) === m.staff_temp_hash
      )
        return reply(
          {
            error:
              "Usa una clave nueva de al menos 10 caracteres y hasta 72 bytes.",
          },
          400,
        );
      // El token de la sesión temporal queda inutilizable en cuanto se confirma la rotación.
      const { error: rotation } = await service.auth.admin.updateUserById(
        user.id,
        {
          password,
          app_metadata: {
            ...m,
            staff_temp_hash: null,
            must_change: false,
            staff_changed_at: new Date().toISOString(),
          },
        },
      );
      if (rotation)
        return reply({ error: "No se pudo actualizar la clave." }, 400);
      return reply({ ok: true });
    }
    return reply({ error: "Operación desconocida." }, 400);
  } catch {
    return reply({ error: "No se pudo procesar la solicitud." }, 400);
  }
});
