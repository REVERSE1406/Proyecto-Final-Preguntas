(() => {
  "use strict";
  const api = window.Live;
  const $ = (id) => document.getElementById(id),
    esc = (v) =>
      String(v ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  const paths = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    task: "M8 5h12 M8 12h12 M8 19h12 M3 4l1 1 2-2 M3 11l1 1 2-2 M3 18l1 1 2-2",
    cal: "M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18",
    pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    users:
      "M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21v-2a8 8 0 0 1 16 0v2 M17 4a4 4 0 0 1 0 8 M20 15q3 1 3 5",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2",
    plus: "M12 4v16 M4 12h16",
    check: "M4 12l5 5L20 6",
    chev: "M9 5l7 7-7 7",
    down: "M6 9l6 6 6-6",
    bolt: "M14 2L4 14h7l-1 8L21 9h-8z",
    flag: "M4 22V3 M5 4q4-3 8 0t8 0v9q-4 3-8 0t-8 0",
    warn: "M12 3L2 21h20z M12 9v5 M12 17v1",
    cross: "M5 5l14 14 M19 5L5 19",
    disc: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
    edit: "M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4",
    exit: "M10 4H3v16h7 M9 12h12 M16 7l5 5-5 5",
    filter: "M3 6h18 M6 12h12 M9 18h6",
    activity: "M2 13h4l3-8 5 15 3-8h5",
  };
  const icon = (k, n = 18) =>
    '<svg aria-hidden="true" width="' +
    n +
    '" height="' +
    n +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[k] +
    '"/></svg>';
  const now = () => new Date(),
    fmt = (d, opt) =>
      new Intl.DateTimeFormat("es-EC", {
        timeZone: "America/Guayaquil",
        ...opt,
      }).format(new Date(d)),
    time = (d) =>
      fmt(d, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
    date = (d) => fmt(d, { day: "numeric", month: "short" }),
    isoDay = (d) =>
      new Intl.DateTimeFormat("sv-SE", {
        timeZone: "America/Guayaquil",
      }).format(new Date(d));
  const navs = [
    ["Tablero", "grid"],
    ["Tareas", "task"],
    ["Calendario", "cal"],
    ["Lugares", "pin"],
    ["Staff", "users"],
  ];
  let user,
    db = { tasks: [], users: [], places: [] },
    view = "Tablero",
    filter = "Todas",
    placeFilter = "",
    personFilter = "",
    selected = "",
    stepFlash = "",
    chosenDay = "",
    month = "",
    busy = false,
    interaction = 0,
    lastFocus,
    authMode = "admin";
  const admin = () => user?.role === "admin",
    student = () => user?.role === "student",
    availableStaff = (u) => u.role === "student" && u.active !== false,
    active = () => db.tasks.filter((t) => !t.archivedAt),
    place = (id) => db.places.find((p) => p.id === id)?.name || "Lugar",
    person = (id) => db.users.find((p) => p.id === id)?.name || "Staff",
    initials = (name) =>
      name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();
  function execution(t) {
    return t.completedAt
      ? "Completada"
      : !t.assignees.length
        ? "No asignada"
        : t.steps.some((s) => s.done)
          ? "En progreso"
          : "Pendiente";
  }
  function state(t) {
    if (t.completedAt) return "Completada";
    if (new Date(t.due) <= now()) return "Vencida";
    if (!t.assignees.length) return "No asignada";
    return t.steps.some((s) => s.done) ? "En progreso" : "Pendiente";
  }
  const soon = (t) => {
    const remaining = new Date(t.due) - now();
    return !t.completedAt && remaining > 0 && remaining <= 7200000;
  };
  const statusInfo = {
    "No asignada": ["disc", "neutral"],
    "En progreso": ["activity", "purple"],
    Pendiente: ["disc", "neutral"],
    Completada: ["check", "green"],
    Vencida: ["warn", "red"],
    "Por vencer": ["clock", "amber"],
    Tardía: ["clock", "red"],
  };
  const morphMemory = new Map();
  const morphPending = new Map();
  const motionOff = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function morphHtml(key, text) {
    const prev = morphMemory.get(key);
    if (prev && prev !== text) morphPending.set(key, prev);
    else if (morphPending.get(key) === undefined) morphPending.delete(key);
    morphMemory.set(key, text);
    const from = morphPending.get(key);
    if (!from || from === text)
      return '<span class="morph">' + esc(text) + "</span>";
    return (
      '<span class="morph" data-morph="' +
      esc(key) +
      '" data-from="' +
      esc(from) +
      '" data-to="' +
      esc(text) +
      '">' +
      esc(text) +
      "</span>"
    );
  }
  function badge(s, key) {
    const [i, c] = statusInfo[s];
    return (
      '<span class="badge ' +
      c +
      '">' +
      icon(i, 13) +
      morphHtml(key || "badge-" + s, s) +
      "</span>"
    );
  }
  const btn = (action, label, ico = "", cls = "", id = "") =>
    '<button class="' +
    cls +
    '" data-act="' +
    action +
    '" data-id="' +
    esc(id) +
    '">' +
    (ico ? icon(ico) : "") +
    esc(label) +
    "</button>";
  const message = (t) => {
    $("notice").textContent = t;
    $("notice").classList.add("show");
    clearTimeout(message.timer);
    message.timer = setTimeout(
      () => $("notice").classList.remove("show"),
      4500,
    );
  };
  function top() {
    const entries = navs.filter(
      ([name]) => user && !user.mustChange && (admin() || name !== "Staff"),
    );
    const gate = !user || user.mustChange;
    $("top").innerHTML =
      '<div class="topwrap"><a href="#Tablero" class="brand" aria-label="Interact2Hack, tablero"><img src="assets/logo.png" alt="Interact2Hack"></a>' +
      (gate
        ? ""
        : '<span class="brandline"></span><span class="stafftag">STAFF</span>') +
      "<nav>" +
      entries
        .map(([v, i]) => btn("nav", v, i, v === view ? "nav active" : "nav", v))
        .join("") +
      "</nav>" +
      (user
        ? '<button class="profile" data-act="profile" aria-label="Cuenta de ' +
          esc(user.name) +
          '"><span class="avatar">' +
          esc(admin() ? "AD" : initials(user.name)) +
          "</span><span>" +
          esc(admin() ? "Admin" : user.name.split(" ")[0]) +
          "</span>" +
          icon("down", 14) +
          "</button>"
        : "") +
      "</div>";
  }
  function row(t, showDeadline = false) {
    const s = state(t),
      done = t.steps.filter((x) => x.done).length,
      deadline = showDeadline && soon(t);
    return (
      '<button class="taskrow" data-act="detail" data-id="' +
      esc(t.id) +
      '"><span class="taskicon ' +
      statusInfo[s][1] +
      '">' +
      icon(
        s === "Vencida"
          ? "clock"
          : s === "En progreso"
            ? "activity"
            : s === "Completada"
              ? "check"
              : "task",
        21,
      ) +
      '</span><span class="rowtext"><strong>' +
      esc(t.title) +
      "</strong><small>" +
      icon("pin", 13) +
      esc(place(t.placeId)) +
      " <i>·</i> " +
      esc(time(t.due)) +
      " <i>·</i> " +
      esc(date(t.due)) +
      "</small><small>" +
      esc(t.assignees.map(person).join(", ") || "Sin asignar") +
      " <i>·</i> " +
      done +
      "/" +
      t.steps.length +
      ' pasos</small></span><span class="rowstate' +
      (deadline ? " withDeadline" : "") +
      '">' +
      (deadline ? badge("Por vencer") : "") +
      badge(s, "row-" + t.id) +
      "</span>" +
      icon("chev", 15) +
      "</button>"
    );
  }
  function matches(t, f) {
    return f === "Todas" || (f === "Por vencer" ? soon(t) : state(t) === f);
  }
  function sorted() {
    return [...active()].sort(
      (a, b) =>
        Number(!!a.completedAt) - Number(!!b.completedAt) ||
        new Date(a.due) - new Date(b.due),
    );
  }
  const empty = (t) =>
    '<div class="empty">' + icon("task", 25) + "<p>" + esc(t) + "</p></div>";
  function progress(ts) {
    let n = ts.filter((t) => t.completedAt).length,
      p = ts.length ? Math.round((100 * n) / ts.length) : 0;
    const label = ts.length && p === 100 ? "COMPLETADO" : "CUMPLIMIENTO";
    return (
      '<button class="progressCard panel" data-act="filtergo" data-id="Completada"><span class="eyeline">' +
      icon("activity") +
      " " +
      morphHtml("cumplimiento", label) +
      '</span><strong class="percent">' +
      p +
      '<small>%</small></strong><span class="segments" style="--pct:' +
      p +
      '%"></span><span class="caption">' +
      (ts.length
        ? "<b>" + n + " de " + ts.length + "</b> tareas completadas"
        : "Sin tareas para calcular") +
      "</span></button>"
    );
  }
  const sectionHead = (title, action = "", label = "") =>
    '<div class="sectionhead"><h2>' +
    esc(title) +
    "</h2>" +
    (action ? btn("nav", label, "", "textBtn", action) : "") +
    "</div>";
  const filterName = (f) =>
    ({
      Vencida: "Vencidas",
      Completada: "Completadas",
      Pendiente: "Pendientes",
      "No asignada": "Sin asignar",
    }[f] || f);
  const filterCount = (f) =>
    f === "Archivadas"
      ? db.tasks.filter((t) => t.archivedAt).length
      : active().filter((t) => matches(t, f)).length;
  function cascade(text) {
    let i = 0;
    return (
      '<span class="cascade" aria-hidden="true">' +
      [...text]
        .map((ch) =>
          ch === " "
            ? '<span class="cascadeSpace">\u00A0</span>'
            : '<span class="cascadeLetter" style="--i:' +
              i++ +
              '">' +
              esc(ch) +
              "</span>",
        )
        .join("") +
      "</span>"
    );
  }
  const filters = (all = false) =>
    '<div class="chips">' +
    (all
      ? [
          "Todas",
          "Por vencer",
          "Vencida",
          "En progreso",
          "Pendiente",
          "No asignada",
          "Completada",
          ...(admin() ? ["Archivadas"] : []),
        ]
      : ["Todas", "Por vencer", "Vencida", "Completada"]
    )
      .map((f) => {
        const name = filterName(f);
        const count = String(filterCount(f));
        return (
          '<button class="' +
          (filter === f ? "chip selected" : "chip") +
          '" data-act="filter" data-id="' +
          esc(f) +
          '" aria-label="' +
          esc(name + " " + count) +
          '">' +
          cascade(name) +
          '<span class="chipCount">' +
          esc(count) +
          "</span></button>"
        );
      })
      .join("") +
    "</div>";
  function venue(p) {
    return (
      '<button class="venue" data-act="placego" data-id="' +
      esc(p.id) +
      '"><span class="venueIcon">' +
      icon("pin") +
      "</span><span><b>" +
      esc(p.name) +
      "</b><small>" +
      active().filter((t) => t.placeId === p.id).length +
      " tareas</small></span>" +
      icon("chev", 14) +
      "</button>"
    );
  }
  function heading(title, side = "") {
    return (
      '<div class="heading"><div class="titleGroup"><span class="kicker"><b></b> OPERACIONES DE STAFF</span><h1>' +
      esc(title) +
      "</h1></div>" +
      side +
      "</div>"
    );
  }
  function dashboard() {
    const ts = active(),
      d = now(),
      day = isoDay(d),
      eventDay =
        day === "2027-02-19"
          ? "01"
          : day === "2027-02-20"
            ? "02"
            : day === "2027-02-21"
              ? "03"
              : "";
    const list = sorted().filter((t) => matches(t, filter));
    return (
      heading(
        student() ? "Mi turno" : "Panel de turno",
        admin() ? btn("new", "Nueva tarea", "plus", "primary") : "",
      ) +
      '<div class="heroGrid"><article class="hero"><div class="heroImage"></div><div class="heroInk"></div><div class="heroContents"><span class="eventTag"><span></span> INTERACT2HACK 2027</span><h2>' +
      (eventDay ? "JORNADA " + eventDay : "JORNADA DE STAFF") +
      '</h2><div class="heroMeta"><span>' +
      icon("cal", 16) +
      esc(fmt(d, { weekday: "long", day: "numeric", month: "long" })) +
      "</span><span>" +
      icon("pin", 16) +
      "Campus USFQ</span></div></div></article>" +
      progress(ts) +
      '</div><div class="lower"><section class="panel queue">' +
      sectionHead("Cola de tareas", "Tareas", "Ver todas") +
      filters() +
      list.slice(0, 4).map((t) => row(t, true)).join("") +
      (!list.length ? empty("No hay tareas en este estado.") : "") +
      '</section><section class="panel venues">' +
      sectionHead("Lugares", "Lugares", "Ver lugares") +
      db.places.slice(0, 4).map(venue).join("") +
      "</section></div>"
    );
  }
  function tasks() {
    const source=filter==="Archivadas"&&admin()?db.tasks.filter(t=>t.archivedAt):sorted();
    const list = source.filter(
      (t) =>
        (filter==="Archivadas"||matches(t, filter)) &&
        (!placeFilter || placeFilter === t.placeId) &&
        (!personFilter || t.assignees.includes(personFilter)),
    );
    return (
      heading(
        student() ? "Mis tareas" : "Tareas",
        admin() ? btn("new", "Nueva tarea", "plus", "primary") : "",
      ) +
      '<section class="panel listing">' +
      filters(true) +
      '<div class="toolbar"><label>Lugar<select id="placefilter"><option value="">Todos los lugares</option>' +
      db.places
        .map(
          (p) =>
            '<option value="' +
            esc(p.id) +
            '" ' +
            (p.id === placeFilter ? "selected" : "") +
            ">" +
            esc(p.name) +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      (!student()
        ? '<label>Responsable<select id="personfilter"><option value="">Todo el staff</option>' +
          db.users
            .filter(availableStaff)
            .map(
              (u) =>
                '<option value="' +
                esc(u.id) +
                '" ' +
                (u.id === personFilter ? "selected" : "") +
                ">" +
                esc(u.name) +
                "</option>",
            )
            .join("") +
          "</select></label>"
        : "") +
      "</div>" +
      list.map((t) => row(t)).join("") +
      (!list.length ? empty("No hay tareas con estos filtros.") : "") +
      "</section>"
    );
  }
  const fold = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const mapSpots = {
    "patio interno da vinci": { x: "27.5%", y: "14.5%", card: "left:0;top:22%" },
    "salon azul": {
      x: "39%",
      y: "18.5%",
      card: "left:50%;top:0;transform:translateX(-50%)",
    },
    casablanca: { x: "56.55%", y: "18.67%", card: "right:0;top:34%" },
    "patio calderon": { x: "21%", y: "43%", card: "left:2%;top:68%" },
  };
  function mapCard(p, spot) {
    const n = active().filter((t) => t.placeId === p.id).length;
    return (
      '<div class="mapCard" data-place="' +
      esc(p.id) +
      '" style="' +
      spot.card +
      '"><button class="mapGo" data-act="placego" data-id="' +
      esc(p.id) +
      '" data-place="' +
      esc(p.id) +
      '"><span class="venueIcon">' +
      icon("pin") +
      "</span><span><b>" +
      esc(p.name) +
      "</b><small>" +
      n +
      " " +
      (n === 1 ? "tarea" : "tareas") +
      "</small></span>" +
      icon("chev", 14) +
      "</button>" +
      (admin() ? btn("editplace", "Editar", "edit", "smallbtn", p.id) : "") +
      "</div>"
    );
  }
  function venues() {
    const known = [];
    const extra = [];
    db.places.forEach((p) => {
      const spot = mapSpots[fold(p.name)];
      if (spot) known.push([p, spot]);
      else extra.push(p);
    });
    return (
      heading(
        "Lugares",
        admin() ? btn("editplace", "Nuevo lugar", "plus", "primary") : "",
      ) +
      '<section class="mapStage"><div class="mapFrame"><img class="mapPhoto" src="assets/mapa-campus.jpg" alt="Mapa ilustrado del campus USFQ en Cumbayá">' +
      known
        .map(
          ([p, spot]) =>
            '<button class="mapHit" style="left:' +
            spot.x +
            ";top:" +
            spot.y +
            '" data-act="placego" data-id="' +
            esc(p.id) +
            '" data-place="' +
            esc(p.id) +
            '" aria-label="' +
            esc(p.name) +
            '"></button>',
        )
        .join("") +
      '</div><svg class="mapSvg" aria-hidden="true"></svg>' +
      known.map(([p, spot]) => mapCard(p, spot)).join("") +
      "</section>" +
      (extra.length
        ? '<div class="tileGrid extraPlaces">' +
          extra
            .map(
              (p) =>
                '<article class="panel">' +
                venue(p) +
                (admin()
                  ? btn("editplace", "Editar nombre", "edit", "smallbtn", p.id)
                  : "") +
                "</article>",
            )
            .join("") +
          "</div>"
        : "")
    );
  }
  function staff() {
    return (
      heading(
        "Equipo de staff",
        btn("user", "Crear usuario", "plus", "primary"),
      ) +
      '<label class="finder">Buscar en el equipo<input type="search" data-find="staff" placeholder="Nombre o correo" autocomplete="off"></label><p class="findEmpty" data-empty="staff" hidden>Nadie coincide con esa búsqueda.</p><div class="staffList">' +
      db.users
        .filter((u) => u.role === "student")
        .map(
          (u) =>
            '<article class="panel staffcard"><span class="avatar">' +
            esc(initials(u.name)) +
            '</span><div class="staffIdentity"><strong>' +
            esc(u.name) +
            "</strong><small>" +
            esc(u.email) +
            "</small>" +
            (availableStaff(u) ? "<small>Cuenta activa</small>" : "") +
            '</div><div class="staffActions">' +
            (availableStaff(u)
              ? btn(
                  "staffgo",
                  active().filter((t) => t.assignees.includes(u.id)).length +
                    " tareas asignadas",
                  "task",
                  "",
                  u.id,
                ) +
                btn("reset", "Restablecer clave", "edit", "", u.id) +
                btn("deactivate", "Dar de baja", "", "danger", u.id)
              : '<span class="error">Cuenta dada de baja</span>' +
                btn("reinstate", "Reintegrar", "", "", u.id)) +
            "</div></article>",
        )
        .join("") +
      "</div>"
    );
  }
  function calendar() {
    chosenDay ||= isoDay(now());
    month ||= chosenDay.slice(0, 7);
    const start = new Date(month + "-01T12:00:00Z"),
      offset = (start.getUTCDay() + 6) % 7,
      total = new Date(
        Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0),
      ).getUTCDate();
    const ts = active(),
      list = sorted().filter((t) => isoDay(t.due) === chosenDay);
    return (
      heading(
        "Calendario",
        admin() ? btn("new", "Nueva tarea", "plus", "primary") : "",
      ) +
      '<section class="panel calendar"><div class="sectionhead"><h2>' +
      esc(fmt(start, { month: "long", year: "numeric" })) +
      "</h2><div>" +
      btn("prev", "‹", "", "square") +
      btn("today", "Hoy", "", "smallbtn") +
      btn("next", "›", "", "square") +
      '</div></div><div class="calgrid">' +
      ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
        .map((x) => "<b>" + x + "</b>")
        .join("") +
      "<span></span>".repeat(offset) +
      Array.from({ length: total }, (_, i) => {
        const day = month + "-" + String(i + 1).padStart(2, "0"),
          n = ts.filter((t) => isoDay(t.due) === day).length;
        return (
          '<button class="day ' +
          (chosenDay === day ? "selected" : "") +
          '" data-act="day" data-id="' +
          day +
          '" aria-label="' +
          day +
          ", " +
          n +
          ' tareas">' +
          (i + 1) +
          (n ? "<small>" + n + "<em> tareas</em></small>" : "") +
          "</button>"
        );
      }).join("") +
      '</div></section><section class="panel daytasks">' +
      sectionHead("Tareas del " + date(chosenDay + "T12:00:00Z")) +
      list.map((t) => row(t)).join("") +
      (!list.length ? empty("No hay tareas para este día.") : "") +
      "</section>"
    );
  }
  function authSegments(active) {
    const items = [
      ["admin", "Administración", "users"],
      ["staff", "Staff", "grid"],
    ];
    const index = active === "staff" ? 1 : 0;
    return (
      '<div class="segmented" role="tablist" aria-label="Entrada única">' +
      '<span class="segmentedThumb"></span>' +
      items
        .map(
          ([id, label, ico], i) =>
            '<button type="button" class="segment' +
            (i === index ? " selected" : "") +
            '" role="tab" id="auth-' +
            id +
            '" aria-selected="' +
            (i === index ? "true" : "false") +
            '" aria-controls="auth-panel" tabindex="' +
            (i === index ? "0" : "-1") +
            '" data-act="authmode" data-id="' +
            id +
            '">' +
            icon(ico, 16) +
            esc(label) +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function auth(change = false) {
    const ready = api.enabled(),
      disabled = !ready ? " disabled" : "",
      mode = authMode === "staff" ? "staff" : "admin",
      title = change ? "Crea tu clave" : "Iniciar sesión";
    const intro = change
      ? "<p>Elige tu contraseña personal para empezar tu turno.</p>"
      : "";
    const form =
      '<div class="auth" id="auth-panel">' +
      (change ? "" : authSegments(mode)) +
      "<h1>" +
      title +
      '</h1><form data-form="' +
      (change ? "password" : "login") +
      '">' +
      intro +
      (change
        ? ""
        : '<label>Correo electrónico<input required type="email" name="email" autocomplete="username" placeholder="nombre@correo.com"></label>') +
      "<label>" +
      (change ? "Nueva contraseña · mínimo 10 caracteres" : "Contraseña") +
      '<input type="password" required ' +
      (change
        ? 'minlength="10" autocomplete="new-password"'
        : 'autocomplete="current-password"') +
      ' name="password"></label><button class="primary"' +
      disabled +
      ">" +
      icon("grid") +
      (change ? "Guardar y entrar" : "Entrar al tablero") +
      "</button>" +
      (!ready
        ? '<div class="configuration">' +
          icon("clock", 14) +
          " Activación pendiente de Supabase</div>"
        : "") +
      '<p role="alert" class="error"></p></form></div>';
    return (
      '<section class="authLayout"><div class="authArt"><div class="heroImage"></div><div class="heroInk"></div><div class="authContent"><span class="eventTag"><span></span> INTERACT2HACK 2027</span><div class="authTitle">PARTE<br>DE TURNO<span style="color:var(--purple)">.</span></div><div class="heroMeta"><span>' +
      icon("cal", 16) +
      "19–21 FEB 2027</span><span>" +
      icon("pin", 16) +
      "Campus USFQ</span></div></div></div>" +
      form +
      "</section>"
    );
  }
  function render() {
    top();
    $("main").innerHTML = !user
      ? auth()
      : user.mustChange
        ? auth(true)
        : (
            {
              Tablero: dashboard,
              Tareas: tasks,
              Calendario: calendar,
              Lugares: venues,
              Staff: staff,
            }[view] || dashboard
          )();
    window.CursorTrail?.setEnabled(!user);
    placeThumb(false);
    queueMotion();
  }
  let shownView = "";
  let enterTitle = false;
  let motionQueued = false;
  function queueMotion() {
    if (user && !user.mustChange && shownView !== view) enterTitle = true;
    shownView = user && !user.mustChange ? view : "";
    if (motionQueued) return;
    motionQueued = true;
    requestAnimationFrame(() => {
      motionQueued = false;
      if (enterTitle) {
        enterTitle = false;
        playKinetic();
      }
      playMorphs();
      drawMap();
    });
  }
  function playKinetic() {
    const h1 = document.querySelector(".heading h1");
    if (!h1 || motionOff()) return;
    const text = h1.textContent;
    h1.replaceChildren();
    let n = 0;
    text.split(/(\s+)/).forEach((part) => {
      if (!part.trim()) {
        h1.append(part);
        return;
      }
      const mask = document.createElement("span");
      mask.className = "kineticMask";
      const word = document.createElement("span");
      word.className = "kineticWord";
      word.style.setProperty("--i", String(n++));
      word.textContent = part;
      mask.append(word);
      h1.append(mask);
    });
    requestAnimationFrame(() => h1.classList.add("kineticOn"));
  }
  function charRow(text, kind) {
    const row = document.createElement("span");
    row.className = kind;
    row.setAttribute("aria-hidden", "true");
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.className = "morphChar";
      s.style.setProperty("--i", String(i));
      s.textContent = ch === " " ? "\u00a0" : ch;
      row.append(s);
    });
    return row;
  }
  function playMorphs() {
    document.querySelectorAll("[data-morph]").forEach((el) => {
      const to = el.dataset.to;
      morphPending.delete(el.dataset.morph);
      if (motionOff()) {
        el.textContent = to;
        return;
      }
      el.classList.add("morphing");
      el.setAttribute("aria-label", to);
      el.replaceChildren(charRow(el.dataset.from, "out"), charRow(to, "in"));
      const ms = 680 + Math.max(el.dataset.from.length, to.length) * 28 + 40;
      setTimeout(() => {
        el.classList.remove("morphing");
        el.removeAttribute("aria-label");
        el.textContent = to;
      }, ms);
    });
  }
  function leader(card, pin) {
    const left = card.left;
    const right = card.right;
    const top = card.top;
    const bottom = card.bottom;
    const midX = (left + right) / 2;
    const midY = (top + bottom) / 2;
    const dx = pin.x - midX;
    const dy = pin.y - midY;
    const side = Math.abs(dx) >= Math.abs(dy);
    const x1 = side ? (dx >= 0 ? right : left) : midX;
    const y1 = side ? midY : dy >= 0 ? bottom : top;
    const dir = dx === 0 ? 1 : dx > 0 ? 1 : -1;
    const room = Math.abs(pin.x - x1);
    const stub = side ? Math.min(64, Math.max(28, room * 0.45)) : 42;
    return { x1, y1, x2: x1 + dir * stub, y2: y1 };
  }
  function drawMap() {
    const stage = document.querySelector(".mapStage");
    if (!stage) return;
    const svg = stage.querySelector(".mapSvg");
    const box = stage.getBoundingClientRect();
    if (!box.width || !svg) return;
    if (box.width <= 860) {
      svg.innerHTML = "";
      return;
    }
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    svg.innerHTML = [...stage.querySelectorAll(".mapCard")]
      .map((card) => {
        const id = card.dataset.place;
        const pin = stage.querySelector(
          '.mapHit[data-place="' + CSS.escape(id) + '"]',
        );
        if (!pin) return "";
        const a = card.getBoundingClientRect();
        const b = pin.getBoundingClientRect();
        const pinPt = {
          x: b.left + b.width / 2 - box.left,
          y: b.top + b.height / 2 - box.top,
        };
        const cardBox = {
          left: a.left - box.left,
          right: a.right - box.left,
          top: a.top - box.top,
          bottom: a.bottom - box.top,
        };
        const arm = leader(cardBox, pinPt);
        return (
          '<g class="mapLink" data-for="' +
          esc(id) +
          '"><path d="M ' +
          arm.x1 +
          " " +
          arm.y1 +
          " H " +
          arm.x2 +
          " L " +
          pinPt.x +
          " " +
          pinPt.y +
          '"/><circle cx="' +
          arm.x1 +
          '" cy="' +
          arm.y1 +
          '" r="4"/></g>'
        );
      })
      .join("");
    if (!stage.dataset.bound) {
      stage.dataset.bound = "1";
      const mark = (id) => {
        stage.querySelectorAll(".on").forEach((n) => n.classList.remove("on"));
        if (!id) return;
        stage.querySelectorAll("[data-place]").forEach((n) => {
          if (n.dataset.place === id) n.classList.add("on");
        });
        stage.querySelectorAll(".mapLink").forEach((link) => {
          link.classList.toggle("on", link.dataset.for === id);
        });
      };
      stage.addEventListener("pointerover", (e) => {
        mark(e.target.closest("[data-place]")?.dataset.place || "");
      });
      stage.addEventListener("pointerleave", () => mark(""));
    }
    const img = stage.querySelector("img");
    if (img && !img.complete && !img.dataset.wait) {
      img.dataset.wait = "1";
      img.addEventListener("load", drawMap, { once: true });
    }
  }
  function placeThumb(animate) {
    const track = document.querySelector(".segmented");
    const thumb = document.querySelector(".segmentedThumb");
    const active = document.querySelector(".segment.selected");
    if (!track || !thumb || !active) return;
    const apply = () => {
      const edge = track.getBoundingClientRect().left + track.clientLeft;
      const box = active.getBoundingClientRect();
      thumb.style.setProperty("--x", box.left - edge + "px");
      thumb.style.setProperty("--w", box.width + "px");
    };
    if (animate) {
      apply();
      return;
    }
    const previous = thumb.style.transition;
    thumb.style.transition = "none";
    apply();
    void thumb.offsetWidth;
    thumb.style.transition = previous;
  }
  async function refresh() {
    if (user && !user.mustChange) db = await api.load();
    render();
  }
  function modal(title, content, kicker = "PARTE DE TURNO") {
    const d = $("dialog");
    const changed = d.querySelector("h2")?.textContent !== title;
    if (!d.open) lastFocus = document.activeElement;
    d.innerHTML =
      '<div class="modalhead"><div><span class="kicker">' +
      esc(kicker) +
      '</span><h2 id="dialog-title">' +
      esc(title) +
      "</h2></div>" +
      btn("close", "×", "", "square") +
      "</div>" +
      content +
      '<p class="error" role="alert"></p>';
    if (!d.open) d.showModal();
    if (changed) d.querySelector("[data-act=close]").focus();
  }
  function close() {
    if ($("dialog").open) $("dialog").close();
    selected = "";
  }
  $("dialog").addEventListener("cancel", (event) => {
    if (busy) event.preventDefault();
  });
  $("dialog").addEventListener("close", () => {
    selected = "";
    api.closeTask?.().catch(error);
    lastFocus?.focus?.();
  });
  const field = (label, name, type = "text", required = true, value = "") =>
    "<label>" +
    esc(label) +
    '<input name="' +
    name +
    '" type="' +
    type +
    '" ' +
    (required ? "required" : "") +
    ' value="' +
    esc(value) +
    '"></label>';
  const picks = (arr, name, chosen = [], multi = false, search = false) =>
    (search
      ? '<label class="finder">Buscar<input type="search" data-find="picks" placeholder="Nombre del responsable" autocomplete="off"></label><p class="findEmpty" data-empty="picks" hidden>Nadie coincide con esa búsqueda.</p>'
      : "") +
    '<div class="picks">' +
    arr
      .map(
        (o) =>
          '<label><input type="' +
          (multi ? "checkbox" : "radio") +
          '" name="' +
          name +
          '" value="' +
          esc(o.id) +
          '" ' +
          (chosen.includes(o.id) ? "checked" : "") +
          " " +
          (!multi ? "required" : "") +
          "><span>" +
          icon(name === "placeId" ? "pin" : "users", 15) +
          esc(o.name) +
          "</span></label>",
      )
      .join("") +
    "</div>";
  function newtask() {
    const d = chosenDay || isoDay(now());
    modal(
      "Nueva tarea",
      '<form data-form="task">' +
        field("Nombre de la tarea", "title") +
        '<label>Instrucciones<textarea required name="description" rows="2"></textarea></label><fieldset><legend>Lugar</legend>' +
        picks(db.places, "placeId") +
        '</fieldset><div class="twocol">' +
        field("Fecha límite", "date", "date", true, d) +
        field("Hora límite · Ecuador", "time", "time", true, "16:00") +
        "</div><fieldset><legend>Responsables · opcional</legend>" +
        picks(
          db.users.filter(availableStaff),
          "people",
          [],
          true,
          true,
        ) +
        '</fieldset><label>Checklist · un paso por línea<textarea required rows="3" name="steps" placeholder="Ordenar las credenciales"></textarea></label><label class="notebox">Observaciones · opcional<textarea name="notes" rows="2"></textarea></label><button class="primary">' +
        icon("plus") +
        "Crear tarea</button></form>",
      "ADMINISTRACIÓN",
    );
  }
  function editTask(t) {
    const steps = t.steps
      .map(
        (s) =>
          '<label>Paso<input name="step" required data-sid="' +
          esc(s.id) +
          '" value="' +
          esc(s.text) +
          '"></label>',
      )
      .join("");
    modal(
      "Editar tarea",
      '<form data-form="edit" data-id="' +
        esc(t.id) +
        '">' +
        field("Nombre de la tarea", "title", "text", true, t.title) +
        '<label>Instrucciones<textarea required name="description">' +
        esc(t.description) +
        "</textarea></label><fieldset><legend>Lugar</legend>" +
        picks(db.places, "placeId", [t.placeId]) +
        '</fieldset><div class="twocol">' +
        field("Fecha límite", "date", "date", true, isoDay(t.due)) +
        field("Hora límite · Ecuador", "time", "time", true, time(t.due)) +
        "</div><fieldset><legend>Responsables</legend>" +
        picks(
          db.users.filter(availableStaff),
          "people",
          t.assignees,
          true,
          true,
        ) +
        "</fieldset>" +
        steps +
        '<label>Pasos adicionales · uno por línea<textarea name="extra" rows="2"></textarea></label><label class="notebox">Observaciones · opcional<textarea name="notes" rows="2">' +
        esc(t.notes) +
        '</textarea></label><button class="primary">Guardar cambios</button></form>',
      "ADMINISTRACIÓN",
    );
  }
  function detail(t) {
    const flash = stepFlash;
    const focusedStep = document.activeElement?.dataset.step;
    stepFlash = "";
    const done = t.steps.filter((s) => s.done).length,
      editable = student() && !t.completedAt;
    modal(
      t.title,
      '<div class="badges">' +
        badge(execution(t), "exec-" + t.id) +
        (state(t) === "Vencida" ? badge("Vencida", "due-" + t.id) : "") +
        (soon(t) ? badge("Por vencer", "soon-" + t.id) : "") +
        (t.completedAt && new Date(t.completedAt) > new Date(t.due)
          ? badge("Tardía", "late-" + t.id)
          : "") +
        "</div><p>" +
        esc(t.description) +
        '</p><div class="facts"><span>' +
        icon("pin") +
        esc(place(t.placeId)) +
        "</span><span>" +
        icon("clock") +
        esc(date(t.due)) +
        " · " +
        time(t.due) +
        " (EC)</span><span>" +
        icon("users") +
        esc(t.assignees.map(person).join(", ") || "Sin asignar") +
        '</span></div><div class="sectionhead"><h3>Checklist</h3><b>' +
        done +
        " / " +
        t.steps.length +
        '</b></div><progress max="' +
        Math.max(1, t.steps.length) +
        '" value="' +
        done +
        '"></progress><div class="checklist">' +
        t.steps
          .map(
            (s) =>
              '<label><input type="checkbox" data-step="' +
              esc(s.id) +
              '" aria-label="' +
              esc(s.text) +
              '" ' +
              (s.done ? "checked" : "") +
              " " +
              (editable ? "" : "disabled") +
              '><span class="stepText' +
              (s.done ? " struck" : "") +
              (flash === s.id ? " play" : "") +
              '" aria-hidden="true">' +
              cascade(s.text) +
              "</span></label>",
          )
          .join("") +
        "</div>" +
        (t.notes || t.observations?.length || editable
          ? "<h3>Observaciones</h3>" +
            (t.notes ? "<p>" + esc(t.notes) + "</p>" : "") +
            (t.observations || [])
              .map(
                (o) =>
                  "<p><b>" +
                  esc(person(o.userId)) +
                  "</b> · " +
                  esc(o.text) +
                  "</p>",
              )
              .join("") +
            (editable
              ? '<form data-form="observe"><label>Nueva observación<textarea required rows="2" name="text"></textarea></label><button>Guardar observación</button></form>'
              : "")
          : "") +
        (editable
          ? '<button class="primary full" data-act="confirm" ' +
            (done !== t.steps.length ? "disabled" : "") +
            ">" +
            icon("check") +
            "Confirmar ejecución</button>"
          : "") +
        (admin()&&!t.archivedAt
          ? '<div class="actionbar">' +
            (!t.completedAt
              ? btn("edittask", "Editar tarea", "edit", "", t.id) +
                " " +
                btn("assign", "Asignar responsables", "users", "", t.id)
              : "") +
            btn("archive", "Archivar", "", "", t.id) +
            "</div>"
          : ""),
      "FICHA DE TAREA",
    );
    selected = t.id;
    const step = flash || focusedStep;
    if (step) $("dialog").querySelector('[data-step="' + CSS.escape(step) + '"]')?.focus();
  }
  function go(v) {
    close();
    view = v;
    filter = "Todas";
    placeFilter = "";
    personFilter = "";
    render();
    window.scrollTo(0, 0);
  }
  async function action(a, id, control) {
    if (a === "authmode") {
      if (user?.mustChange) return;
      authMode = id === "staff" ? "staff" : "admin";
      document.querySelectorAll(".segment").forEach((tab) => {
        const on = tab.dataset.id === authMode;
        tab.classList.toggle("selected", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      const thumb = document.querySelector(".segmentedThumb");
      if (thumb) placeThumb(true);
      document.getElementById("auth-" + authMode)?.focus();
      return;
    }
    if (a === "close") return close();
    if (a === "nav") return go(id);
    if (a === "filter") {
      filter = id;
      return render();
    }
    if (a === "filtergo" || a === "placego" || a === "staffgo") {
      go("Tareas");
      if (a === "filtergo") filter = id;
      if (a === "placego") placeFilter = id;
      if (a === "staffgo") personFilter = id;
      return render();
    }
    if (a === "day") {
      chosenDay = id;
      return render();
    }
    if (a === "today") {
      chosenDay = isoDay(now());
      month = chosenDay.slice(0, 7);
      return render();
    }
    if (a === "prev" || a === "next") {
      const d = new Date(month + "-01T12:00Z");
      d.setUTCMonth(d.getUTCMonth() + (a === "next" ? 1 : -1));
      month = d.toISOString().slice(0, 7);
      chosenDay = month + "-01";
      return render();
    }
    if (a === "profile")
      return modal(
        user.name,
        "<p>" +
          esc(user.email) +
          "</p>" +
          btn("logout", "Cerrar sesión", "exit"),
      );
    if (a === "logout") {
      try { await api.logout(); } finally { user=null;db={users:[],places:[],tasks:[]};go("Tablero"); }
      return;
    }
    if (a === "detail") {
      if (student()) {
        await api.openTask(id);
        db = await api.load();
      }
      return detail(db.tasks.find((t) => t.id === id));
    }
    if (a === "edittask" && admin())
      return editTask(db.tasks.find((t) => t.id === id));
    if (a === "reset" && admin())
      return modal(
        "Restablecer acceso",
        "<p>Se reemplazará la contraseña de " +
          esc(person(id)) +
          " y deberá elegir una nueva al ingresar.</p>" +
          btn("doReset", "Generar clave temporal", "", "primary", id),
      );
    if (a === "doReset" && admin())
      return saveWithRetry(control, () => api.resetUser(id), (r) =>
        modal(
          "Clave temporal",
          "<p>Entrega esta clave en privado a " +
            esc(person(id)) +
            ".</p><code>" +
            esc(r.password) +
            "</code>",
        ),
        { replaySafe: false },
      );
    if (a === "deactivate" && admin() &&
        db.users.some((u) => u.id === id && availableStaff(u)))
      return modal(
        "Dar de baja a " + person(id),
        "<p>Perderá el acceso al turno. Las tareas abiertas con otro responsable conservarán su asignación y avance.</p>" +
          '<div class="actionbar">' +
          btn("close", "Cancelar") +
          btn("doDeactivate", "Confirmar baja", "", "danger", id) +
          "</div>",
        "ADMINISTRACIÓN",
      );
    if (a === "doDeactivate" && admin() &&
        db.users.some((u) => u.id === id && availableStaff(u))) {
      const name = person(id);
      const affected = new Set();
      return saveWithRetry(
        control,
        async () => {
          // Conserva los candidatos incluso si se pierde la respuesta del primer intento.
          const before = await api.load();
          before.tasks
            .filter((t) => !t.archivedAt && !t.completedAt && t.assignees.includes(id))
            .forEach((t) => affected.add(t.id));
          return api.deactivateUser(id);
        },
        async () => {
          await refresh();
          const unassigned = active().filter(
            (t) => affected.has(t.id) && !t.completedAt && !t.assignees.length,
          );
          modal(
            "Baja registrada",
            "<p>" + esc(name) + " ya no tiene acceso al turno.</p>" +
              (unassigned.length
                ? "<h3>Tareas que quedaron sin asignar</h3><ul>" +
                  unassigned.map((t) => "<li>" + esc(t.title) + "</li>").join("") +
                  "</ul>" +
                  btn("filtergo", "Ver tareas sin asignar", "", "primary", "No asignada")
                : "<p>Ninguna tarea quedó sin asignar.</p>") +
              btn("close", "Cerrar"),
            "ADMINISTRACIÓN",
          );
          lastFocus = $("main").querySelector("[data-act=user]");
        },
      );
    }
    if ((a === "reinstate" || a === "doReinstate") && admin() &&
        db.users.some((u) => u.id === id && u.role === "student" && u.active === false)) {
      const name = person(id);
      if (a === "reinstate")
        return modal(
          "Reintegrar a " + name,
          "<p>Podrá iniciar sesión de nuevo. El historial se conserva y las tareas retiradas no se reasignan automáticamente.</p>" +
            '<div class="actionbar">' +
            btn("close", "Cancelar") +
            btn("doReinstate", "Confirmar reintegración", "", "primary", id) +
            "</div>",
          "ADMINISTRACIÓN",
        );
      return saveWithRetry(
        control,
        () => api.reinstateUser(id),
        async () => {
          await refresh();
          lastFocus = [...$("main").querySelectorAll("[data-act=staffgo]")]
            .find((button) => button.dataset.id === id) ||
            $("main").querySelector("[data-act=user]");
          close();
          message(name + " se reintegró al equipo. Su cuenta está activa.");
        },
        { pendingLabel: "Reintegrando…" },
      );
    }
    if (a === "new" && admin()) return newtask();
    if (a === "confirm") {
      const taskId = selected;
      return saveWithRetry(control, () => api.completeTask(taskId), async () => {
        await refresh();
        close();
        message("Ejecución confirmada. El tablero ya está actualizado.");
      });
    }
    if (a === "editplace" && admin())
      return modal(
        id ? "Editar lugar" : "Nuevo lugar",
        '<form data-form="place" data-id="' +
          esc(id) +
          '">' +
          field(
            "Nombre del lugar",
            "name",
            "text",
            true,
            db.places.find((p) => p.id === id)?.name,
          ) +
          '<button class="primary">Guardar lugar</button></form>',
      );
    if (a === "user" && admin())
      return modal(
        "Crear usuario",
        '<form data-form="user">' +
          field("Nombre completo", "name") +
          field("Correo del estudiante", "email", "email") +
          '<p>Recibirá una clave temporal que deberá cambiar al ingresar.</p><button class="primary">Generar acceso</button></form>',
      );
    if (a === "assign" && admin()) {
      const t = db.tasks.find((t) => t.id === id);
      return modal(
        "Asignar responsables",
        '<form data-form="assign" data-id="' +
          esc(id) +
          '">' +
          picks(
            db.users.filter(availableStaff),
            "people",
            t.assignees,
            true,
            true,
          ) +
          '<button class="primary">Guardar asignación</button></form>',
      );
    }
    if (a === "archive" && admin())
      return modal(
        "Archivar tarea",
        "<p>Se retirará del tablero y se conservará su historial.</p>" +
          btn("doArchive", "Confirmar archivo", "", "primary", id),
      );
    if (a === "doArchive" && admin())
      return saveWithRetry(control, () => api.archiveTask(id), async () => {
        await refresh();
        close();
        message("Tarea archivada.");
      });
  }
  const saveIssues = new WeakMap();
  function saveWithRetry(control, write, after = refresh, { replaySafe = true, pendingLabel } = {}) {
    saveIssues.get(control)?.remove();
    const originalLabel = pendingLabel && control.textContent;
    let saved = false;
    let result;
    let issue;
    async function attempt() {
      if (!control.disabled) control.focus();
      issue?.remove();
      control.disabled = true;
      if (pendingLabel) {
        control.setAttribute("aria-busy", "true");
        control.textContent = pendingLabel;
      }
      const offline = !saved && navigator.onLine === false;
      let uncertain = false;
      try {
        if (offline) throw Error("Sin conexión. Vuelve a conectarte para guardar.");
        if (!saved) {
          result = await write();
          saved = true;
        }
        await after(result);
      } catch (e) {
        if (!control.isConnected) return error(e);
        issue = document.createElement("div");
        issue.className = "saveIssue";
        saveIssues.set(control, issue);
        uncertain = !saved && !offline && !replaySafe &&
          (e instanceof TypeError || e.status === 408 || e.status >= 500);
        const feedback = document.createElement("p");
        feedback.className = "error";
        feedback.setAttribute("role", "alert");
        feedback.textContent = saved
          ? "El cambio se guardó. No se pudo actualizar la vista."
          : uncertain
            ? "No pudimos confirmar el guardado. Comprueba el resultado antes de volver a realizar el cambio."
            : e instanceof TypeError
              ? "Se perdió la conexión al guardar. Revisa tu conexión."
              : e.message || "No se pudo guardar el cambio.";
        issue.append(feedback);
        if (saved && ["doDeactivate", "doReinstate"].includes(control.dataset.act)) {
          control.closest(".actionbar").querySelector("[data-act=close]").textContent = "Cerrar";
        }
        if (!uncertain && (saved || !e.status || e.status >= 500 || e.status === 408 || e.status === 429)) {
          const retry = document.createElement("button");
          retry.type = "button";
          retry.textContent = "Reintentar";
          retry.addEventListener("click", () => guarded(attempt));
          issue.append(retry);
        }
        const anchor = control.closest("label") || control;
        anchor.after(issue);
        issue.querySelector("button")?.focus();
      } finally {
        if (pendingLabel) {
          control.removeAttribute("aria-busy");
          control.textContent = originalLabel;
        }
        // Una escritura confirmada solo puede reintentar la actualización.
        control.disabled = (saved || uncertain) && Boolean(issue?.isConnected);
      }
    }
    return attempt();
  }
  function error(e) {
    const text = e.message || "No se pudo guardar. Revisa tu conexión.";
    const el = $("dialog").open
      ? $("dialog").querySelector(".error")
      : $("main").querySelector(".error");
    if (el) el.textContent = text;
    else message(text);
  }
  async function guarded(fn) {
    if (busy) return;
    busy = true;
    interaction++;
    try {
      await fn();
    } catch (e) {
      error(e);
    } finally {
      busy = false;
    }
  }
  window.addEventListener("resize", () => {
    placeThumb(false);
    drawMap();
  });
  document.fonts?.ready.then(() => placeThumb(false));
  if (window.ResizeObserver) {
    const sizes = new ResizeObserver(() => placeThumb(false));
    const watchThumb = () => {
      const track = document.querySelector(".segmented");
      if (!track || track.dataset.watched) return;
      track.dataset.watched = "1";
      sizes.observe(track);
      track.querySelectorAll(".segment").forEach((tab) => sizes.observe(tab));
    };
    const paint = render;
    render = function () {
      paint();
      watchThumb();
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset?.find) {
      e.preventDefault();
      return;
    }
    if (!e.target.closest(".segment")) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End")
      return;
    e.preventDefault();
    const id = e.key === "ArrowLeft" || e.key === "Home" ? "admin" : "staff";
    guarded(() => action("authmode", id));
  });
  document.addEventListener("input", (e) => {
    const input = e.target;
    const form = input.closest("form");
    const submit = form?.querySelector("button");
    if (submit && !submit.disabled) saveIssues.get(submit)?.remove();
    if (input.dataset.find === "staff") {
      const q = input.value.trim().toLowerCase();
      let n = 0;
      document.querySelectorAll(".staffcard").forEach((card) => {
        const show = !q || card.textContent.toLowerCase().includes(q);
        card.hidden = !show;
        if (show) n++;
      });
      const empty = document.querySelector('[data-empty="staff"]');
      if (empty) empty.hidden = !q || n > 0;
    }
    if (input.dataset.find === "picks") {
      const scope = input.closest("fieldset") || input.closest("form");
      const q = input.value.trim().toLowerCase();
      let n = 0;
      scope.querySelectorAll(".picks label").forEach((lab) => {
        const on = lab.querySelector("input")?.checked;
        const show = !q || on || lab.textContent.toLowerCase().includes(q);
        lab.hidden = !show;
        if (show) n++;
      });
      const empty = scope.querySelector("[data-empty]");
      if (empty) empty.hidden = !q || n > 0;
    }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b) {
      e.preventDefault();
      guarded(() => action(b.dataset.act, b.dataset.id || "", b));
    } else if (!busy && e.target.closest(".brand")) {
      e.preventDefault();
      go("Tablero");
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "placefilter") {
      placeFilter = e.target.value;
      render();
    }
    if (e.target.id === "personfilter") {
      personFilter = e.target.value;
      render();
    }
    if (e.target.dataset.step) {
      const el = e.target,
        value = el.checked;
      el.checked = !value;
      const taskId = selected;
      guarded(() =>
        saveWithRetry(el, () => api.toggleStep(taskId, el.dataset.step, value), async () => {
          await refresh();
          stepFlash = el.dataset.step;
          const task = db.tasks.find((t) => t.id === taskId);
          if (task && selected === taskId) detail(task);
        }),
      );
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target,
      control = e.submitter || f.querySelector("button"),
      d = new FormData(f),
      v = (k) => String(d.get(k) || "").trim(),
      id = f.dataset.id;
    if (!control || control.disabled) return;
    guarded(async () => {
      switch (f.dataset.form) {
        case "login":
          user = await api.login(v("email"), String(d.get("password")));
          return refresh();
        case "password":
          return saveWithRetry(
            control,
            () => api.changePassword(String(d.get("password"))),
            async (email) => {
              if (user.mustChange) user = await api.login(email, String(d.get("password")));
              await refresh();
            },
            { replaySafe: false },
          );
        case "task":
        case "edit": {
          const editing = f.dataset.form === "edit";
          const extraSteps = v(editing ? "extra" : "steps").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
          const steps = editing
            ? [...f.querySelectorAll("input[name=step]")]
                .map((el) => ({ id: el.dataset.sid, text: el.value.trim() }))
                .concat(extraSteps.map((text) => ({ text })))
            : extraSteps;
          if (!steps.length || !v("title") || !v("description"))
            throw Error("Escribe un título, instrucciones y al menos un paso.");
          const task = {
            title: v("title"),
            description: v("description"),
            placeId: v("placeId"),
            due: new Date(v("date") + "T" + v("time") + ":00-05:00").toISOString(),
            assignees: d.getAll("people"),
            steps,
            notes: v("notes"),
          };
          return saveWithRetry(control, () => editing ? api.editTask(id, task) : api.createTask(task), async () => {
            await refresh();
            if (editing) close();
            else go("Tareas");
            message(editing ? "Cambios guardados." : "Tarea creada.");
          }, { replaySafe: editing });
        }
        case "place":
          if (!v("name")) throw Error("Escribe el nombre del lugar.");
          return saveWithRetry(control, () => api.savePlace({ id: id || undefined, name: v("name") }), async () => {
            await refresh();
            close();
          }, { replaySafe: Boolean(id) });
        case "user": {
          if (!v("name")) throw Error("Escribe el nombre del estudiante.");
          return saveWithRetry(control, () => api.createUser({
            name: v("name"),
            email: v("email").toLowerCase(),
          }), async (r) => {
            await refresh();
            modal(
              "Acceso generado",
              "<p>Entrega esta clave temporal en privado a " +
                esc(v("email")) +
                ".</p><code>" +
                esc(r.password) +
                "</code>",
            );
          }, { replaySafe: false });
        }
        case "assign":
          return saveWithRetry(control, () => api.assignTask(id, d.getAll("people")), async () => {
            await refresh();
            close();
          });
        case "observe": {
          const key = selected;
          if (!v("text")) throw Error("Escribe una observación.");
          return saveWithRetry(control, () => api.observeTask(key, v("text")), async () => {
            await refresh();
            const task = db.tasks.find((t) => t.id === key);
            if (task && selected === key) detail(task);
          }, { replaySafe: false });
        }
      }
    });
  });
  async function boot() {
    try {
      user = await api.session();
      await refresh();
    } catch (e) {
      if (e.status === 500 || e.status === 503) {
        window.location.replace(new URL(`${e.status}.html`, document.baseURI));
        return;
      }
      user = null;
      render();
      error(e);
    }
  }
  boot();
  let reading = false;
  setInterval(async () => {
    if (!user || user.mustChange || busy || reading || document.hidden || document.querySelector("#dialog[open] .saveIssue, #main .saveIssue")) return;
    const d = $("dialog"),
      focused = document.activeElement;
    if (
      d.open &&
      (!selected ||
        !d.querySelector(".checklist") ||
        d.querySelector("textarea")?.value)
    )
      return;
    if (focused?.matches("input,select,textarea")) return;
    const account = user.id,
      taskId = selected,
      version = interaction;
    reading = true;
    try {
      const next = await api.load();
      if (busy || version !== interaction || user?.id !== account || selected !== taskId) return;
      const prior = db.tasks.find((t) => t.id === taskId);
      db = next;
      if (d.open && taskId) {
        const t = db.tasks.find((t) => t.id === taskId);
        if (!t) {
          close();
          render();
          message("Esta tarea ya no está disponible.");
        } else if (JSON.stringify(prior) !== JSON.stringify(t)) {
          detail(t);
        }
      } else if (!d.open) render();
    } catch {
      message("No se pudo actualizar. Se conserva el último avance recibido.");
    } finally {
      reading = false;
    }
  }, 10000);
})();
