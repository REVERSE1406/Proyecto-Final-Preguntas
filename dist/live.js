(() => {
  "use strict";
  const cfg = () => window.STAFF_SUPABASE || {};
  const enabled = () => Boolean(cfg().url || cfg().publishableKey);
  const base = () => {
    if (
      !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg().url) ||
      !cfg().publishableKey
    )
      throw Error(
        "Completa la URL del proyecto y su clave pública en config.js.",
      );
    return cfg().url.replace(/\/$/, "");
  };
  const sessionKey = () => "staff.session." + base();
  const sessionData = () =>
    JSON.parse(sessionStorage.getItem(sessionKey()) || "null");
  const keep = (s) => {
    if (s) sessionStorage.setItem(sessionKey(), JSON.stringify(s));
    else sessionStorage.removeItem(sessionKey());
  };
  const opens = new Map();
  let refreshing;
  async function request(path, options = {}, token) {
    const res = await fetch(base() + path, {
      ...options,
      cache: "no-store",
      headers: {
        apikey: cfg().publishableKey,
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...options.headers,
      },
    });
    const raw = await res.text();
    let json;
    try {
      json = raw ? JSON.parse(raw) : null;
    } catch {
      throw Object.assign(Error("Supabase devolvió una respuesta inesperada."), {
        status: res.status,
      });
    }
    if (!res.ok)
      throw Object.assign(
        Error(
          json?.error_description ||
            json?.message ||
            json?.msg ||
            json?.error ||
            "No se pudo guardar el cambio.",
        ),
        { status: res.status },
      );
    return json;
  }
  const post = (body) => ({ method: "POST", body: JSON.stringify(body) });
  async function access() {
    const s = sessionData();
    if (!s) throw Error("Inicia sesión para continuar.");
    if (s.expires_at * 1000 > Date.now() + 60000) return s.access_token;
    if (!refreshing)
      refreshing = request(
        "/auth/v1/token?grant_type=refresh_token",
        post({ refresh_token: s.refresh_token }),
      )
        .then((next) => {
          keep(next);
          return next.access_token;
        })
        .catch((e) => {
          if (e.status === 400 || e.status === 401) keep(null);
          throw e;
        })
        .finally(() => {
          refreshing = null;
        });
    return refreshing;
  }
  const data = async (path, opt) =>
    request("/rest/v1/" + path, opt, await access());
  const rpc = (name, args) => data("rpc/staff_" + name, post(args));
  const edge = async (body) =>
    request("/functions/v1/staff-access", post(body), await access());
  const profile = (row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    mustChange: row.must_change,
    active: row.active !== false,
  });
  async function session() {
    if (!enabled() || !sessionData()) return null;
    const id = sessionData().user.id;
    const rows = await data(
      "staff_profiles?select=*&id=eq." + encodeURIComponent(id),
    );
    if (!rows[0]) {
      keep(null);
      throw Error("Tu cuenta aún no pertenece al staff.");
    }
    return profile(rows[0]);
  }
  async function login(email, password) {
    const s = await request(
      "/auth/v1/token?grant_type=password",
      post({ email, password }),
    );
    opens.clear();
    keep(s);
    return session();
  }
  async function logout() {
    try {
      if (sessionData())
        await request("/auth/v1/logout?scope=local", post({}), await access());
    } finally {
      opens.clear();
      keep(null);
    }
  }
  async function changePassword(password) {
    const email = sessionData().user.email;
    await edge({ action: "rotate", password });
    keep(null);
    opens.clear();
    return email;
  }
  async function load() {
    const [users, places, rows, assigned, steps, notes, started, initialNotes] =
      await Promise.all([
        data("staff_profiles?select=*&order=name"),
        data("staff_places?select=*&order=name"),
        data(
          "staff_tasks?select=id,title,description,place_id,due,completed_at,completed_by,archived_at&order=due",
        ),
        data("staff_assignments?select=*"),
        data("staff_steps?select=*&order=position"),
        data("staff_observations?select=*&order=at"),
        rpc("started", {}),
        rpc("initial_notes", {}),
      ]);
    const parts = (arr, id) => arr.filter((r) => r.task_id === id);
    return {
      users: users.map(profile),
      places,
      tasks: rows.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        placeId: t.place_id,
        due: t.due,
        notes: initialNotes.find((n) => n.task_id === t.id)?.notes || "",
        completedAt: t.completed_at,
        completedBy: t.completed_by,
        archivedAt: t.archived_at,
        assignees: parts(assigned, t.id).map((a) => a.user_id),
        startedBy: parts(started, t.id).map((a) => a.user_id),
        steps: parts(steps, t.id).map((s) => ({
          id: s.id,
          text: s.text,
          done: s.done,
        })),
        observations: parts(notes, t.id).map((n) => ({
          userId: n.user_id,
          text: n.text,
          at: n.at,
        })),
      })),
    };
  }
  const taskArgs = (id) => ({ p_task: id, p_token: opens.get(id) || null });
  window.Live = {
    enabled,
    session,
    login,
    changePassword,
    logout,
    load,
    createUser: ({ name, email }) => edge({ action: "create", name, email }),
    resetUser: (userId) => edge({ action: "reset", userId }),
    deactivateUser: (userId) => edge({ action: "deactivate", userId }),
    async reinstateUser(userId) {
      try {
        return await edge({ action: "reinstate", userId });
      } catch (error) {
        if (error.status === 400 && error.message === "Operación desconocida.")
          throw Object.assign(
            Error("El servidor aún no admite la reintegración. Avisa al equipo de soporte."),
            { status: error.status },
          );
        throw error;
      }
    },
    editTask: (id, t) =>
      rpc("edit", {
        p_task: id,
        p_title: t.title,
        p_description: t.description,
        p_place: t.placeId,
        p_due: t.due,
        p_ids: t.assignees,
        p_steps: t.steps,
        p_notes: t.notes || "",
      }),
    savePlace: ({ id, name }) =>
      rpc("place", { p_id: id || null, p_name: name }),
    createTask: (t) =>
      rpc("create", {
        p_title: t.title,
        p_description: t.description,
        p_place: t.placeId,
        p_due: t.due,
        p_ids: t.assignees,
        p_steps: t.steps,
        p_notes: t.notes || "",
      }),
    assignTask: (id, assignees) =>
      rpc("assign", { p_task: id, p_ids: assignees }),
    async openTask(id) {
      opens.clear();
      const token = await rpc("open", { p_task: id });
      if (token) opens.set(id, token);
    },
    async closeTask() {
      const issued = [...opens.entries()];
      opens.clear();
      await Promise.all(
        issued.map(([id, token]) =>
          rpc("close", { p_task: id, p_token: token }),
        ),
      );
    },
    toggleStep: (id, stepId, done) =>
      rpc("step", { ...taskArgs(id), p_step: stepId, p_done: done }),
    observeTask: (id, text) =>
      rpc("observe", { ...taskArgs(id), p_text: text }),
    completeTask: (id) => rpc("complete", taskArgs(id)),
    archiveTask: (id) => rpc("archive", { p_task: id }),
  };
})();
