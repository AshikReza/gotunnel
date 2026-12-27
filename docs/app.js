const $ = (id) => document.getElementById(id);

const RELEASE_EXE = "https://github.com/AshikReza/gotunnel/releases/latest/download/GoTunnel.exe";
const RELEASE_API = "https://api.github.com/repos/AshikReza/gotunnel/releases/latest";
const REPO_API = "https://api.github.com/repos/AshikReza/gotunnel";
const PS_INSTALL = "irm https://raw.githubusercontent.com/AshikReza/gotunnel/main/install.ps1 | iex";

const iconCheck = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// 1. Light / Dark Theme Toggle
const sunIcon = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`;
const moonIcon = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`;

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("gotunnel-theme", t);
  const icon = $("themeIcon");
  if (icon) icon.innerHTML = t === "light" ? moonIcon : sunIcon;
}
applyTheme(localStorage.getItem("gotunnel-theme") || "dark");
$("themeToggle")?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(cur === "dark" ? "light" : "dark");
});

// 2. Live GitHub Release & Star Count
async function loadGitHubMeta() {
  const sizeEl = $("releaseSize");
  const verEl = $("verTag");
  const verFootEl = $("verTagFoot");
  const countEl = $("starCount");

  fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      const asset = (data.assets || []).find((a) => a.name === "GoTunnel.exe");
      if (sizeEl && asset) sizeEl.textContent = (asset.size / (1024 * 1024)).toFixed(1) + " MB single .exe";
      if (data.tag_name) {
        if (verEl) verEl.textContent = data.tag_name;
        if (verFootEl) verFootEl.textContent = data.tag_name;
      }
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

$("starBtn")?.addEventListener("click", () => {
  $("starBtn")?.classList.add("is-starred");
});

// 3. Full 3-View Interactive GoTunnel v1.0.0 Desktop App Simulator
const winApps = [
  { port: 3000, kind: "Frontend", proc: "node.exe", url: "https://silver-meadow-river.trycloudflare.com", custom: "portfolio", stage: 4, timers: [] },
  { port: 5173, kind: "Frontend", proc: "vite.exe", url: "https://calm-harbor-north.trycloudflare.com", custom: "demo", stage: 0, timers: [] },
  { port: 8080, kind: "Backend", proc: "api-server.exe", url: "https://fast-cedar-ridge.trycloudflare.com", custom: "api", stage: 0, timers: [] },
  { port: 37707, kind: "Frontend", proc: "bun.exe", url: "https://amber-brook-field.trycloudflare.com", custom: "app", stage: 0, timers: [] },
  { port: 5432, kind: "Other", proc: "postgres.exe", url: "https://quiet-pine-lake.trycloudflare.com", custom: "db", stage: 0, timers: [] },
];
let focusedPort = null;
let winFilter = "apps";
let winOwn = false;
let winServerHost = "tunnel.yourdomain.com";
const winCustomNames = {};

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

  const kind = document.createElement("span");
  kind.className = `w-kind${app.kind === "Frontend" ? " fe" : app.kind === "Backend" ? " be" : ""}`;
  kind.textContent = app.kind;

  const proc = document.createElement("span");
  proc.className = "w-proc";
  proc.textContent = app.proc;

  top.append(port, kind, proc);

  if (isLive) {
    const st = document.createElement("span");
    st.className = "w-state";
    st.textContent = "Live";
    top.append(st);
  } else if (isBusy) {
    const st = document.createElement("span");
    st.className = "w-state busy";
    st.textContent = app.stage === 1 ? "Connecting" : app.stage === 2 ? "Global DNS" : "Local DNS";
    top.append(st);
  } else if (winOwn) {
    const nameIn = document.createElement("input");
    nameIn.className = "w-name-input";
    nameIn.type = "text";
    nameIn.placeholder = "random name";
    nameIn.setAttribute("aria-label", `Subdomain for port ${app.port}`);
    nameIn.value = winCustomNames[app.port] || "";
    nameIn.oninput = (e) => { winCustomNames[app.port] = e.target.value.trim().toLowerCase().replace(/[^a-z0-9-]/g, ""); };
    top.append(nameIn);
  }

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
    const pFrom = app.stage === 1 ? 0 : app.stage === 2 ? 0.34 : 0.68;
    const pTo = app.stage === 1 ? 0.34 : app.stage === 2 ? 0.68 : 0.92;
    bar.style.setProperty("--p-from", String(pFrom));
    bar.style.setProperty("--p-to", String(pTo));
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
    const activeUrl = winOwn
      ? `https://${winCustomNames[app.port] || app.custom}.${winServerHost}`
      : app.url;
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
      try {
        await navigator.clipboard?.writeText(activeUrl);
      } catch {
        // ignore clipboard errors on restricted origins
      }
      cp.classList.add("is-copied");
      cp.textContent = "Copied";
      setTimeout(() => {
        cp.classList.remove("is-copied");
        cp.textContent = "Copy";
      }, 1400);
    };
    bar.append(urlEl, cp);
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
  const matches = (a) => !q || String(a.port).includes(q) || a.proc.toLowerCase().includes(q) || a.kind.toLowerCase().includes(q);

  const liveAll = winApps.filter((a) => a.stage > 0);
  const liveCount = winApps.filter((a) => a.stage === 4).length;
  const busyCount = winApps.filter((a) => a.stage >= 1 && a.stage <= 3).length;
  if (count) count.textContent = String(liveAll.length);
  if (dot) dot.className = `s-dot${busyCount ? " busy" : liveCount ? " live" : ""}`;
  if (label) {
    label.textContent = busyCount
      ? "Starting tunnel"
      : liveCount
      ? `${liveCount} ${liveCount === 1 ? "tunnel" : "tunnels"} live`
      : `${winApps.length} ports ready`;
  }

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

  const titles = { apps: "DETECTED LOCAL APPS", Frontend: "FRONTEND APPS", Backend: "BACKEND & APIS", Other: "OTHER LISTENING PORTS" };
  if (listTitle) listTitle.textContent = titles[winFilter];
  if (listHeadCnt) listHeadCnt.textContent = `${rest.length} shown`;

  if (rest.length === 0) {
    const empty = document.createElement("div");
    empty.className = "w-empty";
    empty.textContent = q ? `No ports match "${q}".` : "All apps in this view are live or none running.";
    host.replaceChildren(empty);
  } else {
    host.replaceChildren(...rest.map(makeWinRow));
  }
}

