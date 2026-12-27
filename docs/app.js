const $ = (id) => document.getElementById(id);

const RELEASE_EXE = "https://github.com/AshikReza/gotunnel/releases/latest/download/GoTunnel.exe";
const RELEASE_API = "https://api.github.com/repos/AshikReza/gotunnel/releases/latest";
const REPO_API = "https://api.github.com/repos/AshikReza/gotunnel";
const PS_INSTALL = "irm https://raw.githubusercontent.com/AshikReza/gotunnel/main/install.ps1 | iex";

const iconSpin = `<svg class="spin-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`;
const iconCheck = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// 1. Opening Preloader -> triggers Cinetic Hero Choreography on settle
function finishPreloader() {
  const pre = $("preloader");
  if (!pre) {
    startHeroSequence();
    return;
  }
  setTimeout(() => {
    pre.classList.add("is-done");
    startHeroSequence();
  }, 420);
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", finishPreloader);
} else {
  finishPreloader();
}

// 2. Light / Dark Theme Toggle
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

// 3. Live GitHub Release Metadata with Skeleton State
async function loadReleaseMeta() {
  const sizeEl = $("releaseSize");
  const verEl = $("verTag");
  try {
    const res = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    const asset = (data.assets || []).find((a) => a.name === "GoTunnel.exe");
    const sizeMB = asset ? (asset.size / (1024 * 1024)).toFixed(1) + " MB" : "25.4 MB";
    if (sizeEl) sizeEl.textContent = sizeMB + " single .exe";
    if (verEl && data.tag_name) verEl.textContent = data.tag_name;
  } catch {
    if (sizeEl) sizeEl.textContent = "25.4 MB single .exe";
  }
}
loadReleaseMeta();

// 3b. Live GitHub Star Count + Tactile Feedback
async function loadStarCount() {
  const countEl = $("starCount");
  if (!countEl) return;
  try {
    const res = await fetch(REPO_API, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.stargazers_count === "number") {
      const n = data.stargazers_count;
      countEl.textContent = n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
      countEl.hidden = false;
    }
  } catch {
    // keep hidden if offline or rate-limited
  }
}
loadStarCount();

$("starBtn")?.addEventListener("click", () => {
  $("starBtn")?.classList.add("is-starred");
});

// 4. Cinetic Hero Stage (Ready -> Connect -> Global DNS -> Local DNS -> Live)
let stageState = 0; // 0=idle, 1=connect, 2=global dns, 3=local dns, 4=live
let stageTimers = [];
let activeLiveURL = "https://silver-meadow-river.trycloudflare.com";

function renderStage() {
  const frame = document.querySelector(".stage-frame");
  const dot = $("stageDot");
  const label = $("stageLabel");
  const out = $("stageOutput");
  const btn = $("stageAction");
  if (!frame || !dot || !label || !out || !btn) return;

  const isBusy = stageState >= 1 && stageState <= 3;
  const isLive = stageState === 4;

  frame.classList.toggle("is-busy", isBusy);
  frame.classList.toggle("is-live", isLive);

  dot.className = `s-dot${isLive ? " live" : isBusy ? " busy" : ""}`;
  const curPort = document.querySelector(".stage-port")?.textContent || ":3000";
  label.textContent =
    stageState === 0 ? `Ready on ${curPort}` :
    stageState === 1 ? "Connecting tunnel…" :
    stageState === 2 ? "Verifying global DNS…" :
    stageState === 3 ? "Flushing Windows DNS…" :
    "Live on HTTPS";

  document.querySelectorAll(".phase-step").forEach((el) => {
    const p = Number(el.dataset.phase);
    el.classList.toggle("done", isLive || (isBusy && stageState > p));
    el.classList.toggle("active", isBusy && stageState === p);
  });

  if (stageState === 0) {
    out.innerHTML = `<span class="stage-placeholder">Click Go live to publish</span>`;
    btn.className = "btn btn-brand stage-btn";
    btn.textContent = "Go live";
  } else if (isBusy) {
    out.innerHTML = `<span class="stage-skel"></span>`;
    btn.className = "btn btn-stop stage-btn";
    btn.textContent = "Stop";
  } else {
    const urlSpan = document.createElement("span");
    urlSpan.className = "stage-live-url";
    urlSpan.textContent = activeLiveURL;

    const cp = document.createElement("button");
    cp.type = "button";
    cp.className = "btn btn-xs";
    cp.textContent = "Copy";
    cp.onclick = () => {
      navigator.clipboard?.writeText(activeLiveURL);
      cp.textContent = "Copied";
      setTimeout(() => { cp.textContent = "Copy"; }, 1600);
    };
    out.replaceChildren(urlSpan, cp);
    btn.className = "btn btn-stop stage-btn";
    btn.textContent = "Stop";
  }
}

function runStageSequence() {
  stageTimers.forEach(clearTimeout);
  stageTimers = [];
  if (stageState !== 0) {
    stageState = 0;
    renderStage();
    return;
  }
  stageState = 1;
  renderStage();
  stageTimers = [
    setTimeout(() => { stageState = 2; renderStage(); }, 550),
    setTimeout(() => { stageState = 3; renderStage(); }, 1100),
    setTimeout(() => { stageState = 4; renderStage(); }, 1650),
  ];
}

