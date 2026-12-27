const $ = (id) => document.getElementById(id);

document.body.dataset.input = "pointer";
document.addEventListener("pointerdown", () => { document.body.dataset.input = "pointer"; }, true);
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab" || e.key.startsWith("Arrow")) document.body.dataset.input = "keyboard";
}, true);

const RELEASE_API = "https://api.github.com/repos/AshikReza/gotunnel/releases/latest";
const REPO_API = "https://api.github.com/repos/AshikReza/gotunnel";
const PS_INSTALL = "irm https://raw.githubusercontent.com/AshikReza/gotunnel/main/install.ps1 | iex";

const iconCheck = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const iconSliders = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" y1="21" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="15" x2="23" y2="15"/></svg>`;

// 1. Light / Dark Theme Toggle
const sunIcon = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`;
const moonIcon = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`;

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("gotunnel-theme", t); } catch {}
  const icon = $("themeIcon");
  if (icon) icon.innerHTML = t === "light" ? moonIcon : sunIcon;
}
let initTheme = "dark";
try { initTheme = localStorage.getItem("gotunnel-theme") || "dark"; } catch {}
applyTheme(initTheme);
$("themeToggle")?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(cur === "dark" ? "light" : "dark");
});

// 2. Live GitHub Release & Star Count
function loadGitHubMeta() {
  const sizeEl = $("releaseSize");
  const verFootEl = $("verTagFoot");
  const countEl = $("starCount");

  fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      const asset = (data.assets || []).find((a) => a.name === "GoTunnel.exe");
      if (sizeEl && asset) sizeEl.textContent = (asset.size / (1024 * 1024)).toFixed(1) + " MB single .exe";
      if (data.tag_name && verFootEl) verFootEl.textContent = data.tag_name;
    })
    .catch(() => {});

  fetch(REPO_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (countEl && data && typeof data.stargazers_count === "number") {
        const n = data.stargazers_count;
        countEl.textContent = n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
        countEl.hidden = false;
      }
    })
    .catch(() => {});
}
loadGitHubMeta();
$("starBtn")?.addEventListener("click", () => $("starBtn")?.classList.add("is-starred"));

// 3. Full 5-View Interactive GoTunnel v1.2.0 Desktop App Simulator
const winApps = [
  { port: 3000, kind: "Frontend", proc: "node.exe", nick: "Client portfolio", url: "https://silver-meadow-river.trycloudflare.com", custom: "portfolio", stage: 4, expiryMin: 15, expiresAt: Date.now() + 14 * 60 * 1000 + 52000, pin: true, cors: false, timers: [] },
  { port: 5173, kind: "Frontend", proc: "vite.exe", nick: "", url: "https://calm-harbor-north.trycloudflare.com", custom: "demo", stage: 0, expiryMin: 0, expiresAt: 0, pin: false, cors: false, timers: [] },
  { port: 8080, kind: "Backend", proc: "api-server.exe", nick: "Payments API", url: "https://fast-cedar-ridge.trycloudflare.com", custom: "api", stage: 0, expiryMin: 0, expiresAt: 0, pin: false, cors: true, timers: [] },
  { port: 37707, kind: "Frontend", proc: "bun.exe", nick: "", url: "https://amber-brook-field.trycloudflare.com", custom: "app", stage: 0, expiryMin: 0, expiresAt: 0, pin: false, cors: false, timers: [] },
  { port: 5432, kind: "Other", proc: "postgres.exe", nick: "", url: "https://quiet-pine-lake.trycloudflare.com", custom: "db", stage: 0, expiryMin: 0, expiresAt: 0, pin: false, cors: false, timers: [] },
];

const winReqs = [
  { id: 1, port: 8080, method: "POST", path: "/api/webhook", status: 500, ms: 42, ip: "198.51.100.19", req: '{\n  "event": "payment.succeeded",\n  "amount": 2500\n}', resp: '{\n  "error": "null reference in handler"\n}' },
  { id: 2, port: 3000, method: "GET", path: "/projects", status: 200, ms: 19, ip: "203.0.113.42", req: "", resp: "<!doctype html><html>...</html>" },
  { id: 3, port: 8080, method: "OPTIONS", path: "/api/orders", status: 204, ms: 3, ip: "203.0.113.42", req: "", resp: "Access-Control-Allow-Origin: *" },
];
let winSelectedReq = 1;
let winReqNextID = 4;

const winVisitors = [
  { ip: "203.0.113.42", device: "Chrome on iPhone", path: "/projects", hits: 14, blocked: false },
  { ip: "198.51.100.19", device: "Stripe webhook", path: "/api/webhook", hits: 5, blocked: false },
  { ip: "192.0.2.88", device: "Bot", path: "/.env", hits: 41, blocked: false },
];