function toggleWinApp(app) {
  app.timers.forEach(clearTimeout);
  app.timers = [];
  if (app.stage > 0) {
    app.stage = 0;
    renderWindow();
    return;
  }
  app.stage = 1;
  renderWindow();
  app.timers = [
    setTimeout(() => { app.stage = 2; renderWindow(); }, 450),
    setTimeout(() => { app.stage = 3; renderWindow(); }, 900),
    setTimeout(() => { app.stage = 4; renderWindow(); }, 1350),
  ];
}

// Simulator View Switcher
document.querySelectorAll("[data-win-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.winView;
    document.querySelectorAll("[data-win-view]").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".win-view").forEach((panel) => {
      panel.hidden = panel.id !== `win-view-${view}`;
    });
  });
});

// Simulator Filter Pills & Search
document.querySelectorAll("[data-wfilter]").forEach((pill) => {
  pill.addEventListener("click", () => {
    winFilter = pill.dataset.wfilter;
    document.querySelectorAll("[data-wfilter]").forEach((p) => {
      p.setAttribute("aria-pressed", p === pill ? "true" : "false");
    });
    renderWindow();
  });
});
$("winSearch")?.addEventListener("input", renderWindow);

// Simulator Scan Ports micro-interaction
$("winScanBtn")?.addEventListener("click", () => {
  const btn = $("winScanBtn");
  const lbl = $("winScanLabel");
  if (!btn || !lbl) return;
  btn.classList.remove("is-scanning");
  void btn.offsetWidth;
  btn.classList.add("is-scanning");
  lbl.textContent = "Scanning…";
  setTimeout(() => {
    renderWindow();
    lbl.textContent = "Scanned";
    setTimeout(() => { lbl.textContent = "Scan ports"; }, 1100);
  }, 460);
});