function startHeroSequence() {
  document.querySelector(".hero-copy")?.classList.add("is-ready");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    stageState = 4;
    renderStage();
    return;
  }
  startSlotCycle();
  renderStage();
  const btn = $("stageAction");
  stageTimers.push(
    setTimeout(() => btn?.classList.add("is-pressed"), 480),
    setTimeout(() => {
      btn?.classList.remove("is-pressed");
      runStageSequence();
    }, 640)
  );
}

// Kinetic Seam Slot inside Hero Headline (dual-layer WAAPI roll, zero layout jump)
const slotTargets = [
  { label: "localhost", port: ":3000", tag: "Next.js", url: "https://silver-meadow-river.trycloudflare.com" },
  { label: "Next.js", port: ":3000", tag: "Next.js", url: "https://silver-meadow-river.trycloudflare.com" },
  { label: "Vite app", port: ":5173", tag: "Vite", url: "https://calm-harbor-north.trycloudflare.com" },
  { label: "your API", port: ":8080", tag: "Backend", url: "https://fast-cedar-ridge.trycloudflare.com" },
];
let slotIndex = 0;
let slotTimer = null;
let slotPinned = false;

function applySlot(idx) {
  const slot = $("heroSlot");
  const cur = $("heroSlotCurrent");
  const target = slotTargets[idx];
  if (!slot || !cur || !target) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cur.textContent = target.label;
  } else {
    const next = document.createElement("span");
    next.className = "hero-slot-item";
    next.textContent = target.label;
    slot.appendChild(next);

    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const dur = 420;

    slot.classList.add("is-swapping");
    setTimeout(() => slot.classList.remove("is-swapping"), dur);

    cur.animate(
      [
        { transform: "translateY(0)", opacity: 1 },
        { transform: "translateY(-110%)", opacity: 0 },
      ],
      { duration: dur, easing: ease, fill: "forwards" }
    ).onfinish = () => cur.remove();

    next.id = "heroSlotCurrent";
    cur.removeAttribute("id");
    next.animate(
      [
        { transform: "translateY(110%)", opacity: 0 },
        { transform: "translateY(0)", opacity: 1 },
      ],
      { duration: dur, easing: ease, fill: "forwards" }
    );
  }

  const portEl = document.querySelector(".stage-port");
  const tagEl = document.querySelector(".stage-tag");
  if (portEl) portEl.textContent = target.port;
  if (tagEl) tagEl.textContent = target.tag;
  activeLiveURL = target.url;
  if (stageState === 4) {
    const liveUrlEl = document.querySelector(".stage-live-url");
    if (liveUrlEl) liveUrlEl.textContent = activeLiveURL;
  } else if (stageState === 0) {
    const lbl = $("stageLabel");
    if (lbl) lbl.textContent = `Ready on ${target.port}`;
  }
}

function startSlotCycle() {
  clearInterval(slotTimer);
  slotTimer = setInterval(() => {
    if (slotPinned || document.hidden) return;
    slotIndex = (slotIndex + 1) % slotTargets.length;
    applySlot(slotIndex);
  }, 2800);
}

$("heroSlot")?.addEventListener("click", () => {
  slotPinned = true;
  clearInterval(slotTimer);
  slotIndex = (slotIndex + 1) % slotTargets.length;
  applySlot(slotIndex);
});

$("stageAction")?.addEventListener("click", runStageSequence);
$("demoNote")?.addEventListener("click", () => {
  if (stageState === 4) {
    stageState = 0;
  }
  runStageSequence();
});

// Mobile Navigation Toggle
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

// 5. Infographic Filter Tabs, Collapsible Full Table Toggle & Rival Switcher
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
    if (matrixShell) {
      matrixShell.dataset.rivalMode = rival;
      matrixShell.classList.remove("is-switching");
      void matrixShell.offsetWidth;
      matrixShell.classList.add("is-switching");
    }
  });
});

// 6. Copy PowerShell Installer Buttons
function bindCopy(btnId, resetHTML) {
  const btn = $(btnId);
  if (!btn) return;
  btn.addEventListener("click", async () => {
    btn.disabled = true;
    btn.innerHTML = `${iconSpin}<span>Copying…</span>`;
    try {
      await navigator.clipboard?.writeText(PS_INSTALL);
    } catch {
      // ignore clipboard errors on restricted origins
    }
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `${iconCheck}<span>Copied command</span>`;
      setTimeout(() => { btn.innerHTML = resetHTML; }, 1800);
    }, 220);
  });
}
bindCopy("copyHeroPs", `<span>Copy PowerShell install</span>`);
bindCopy("copyInstallPs", `Copy`);

// 7. Download Link Feedback
document.querySelectorAll(`a[href="${RELEASE_EXE}"]`).forEach((link) => {
  link.addEventListener("click", () => {
    const span = link.querySelector("span");
    if (!span) return;
    const prev = span.textContent;
    span.textContent = "Starting download…";
    setTimeout(() => { span.textContent = prev; }, 2200);
  });
});

// 8. Scroll Reveal & Comparison Bar Fill
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);
document.querySelectorAll(".reveal, .info-card").forEach((el) => io.observe(el));