let focusedPort = null;
let winFilter = "apps";
let winOwn = false;
let winAwake = false;
let winServerHost = "tunnel.yourdomain.com";
const winCustomNames = {};
let winProfTarget = null;
let winProfExp = 0;

function fmtWinCountdown(ms) {
  const sec = Math.max(0, Math.floor((ms - Date.now()) / 1000));
  if (sec >= 3600) return `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

function switchWinView(view) {
  document.querySelectorAll("[data-win-view]").forEach((b) => {
    const active = b.dataset.winView === view;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".win-view").forEach((panel) => {
    panel.hidden = panel.id !== `win-view-${view}`;
  });
  if (view === "inspector") renderWinInspector();
  if (view === "visitors") renderWinVisitors();
}

function makeWinRow(app) {
  const isBusy = app.stage >= 1 && app.stage <= 3;
  const isLive = app.stage === 4;
  const row = document.createElement("div");
  row.className = `w-row${isLive ? " is-live" : ""}${focusedPort === app.port ? " is-focused" : ""}`;

  const top = document.createElement("div");
  top.className = "w-row-top";

  const port = document.createElement("span");
  port.className = "w-port";
  port.textContent = `:${app.port}`;
  top.append(port);

  if (app.nick) {
    const nk = document.createElement("span");
    nk.className = "w-nick";
    nk.textContent = app.nick;
    top.append(nk);
  }

  const kind = document.createElement("span");
  kind.className = `w-kind${app.kind === "Frontend" ? " fe" : app.kind === "Backend" ? " be" : ""}`;
  kind.textContent = app.kind;
  top.append(kind);

  if (!app.nick) {
    const proc = document.createElement("span");
    proc.className = "w-proc";
    proc.textContent = app.proc;
    top.append(proc);
  } else {
    const sp = document.createElement("span");
    sp.className = "w-spacer";
    top.append(sp);
  }

  if (app.pin) {
    const m = document.createElement("span");
    m.className = "w-meta";
    m.textContent = "PIN";
    top.append(m);
  }
  if (app.cors) {
    const m = document.createElement("span");
    m.className = "w-meta";
    m.textContent = "CORS";
    top.append(m);
  }
  if (isLive && app.expiresAt > 0) {
    const tm = document.createElement("span");
    tm.className = "w-meta is-timer";
    tm.textContent = `${fmtWinCountdown(app.expiresAt)}`;
    top.append(tm);
  }

  if (isBusy) {
    const st = document.createElement("span");
    st.className = "w-state busy";
    st.textContent = app.stage === 1 ? "Connect" : app.stage === 2 ? "DNS" : "Local";
    top.append(st);
  } else if (winOwn && !isLive) {
    const nameIn = document.createElement("input");
    nameIn.className = "w-name-input";
    nameIn.type = "text";
    nameIn.placeholder = "subdomain";
    nameIn.setAttribute("aria-label", `Subdomain for port ${app.port}`);
    nameIn.value = winCustomNames[app.port] || "";
    nameIn.oninput = (e) => { winCustomNames[app.port] = e.target.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, ""); };
    top.append(nameIn);
  }

  if (isLive && app.expiresAt > 0) {
    const ext = document.createElement("button");
    ext.type = "button";
    ext.className = "w-copy";
    ext.textContent = "+15m";
    ext.title = "Extend expiry by 15 minutes";
    ext.onclick = () => {
      app.expiresAt += 15 * 60 * 1000;
      renderWindow();
    };
    top.append(ext);
  }

  const profBtn = document.createElement("button");
  profBtn.type = "button";
  profBtn.className = "w-ico-btn";
  profBtn.title = "Configure profile";
  profBtn.setAttribute("aria-label", `Configure port ${app.port} profile`);
  profBtn.innerHTML = iconSliders;
  profBtn.onclick = () => openWinProfile(app);
  top.append(profBtn);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `w-btn${isLive || isBusy ? " is-stop" : ""}`;
  btn.textContent = isLive || isBusy ? "Stop" : "Go live";
  btn.onclick = () => toggleWinApp(app);
  top.append(btn);
  row.append(top);

  if (isBusy) {
    const prog = document.createElement("div");
    prog.className = "w-progress";
    const bar = document.createElement("div");
    bar.className = "w-progress-bar";
    bar.style.setProperty("--p-from", String(app.stage === 1 ? 0 : app.stage === 2 ? 0.34 : 0.68));
    bar.style.setProperty("--p-to", String(app.stage === 1 ? 0.34 : app.stage === 2 ? 0.68 : 0.92));
    prog.append(bar);
    row.append(prog);

    const steps = document.createElement("div");
    steps.className = "w-steps";
    const mk = (n, lbl) => {
      const sp = document.createElement("span");
      sp.className = `w-step${app.stage > n ? " done" : app.stage === n ? " active" : ""}`;
      sp.textContent = lbl;
      return sp;
    };
    steps.append(mk(1, "01 Connect"), document.createTextNode("·"), mk(2, "02 Global DNS"), document.createTextNode("·"), mk(3, "03 Local DNS"));
    row.append(steps);
  } else if (isLive) {
    const activeUrl = winOwn ? `https://${winCustomNames[app.port] || app.custom}.${winServerHost}` : app.url;
    const bar = document.createElement("div");
    bar.className = "w-url-bar";

    const urlEl = document.createElement("span");
    urlEl.className = "w-url";
    urlEl.textContent = activeUrl;
    urlEl.title = "Simulated tunnel URL — download GoTunnel for live links";

    const cp = document.createElement("button");
    cp.type = "button";
    cp.className = "w-copy";
    cp.textContent = "Copy";
    cp.onclick = async () => {
      try { await navigator.clipboard?.writeText(activeUrl); } catch {}
      cp.classList.add("is-copied");
      cp.textContent = "Copied";
      setTimeout(() => { cp.classList.remove("is-copied"); cp.textContent = "Copy"; }, 1400);
    };

    const qr = document.createElement("button");
    qr.type = "button";
    qr.className = "w-copy";
    qr.textContent = "QR";
    qr.onclick = () => {
      $("winQrTitle").textContent = `Scan :${app.port} on phone`;
      $("winQrUrl").textContent = activeUrl;
      $("winQrOverlay").hidden = false;
    };

    const tr = document.createElement("button");
    tr.type = "button";
    tr.className = "w-copy";
    tr.textContent = "Traffic";
    tr.onclick = () => switchWinView("inspector");

    bar.append(urlEl, cp, qr, tr);
    row.append(bar);
  }

  return row;
}