// Scoped Ctrl+K shortcut inside the simulator to jump to filter input
document.querySelector(".app-window")?.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const appsBtn = document.querySelector('[data-win-view="apps"]');
    appsBtn?.click();
    $("winSearch")?.focus();
  }
});

// Simulator Server Settings
const winOwnInput = $("winOwn");
const winOwnFields = $("winOwnFields");
const syncWinOwn = () => {
  const enabled = Boolean(winOwnInput?.checked);
  winOwnFields?.classList.toggle("is-dim", !enabled);
  winOwnFields?.querySelectorAll("input").forEach((el) => {
    el.disabled = !enabled;
  });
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
    msg.textContent = winOwn ? "Saved · Self-hosted mode" : "Saved · Quick mode";
    winSaveTimer = setTimeout(() => { msg.textContent = ""; }, 2200);
  }
  renderWindow();
});

// Simulator User Guide Tabs
const winGuidePages = [
  `<h4>How GoTunnel Works</h4><ol><li>Start your local website or backend (e.g. <code>npm run dev</code>).</li><li>It appears under <strong>Tunnels &amp; Apps</strong> within seconds.</li><li>Click <strong>Go live</strong> and wait for DNS verification.</li><li>Copy or open the HTTPS link on any device.</li></ol>`,
  `<h4>Next.js, Vite &amp; Full-Stack Tips</h4><ul><li><strong>Auto Dev Headers:</strong> Rewrites <code>Host</code>, <code>Origin</code>, and <code>Referer</code> to <code>localhost</code> so HMR and fonts never block.</li><li><strong>Production Speed:</strong> Use <code>next build &amp;&amp; next start</code> for heavy WebGL sites.</li><li><strong>Self-Hosted:</strong> Add your domain to <code>allowedDevOrigins</code> or <code>server.allowedHosts</code>.</li></ul>`,
  `<h4>Self-Host with gotunneld</h4><ol><li>Open TCP ports <code>443</code> and <code>4443</code> on a Linux x64 server.</li><li>Upload <code>gotunneld-linux</code> and configure wildcard TLS via DuckDNS / acme.sh.</li><li>Enable <strong>Use my own server</strong> in Server Settings for custom subdomains.</li></ol>`,
  `<h4>Troubleshooting</h4><ul><li><strong>App missing?</strong> Check the <strong>Other</strong> filter tab for non-HTTP or unrecognized processes.</li><li><strong>DNS_PROBE_POSSIBLE?</strong> GoTunnel checks <code>1.1.1.1</code> &amp; <code>8.8.8.8</code> and flushes Windows DNS automatically.</li><li><strong>Limits:</strong> Quick URLs change each start and stop when you close GoTunnel.</li></ul>`,
];

function renderWinGuide(idx) {
  const host = $("winGuideBody");
  if (host) host.innerHTML = winGuidePages[idx] || winGuidePages[0];
  document.querySelectorAll("[data-wguide]").forEach((b) => {
    b.setAttribute("aria-pressed", Number(b.dataset.wguide) === idx ? "true" : "false");
  });
}
document.querySelectorAll("[data-wguide]").forEach((b) => {
  b.addEventListener("click", () => renderWinGuide(Number(b.dataset.wguide)));
});
renderWinGuide(1); // matches Screenshot 3 (Framework Tips) by default
renderWindow();