function renderWindow() {
  const liveWrap = $("winLiveWrap");
  const liveHost = $("winLiveRows");
  const liveHeadCnt = $("winLiveHeadCnt");
  const host = $("winRows");
  const listTitle = $("winListTitle");
  const listHeadCnt = $("winListHeadCnt");
  const dot = $("stageDot");
  const label = $("stageLabel");
  const count = $("winLiveCount");
  if (!host || !liveHost) return;

  const q = ($("winSearch")?.value || "").trim().toLowerCase();
  const matches = (a) => !q || String(a.port).includes(q) || a.proc.toLowerCase().includes(q) || a.kind.toLowerCase().includes(q) || (a.nick || "").toLowerCase().includes(q);

  const liveAll = winApps.filter((a) => a.stage > 0);
  const liveCount = winApps.filter((a) => a.stage === 4).length;
  const busyCount = winApps.filter((a) => a.stage >= 1 && a.stage <= 3).length;
  if (count) count.textContent = String(liveAll.length);
  if ($("winReqCount")) $("winReqCount").textContent = String(winReqs.length);
  const blk = winVisitors.filter((v) => v.blocked).length;
  if ($("winVisCount")) {
    $("winVisCount").textContent = String(winVisitors.length);
    $("winVisCount").className = `win-count${blk > 0 ? " is-warn" : " is-muted"}`;
  }
  if (dot) dot.className = `s-dot${busyCount ? " busy" : liveCount ? " live" : ""}`;
  if (label) label.textContent = busyCount ? "Starting tunnel" : liveCount ? `${liveCount} ${liveCount === 1 ? "tunnel" : "tunnels"} live` : `${winApps.length} ports ready`;

  if ($("wCntApps")) $("wCntApps").textContent = String(winApps.filter((a) => a.kind !== "Other").length);
  if ($("wCntFe")) $("wCntFe").textContent = String(winApps.filter((a) => a.kind === "Frontend").length);
  if ($("wCntBe")) $("wCntBe").textContent = String(winApps.filter((a) => a.kind === "Backend").length);
  if ($("wCntOther")) $("wCntOther").textContent = String(winApps.filter((a) => a.kind === "Other").length);

  const liveFiltered = liveAll.filter(matches);
  if (liveWrap) liveWrap.hidden = liveFiltered.length === 0;
  if (liveHeadCnt) liveHeadCnt.textContent = `${liveFiltered.length} active`;
  liveHost.replaceChildren(...liveFiltered.map(makeWinRow));

  const rest = winApps.filter((a) => {
    if (a.stage > 0 || !matches(a)) return false;
    return winFilter === "apps" ? a.kind !== "Other" : a.kind === winFilter;
  });

  const titles = { apps: "Detected local apps", Frontend: "Frontend apps", Backend: "Backend and APIs", Other: "Other listening ports" };
  if (listTitle) listTitle.textContent = titles[winFilter];
  if (listHeadCnt) listHeadCnt.textContent = `${rest.length} shown`;

  if (rest.length === 0) {
    const empty = document.createElement("div");
    empty.className = "w-empty";
    empty.textContent = q ? `No ports match "${q}".` : "All apps in this view are live.";
    host.replaceChildren(empty);
  } else {
    host.replaceChildren(...rest.map(makeWinRow));
  }
}

function renderWinInspector() {
  const list = $("winReqList");
  const det = $("winReqDet");
  if (!list || !det) return;
  list.replaceChildren(...winReqs.map((req) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wi-row";
    b.setAttribute("aria-selected", req.id === winSelectedReq ? "true" : "false");

    const m = document.createElement("span");
    m.className = `wi-m ${req.method}`;
    m.textContent = req.method === "OPTIONS" ? "OPT" : req.method;

    const p = document.createElement("span");
    p.className = "wi-path";
    p.textContent = req.path;

    const s = document.createElement("span");
    s.className = `wi-st ${req.status >= 400 ? "s5" : "s2"}`;
    s.textContent = String(req.status);

    b.append(m, p, s);
    b.onclick = () => { winSelectedReq = req.id; renderWinInspector(); };
    return b;
  }));

  const cur = winReqs.find((r) => r.id === winSelectedReq) || winReqs[0];
  if (!cur) return;
  const meta = document.createElement("div");
  meta.className = "wi-head-meta";
  meta.textContent = `:${cur.port} · ${cur.ms} ms · ${cur.ip}`;

  const pre = document.createElement("pre");
  pre.className = "wi-pre";
  pre.textContent = cur.resp || "(empty body)";

  const act = document.createElement("div");
  act.style.display = "flex";
  act.style.gap = "6px";
  const cpCurl = document.createElement("button");
  cpCurl.type = "button";
  cpCurl.className = "w-copy";
  cpCurl.textContent = "Copy cURL";
  cpCurl.onclick = async () => {
    const snippet = `curl -i -X ${cur.method} http://localhost:${cur.port}${cur.path}`;
    try { await navigator.clipboard?.writeText(snippet); } catch {}
    cpCurl.classList.add("is-copied");
    cpCurl.textContent = "Copied";
    setTimeout(() => { cpCurl.classList.remove("is-copied"); cpCurl.textContent = "Copy cURL"; }, 1400);
  };
  act.append(cpCurl);

  det.replaceChildren(meta, pre, act);
}

$("winReplayBtn")?.addEventListener("click", () => {
  const cur = winReqs.find((r) => r.id === winSelectedReq) || winReqs[0];
  if (!cur) return;
  const replayed = {
    id: winReqNextID++,
    port: cur.port,
    method: cur.method,
    path: cur.path,
    status: 200,
    ms: 14,
    ip: "replay",
    req: cur.req,
    resp: '{\n  "ok": true,\n  "replayed": true\n}',
  };
  winReqs.unshift(replayed);
  if (winReqs.length > 8) winReqs.pop();
  winSelectedReq = replayed.id;
  renderWinInspector();
  renderWindow();
});

function renderWinVisitors() {
  const host = $("winVisList");
  const stat = $("winVisStat");
  if (!host) return;
  const blk = winVisitors.filter((v) => v.blocked).length;
  if (stat) stat.textContent = `${blk} blocked`;
  host.replaceChildren(...winVisitors.map((v) => {
    const r = document.createElement("div");
    r.className = "wv-row";
    const info = document.createElement("div");
    info.className = "wv-info";
    const ip = document.createElement("span");
    ip.className = "wv-ip";
    ip.textContent = v.ip;
    const sub = document.createElement("span");
    sub.className = "wv-sub";
    sub.textContent = `${v.device} · ${v.hits} hits`;
    info.append(ip, sub);

    const right = document.createElement("div");
    right.className = "wv-right";
    const b = document.createElement("button");
    b.type = "button";
    b.className = v.blocked ? "w-btn is-subtle" : "w-btn is-stop";
    b.textContent = v.blocked ? "Unblock" : "Block";
    b.onclick = () => {
      v.blocked = !v.blocked;
      renderWinVisitors();
      renderWindow();
    };
    right.append(b);
    r.append(info, right);
    return r;
  }));
}