// 4. Headline Target Slot (60fps dual-layer roll, synced with right window row)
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
  const dur = 360;

  cur.animate(
    [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }],
    { duration: dur, easing: ease, fill: "forwards" }
  ).onfinish = () => cur.remove();

  next.id = "heroSlotCurrent";
  cur.removeAttribute("id");
  next.animate(
    [{ transform: "translateY(100%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
    { duration: dur, easing: ease, fill: "forwards" }
  );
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

// 4b. Interactive Why-GoTunnel Diff Ledger + Shared Sliding Tab Indicator
const whyStatements = [
  {
    problem: `Blocks Next.js <code>allowedDevOrigins</code> and triggers <code>DNS_PROBE_POSSIBLE</code>`,
    fix: `Rewrites <code>Host</code> &amp; <code>Origin</code>, checks <code>1.1.1.1</code> / <code>8.8.8.8</code>, flushes DNS`,
  },
  {
    problem: `CLI installs, signup tokens, warning screens and monthly fees`,
    fix: `Single 25 MB <code>.exe</code> with auto port discovery and direct HTTPS links`,
  },
  {
    problem: `Random URLs only unless you pay for a SaaS subscription`,
    fix: `Connect your own self-hosted <code>gotunneld</code> relay over TLS free`,
  },
];
let whyIndex = 0;
let whyTimer = null;
let whyPinned = false;

function positionWhyIndicator(tab) {
  const ind = $("whyIndicator");
  const bar = tab?.parentElement;
  if (!ind || !bar || !tab) return;
  const x = tab.offsetLeft;
  const w = tab.offsetWidth;
  ind.style.width = `${w}px`;
  ind.style.transform = `translateX(${x}px)`;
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

  const html = `
    <div class="diff-line is-problem">
      <span class="diff-mark" aria-hidden="true">−</span>
      <span>${item.problem}</span>
    </div>
    <div class="diff-line is-fix">
      <span class="diff-mark" aria-hidden="true">+</span>
      <span>${item.fix}</span>
    </div>`;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cur.innerHTML = html;
    return;
  }

  const next = document.createElement("div");
  next.className = "why-panel";
  next.innerHTML = html;
  body.appendChild(next);

  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  cur.animate(
    [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-8px)", opacity: 0 }],
    { duration: 200, easing: ease, fill: "forwards" }
  ).onfinish = () => cur.remove();

  next.id = "whyCurrent";
  cur.removeAttribute("id");
  next.animate(
    [{ transform: "translateY(8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
    { duration: 260, easing: ease, fill: "forwards" }
  );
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
  tab.addEventListener("click", () => {
    whyPinned = true;
    clearInterval(whyTimer);
    whyIndex = Number(tab.dataset.why);
    showWhy(whyIndex);
  });
});

document.querySelector(".why-ledger")?.addEventListener("mouseenter", () => {
  whyPinned = true;
  clearInterval(whyTimer);
});

// 5. Mobile Navigation Toggle
const menuBtn = $("menuBtn");
const mobileNav = $("mobileNav");
menuBtn?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileNav?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

// 6. Infographic Filter Tabs, Collapsible Full Table & Rival Switcher
document.querySelectorAll(".tab-btn[data-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.cat;
    document.querySelectorAll(".tab-btn[data-cat]").forEach((b) => {
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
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
    document.querySelectorAll(".tab-btn[data-rival]").forEach((b) => {
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });
    if (matrixShell) matrixShell.dataset.rivalMode = rival;
  });
});

// 7. Copy PowerShell Installer Buttons
function bindCopy(btnId, resetHTML) {
  const btn = $(btnId);
  if (!btn) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard?.writeText(PS_INSTALL);
    } catch {
      // ignore clipboard errors on restricted origins
    }
    btn.innerHTML = `${iconCheck}<span>Copied</span>`;
    setTimeout(() => { btn.innerHTML = resetHTML; }, 1600);
  });
}
bindCopy("copyHeroPs", `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy PowerShell install</span>`);
bindCopy("copyInstallPs", `Copy`);

// 8. Scroll Reveal & Infographic Bar Fill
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