function openWinProfile(app) {
  winProfTarget = app;
  winProfExp = app.expiryMin || 0;
  $("winProfTitle").textContent = `Profile :${app.port}`;
  $("winProfNick").value = app.nick || "";
  $("winProfPin").checked = !!app.pin;
  $("winProfCors").checked = !!app.cors;
  document.querySelectorAll("[data-wexp]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.wexp) === winProfExp ? "true" : "false"));
  $("winProfOverlay").hidden = false;
}
document.querySelectorAll("[data-wexp]").forEach((b) => {
  b.addEventListener("click", () => {
    winProfExp = Number(b.dataset.wexp);
    document.querySelectorAll("[data-wexp]").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
  });
});
$("winProfClose")?.addEventListener("click", () => { $("winProfOverlay").hidden = true; });
$("winProfSave")?.addEventListener("click", () => {
  if (!winProfTarget) return;
  winProfTarget.nick = $("winProfNick").value.trim();
  winProfTarget.pin = $("winProfPin").checked;
  winProfTarget.cors = $("winProfCors").checked;
  winProfTarget.expiryMin = winProfExp;
  if (winProfTarget.stage === 4) {
    winProfTarget.expiresAt = winProfExp > 0 ? Date.now() + winProfExp * 60 * 1000 : 0;
  }
  $("winProfOverlay").hidden = true;
  renderWindow();
});
$("winQrClose")?.addEventListener("click", () => { $("winQrOverlay").hidden = true; });

function toggleWinApp(app) {
  app.timers.forEach(clearTimeout);
  app.timers = [];
  if (app.stage > 0) {
    app.stage = 0;
    app.expiresAt = 0;
    renderWindow();
    return;
  }
  app.stage = 1;
  renderWindow();
  app.timers = [
    setTimeout(() => { app.stage = 2; renderWindow(); }, 420),
    setTimeout(() => { app.stage = 3; renderWindow(); }, 860),
    setTimeout(() => {
      app.stage = 4;
      app.expiresAt = app.expiryMin > 0 ? Date.now() + app.expiryMin * 60 * 1000 : 0;
      renderWindow();
    }, 1280),
  ];
}

// Keep live expiry countdown ticking every second inside the simulator
setInterval(() => {
  if (document.hidden) return;
  if (winApps.some((a) => a.stage === 4 && a.expiresAt > 0)) renderWindow();
}, 1000);

document.querySelectorAll("[data-win-view]").forEach((btn) => btn.addEventListener("click", () => switchWinView(btn.dataset.winView)));
document.querySelectorAll("[data-wfilter]").forEach((pill) => {
  pill.addEventListener("click", () => {
    winFilter = pill.dataset.wfilter;
    document.querySelectorAll("[data-wfilter]").forEach((p) => p.setAttribute("aria-pressed", p === pill ? "true" : "false"));
    renderWindow();
  });
});
$("winSearch")?.addEventListener("input", renderWindow);

$("winAwakeBtn")?.addEventListener("click", () => {
  winAwake = !winAwake;
  $("winAwakeBtn").setAttribute("aria-pressed", winAwake ? "true" : "false");
  $("winAwakeBtn").textContent = winAwake ? "Awake on" : "Awake";
});
$("winTrayBtn")?.addEventListener("click", () => {
  const n = winApps.filter((a) => a.stage === 4).length;
  $("winTrayText").textContent = `Tray · ${n} live · Ctrl+Alt+G`;
  $("winTrayToast").hidden = false;
});
$("winTrayRestore")?.addEventListener("click", () => { $("winTrayToast").hidden = true; });

$("winScanBtn")?.addEventListener("click", () => {
  const btn = $("winScanBtn");
  const lbl = $("winScanLabel");
  if (!btn || !lbl) return;
  btn.classList.remove("is-scanning");
  void btn.offsetWidth;
  btn.classList.add("is-scanning");
  lbl.textContent = "Scanning";
  setTimeout(() => {
    renderWindow();
    lbl.textContent = "Scanned";
    setTimeout(() => { lbl.textContent = "Scan ports"; }, 1100);
  }, 460);
});

document.querySelector(".app-window")?.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    switchWinView("apps");
    $("winSearch")?.focus();
  }
});

const winOwnInput = $("winOwn");
const winOwnFields = $("winOwnFields");
const syncWinOwn = () => {
  const enabled = Boolean(winOwnInput?.checked);
  winOwnFields?.classList.toggle("is-dim", !enabled);
  winOwnFields?.querySelectorAll("input").forEach((el) => { el.disabled = !enabled; });
};
winOwnInput?.addEventListener("change", syncWinOwn);
syncWinOwn();

let winSaveTimer = null;
$("winSave")?.addEventListener("click", () => {
  winOwn = Boolean(winOwnInput?.checked);
  const rawSrv = ($("winServer")?.value || "tunnel.yourdomain.com:4443").trim();
  winServerHost = rawSrv.split(":")[0] || "tunnel.yourdomain.com";
  const msg = $("winSaveMsg");
  if (msg) {
    clearTimeout(winSaveTimer);
    msg.textContent = winOwn ? "Saved · Self-hosted" : "Saved · Quick mode";
    winSaveTimer = setTimeout(() => { msg.textContent = ""; }, 2000);
  }
  renderWindow();
});

const winGuidePages = [
  `<h4>Quick Start</h4><ol><li>Run your local server (for example <code>npm run dev</code>).</li><li>Click the sliders icon to save a profile, or hit <strong>Go live</strong>.</li><li>Share the HTTPS link or scan the offline QR code.</li></ol>`,
  `<h4>Saved Profiles &amp; Security</h4><ul><li>Save nicknames, PIN lock passcodes, expiry limits (<code>15m</code>/<code>1h</code>/<code>24h</code>/max hits), Auto-CORS, and rate limits per port.</li><li>Mark a favorite port to toggle it from the Windows tray.</li></ul>`,
  `<h4>QR, Inspector &amp; Replay</h4><ul><li>Click <strong>QR</strong> for instant phone previews.</li><li>Open <strong>Inspector</strong> to view formatted JSON, copy cURL, and replay failed webhooks straight to <code>localhost</code>.</li></ul>`,
  `<h4>Tray &amp; Power</h4><ul><li>Hide to the Windows system tray (green dot when live).</li><li>Press <code>Ctrl+Alt+G</code> anywhere to show or hide.</li><li>Toggle <strong>Awake</strong> during live client demos.</li></ul>`,
];
function renderWinGuide(idx) {
  const host = $("winGuideBody");
  if (host) host.innerHTML = winGuidePages[idx] || winGuidePages[0];
  document.querySelectorAll("[data-wguide]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.wguide) === idx ? "true" : "false"));
}
document.querySelectorAll("[data-wguide]").forEach((b) => b.addEventListener("click", () => renderWinGuide(Number(b.dataset.wguide))));
renderWinGuide(0);
renderWindow();

// 4. Headline Target Slot
const slotTargets = [
  { label: "localhost", port: null },
  { label: "Next.js", port: 3000 },
  { label: "Vite app", port: 5173 },
  { label: "your API", port: 8080 },
];
let slotIndex = 0;
let slotTimer = null;
let slotPinned = false;

function applySlot(idx) {
  const slot = $("heroSlot");
  const cur = $("heroSlotCurrent");
  const target = slotTargets[idx];
  if (!slot || !cur || !target) return;
  focusedPort = target.port;
  renderWindow();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cur.textContent = target.label;
    return;
  }
  const next = document.createElement("span");
  next.className = "hero-slot-item";
  next.textContent = target.label;
  slot.appendChild(next);

  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  cur.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], { duration: 360, easing: ease, fill: "forwards" }).onfinish = () => cur.remove();
  next.id = "heroSlotCurrent";
  cur.removeAttribute("id");
  next.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 360, easing: ease, fill: "forwards" });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  slotTimer = setInterval(() => {
    if (slotPinned || document.hidden) return;
    slotIndex = (slotIndex + 1) % slotTargets.length;
    applySlot(slotIndex);
  }, 3200);
}
$("heroSlot")?.addEventListener("click", () => {
  slotPinned = true;
  clearInterval(slotTimer);
  slotIndex = (slotIndex + 1) % slotTargets.length;
  applySlot(slotIndex);
});

// 4b. Why-GoTunnel Diff Ledger (GPU transform indicator)
const whyStatements = [
  { problem: `Blocks Next.js <code>allowedDevOrigins</code> and triggers <code>DNS_PROBE_POSSIBLE</code>`, fix: `Rewrites <code>Host</code> &amp; <code>Origin</code>, checks <code>1.1.1.1</code> / <code>8.8.8.8</code>, flushes DNS` },
  { problem: `CLI installs, signup tokens, warning screens and monthly fees`, fix: `Single 25 MB <code>.exe</code> with auto port discovery and direct HTTPS links` },
  { problem: `Random URLs only unless you pay for a SaaS subscription`, fix: `Connect your own self-hosted <code>gotunneld</code> relay over TLS free` },
];
let whyIndex = 0;
let whyTimer = null;
let whyPinned = false;

function positionWhyIndicator(tab) {
  const ind = $("whyIndicator");
  if (!ind || !tab) return;
  ind.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth})`;
}

function showWhy(idx) {
  const body = $("whyBody");
  const cur = $("whyCurrent");
  const item = whyStatements[idx];
  if (!body || !cur || !item) return;

  let activeTab = null;
  document.querySelectorAll(".why-tab").forEach((t) => {
    const selected = Number(t.dataset.why) === idx;
    t.setAttribute("aria-selected", selected ? "true" : "false");
    if (selected) activeTab = t;
  });
  positionWhyIndicator(activeTab);

  const html = `<div class="diff-line is-problem"><span class="diff-mark" aria-hidden="true">−</span><span>${item.problem}</span></div><div class="diff-line is-fix"><span class="diff-mark" aria-hidden="true">+</span><span>${item.fix}</span></div>`;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cur.innerHTML = html;
    return;
  }
  const next = document.createElement("div");
  next.className = "why-panel";
  next.innerHTML = html;
  body.appendChild(next);

  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  cur.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-8px)", opacity: 0 }], { duration: 200, easing: ease, fill: "forwards" }).onfinish = () => cur.remove();
  next.id = "whyCurrent";
  cur.removeAttribute("id");
  next.animate([{ transform: "translateY(8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 260, easing: ease, fill: "forwards" });
}

requestAnimationFrame(() => positionWhyIndicator(document.querySelector('.why-tab[aria-selected="true"]')));
document.fonts?.ready.then(() => positionWhyIndicator(document.querySelector('.why-tab[aria-selected="true"]')));
window.addEventListener("resize", () => positionWhyIndicator(document.querySelector('.why-tab[aria-selected="true"]')));

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  whyTimer = setInterval(() => {
    if (whyPinned || document.hidden) return;
    whyIndex = (whyIndex + 1) % whyStatements.length;
    showWhy(whyIndex);
  }, 5200);
}
document.querySelectorAll(".why-tab").forEach((tab) => {
  tab.addEventListener("click", () => { whyPinned = true; clearInterval(whyTimer); whyIndex = Number(tab.dataset.why); showWhy(whyIndex); });
});
document.querySelector(".why-ledger")?.addEventListener("mouseenter", () => { whyPinned = true; clearInterval(whyTimer); });

// 5. Interactive v1.2.0 Walkthrough & Feature Demos
const walkSteps = [
  { title: "Run your local app or API as usual", desc: "GoTunnel scans listening Windows ports automatically—no terminal commands or port numbers to type.", code: "npm run dev  ->  detected as :3000 Frontend" },
  { title: "Lock down previews with saved profiles", desc: "Add a nickname, PIN passcode, auto-expiry timer, max hits, rate limit, or Auto-CORS once—GoTunnel remembers it every day.", code: "gotunnel.json  ·  PIN + 15 min + CORS saved" },
  { title: "Share via HTTPS link or offline QR code", desc: "Generate a clean SVG QR code straight from Go (no external service) and open your local site on any phone instantly.", code: "https://silver-meadow.trycloudflare.com  +  QR SVG" },
  { title: "Inspect traffic, replay webhooks & block IPs", desc: "Debug payloads, copy as cURL, re-send failed webhooks with one click, and block abusive IPs with 403 immediately.", code: "POST /api/webhook  ·  500  ->  Replay  ->  200 OK" },
];
let walkIdx = 0;
let walkTimer = null;

function setWalkStep(idx) {
  walkIdx = (idx + walkSteps.length) % walkSteps.length;
  const s = walkSteps[walkIdx];
  document.querySelectorAll(".walk-node").forEach((n, i) => {
    n.setAttribute("aria-selected", i === walkIdx ? "true" : "false");
    n.classList.toggle("is-done", i < walkIdx);
  });
  const fill = $("walkLineFill");
  if (fill) fill.style.transform = `scaleX(${walkIdx / (walkSteps.length - 1)})`;
  const det = $("walkDetail");
  if (det) { det.style.animation = "none"; void det.offsetWidth; det.style.animation = ""; }
  if ($("walkDetTitle")) $("walkDetTitle").textContent = s.title;
  if ($("walkDetDesc")) $("walkDetDesc").textContent = s.desc;
  if ($("walkDetCode")) $("walkDetCode").textContent = s.code;
  if ($("walkPrevBtn")) $("walkPrevBtn").disabled = walkIdx === 0;
  if ($("walkNextBtn")) $("walkNextBtn").textContent = walkIdx === walkSteps.length - 1 ? "Start over" : "Next step";
}
function stopWalkPlay() {
  if (walkTimer) { clearInterval(walkTimer); walkTimer = null; }
  if ($("walkPlayBtn")) $("walkPlayBtn").textContent = "Auto-play";
}
document.querySelectorAll(".walk-node").forEach((n) => n.addEventListener("click", () => { stopWalkPlay(); setWalkStep(Number(n.dataset.walk)); }));
$("walkPrevBtn")?.addEventListener("click", () => { stopWalkPlay(); setWalkStep(walkIdx - 1); });
$("walkNextBtn")?.addEventListener("click", () => { stopWalkPlay(); setWalkStep(walkIdx + 1); });
$("walkPlayBtn")?.addEventListener("click", () => {
  if (walkTimer) { stopWalkPlay(); return; }
  $("walkPlayBtn").textContent = "Stop";
  setWalkStep(walkIdx === walkSteps.length - 1 ? 0 : walkIdx + 1);
  walkTimer = setInterval(() => {
    if (document.hidden || walkIdx === walkSteps.length - 1) { stopWalkPlay(); return; }
    setWalkStep(walkIdx + 1);
  }, 2600);
});
setWalkStep(0);

// Mini demos inside feature cards
let demoReplayed = false;
$("demoReplayBtn")?.addEventListener("click", () => {
  demoReplayed = !demoReplayed;
  $("demoReplayBtn").textContent = demoReplayed ? "Reset webhook demo" : "Try: Replay 500 webhook";
  $("demoReplayOut").textContent = demoReplayed ? "Replayed -> 200 OK (14 ms)" : "POST /api/webhook · 500";
  $("demoReplayOut").className = `demo-out${demoReplayed ? " is-ok" : ""}`;
});

const fexpTexts = [
  "Stops automatically in 15 min with a live countdown and +15m button.",
  "Ideal for a client review call—stops after 1 hour unless extended.",
  "Shuts down automatically once the chosen request count is reached.",
  "Serves a clean unlock screen (HttpOnly signed cookie) before hitting localhost.",
];
document.querySelectorAll("[data-fexp]").forEach((p) => {
  p.addEventListener("click", () => {
    document.querySelectorAll("[data-fexp]").forEach((x) => x.setAttribute("aria-pressed", x === p ? "true" : "false"));
    if ($("demoExpOut")) $("demoExpOut").textContent = fexpTexts[Number(p.dataset.fexp)] || fexpTexts[0];
  });
});

let demoBlocked = false;
$("demoBlockBtn")?.addEventListener("click", () => {
  demoBlocked = !demoBlocked;
  $("demoBlockBtn").textContent = demoBlocked ? "Unblock 192.0.2.88" : "Block 192.0.2.88";
  $("demoBlockOut").textContent = demoBlocked ? "Blocked · 403 Forbidden" : "Status: Active";
  $("demoBlockOut").className = `demo-out${demoBlocked ? " is-blocked" : ""}`;
});

// 6. Mobile Navigation Toggle
const menuBtn = $("menuBtn");
const mobileNav = $("mobileNav");
menuBtn?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileNav?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => { mobileNav.classList.remove("is-open"); menuBtn?.setAttribute("aria-expanded", "false"); });
});

// 7. Infographic Filter Tabs, Collapsible Full Table & Rival Switcher
document.querySelectorAll(".tab-btn[data-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.cat;
    document.querySelectorAll(".tab-btn[data-cat]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    document.querySelectorAll(".info-card[data-cat], .matrix-row[data-cat]").forEach((el) => {
      el.hidden = cat !== "all" && el.dataset.cat !== cat;
    });
  });
});

const toggleMatrixBtn = $("toggleMatrixBtn");
const toggleMatrixLabel = $("toggleMatrixLabel");
const matrixDrawer = $("matrixDrawer");
toggleMatrixBtn?.addEventListener("click", () => {
  const open = matrixDrawer.hidden;
  matrixDrawer.hidden = !open;
  toggleMatrixBtn.setAttribute("aria-expanded", open ? "true" : "false");
  if (toggleMatrixLabel) toggleMatrixLabel.textContent = open ? "Hide table" : "Full table";
});

const matrixShell = document.querySelector(".matrix-shell");
document.querySelectorAll(".tab-btn[data-rival]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const rival = btn.dataset.rival;
    document.querySelectorAll(".tab-btn[data-rival]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    if (matrixShell) matrixShell.dataset.rivalMode = rival;
  });
});

// 8. Copy PowerShell Installer Buttons
function bindCopy(btnId, resetHTML) {
  const btn = $(btnId);
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard?.writeText(PS_INSTALL); } catch {}
    btn.innerHTML = `${iconCheck}<span>Copied</span>`;
    setTimeout(() => { btn.innerHTML = resetHTML; }, 1600);
  });
}
bindCopy("copyHeroPs", `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy PowerShell install</span>`);
bindCopy("copyInstallPs", `Copy`);

// 9. Scroll Reveal & Infographic Bar Fill
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal, .info-card").forEach((el) => io.observe(el));
