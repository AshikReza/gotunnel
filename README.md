<div align="center">

![GoTunnel v1.2.0 Desktop Showcase](assets/readme-hero.svg)

# GoTunnel

**Publish any local web app, backend API, or portfolio over HTTPS in one click.**
<br>
A free, standalone Windows desktop app built as a clean replacement for ngrok and paid tunneling tools.

<p>
  <a href="https://github.com/AshikReza/gotunnel/releases/latest/download/GoTunnel.exe">
    <img src="https://img.shields.io/badge/Download-GoTunnel.exe-3b82f6?style=for-the-badge&logo=windows&logoColor=white" alt="Download GoTunnel.exe" />
  </a>
  <a href="https://ashikreza.github.io/gotunnel/">
    <img src="https://img.shields.io/badge/Website-Live_Simulator-10b981?style=for-the-badge" alt="Live Website and Simulator" />
  </a>
  <a href="../../releases/latest">
    <img src="https://img.shields.io/badge/Release-v1.2.0-141923?style=for-the-badge&logo=github&logoColor=white" alt="Latest Release v1.2.0" />
  </a>
  <img src="https://img.shields.io/badge/Price-Free-141923?style=for-the-badge" alt="Free" />
</p>

<p>
  <sub><strong>Built with:</strong></sub><br>
  <img src="https://img.shields.io/badge/Go-1.22+-00ADD8?style=flat-square&logo=go&logoColor=white" alt="Go 1.22+" />
  <img src="https://img.shields.io/badge/UI-HTML5_%2F_CSS3_%2F_JS-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5 CSS3 JS" />
  <img src="https://img.shields.io/badge/Shell-WebView2-0078D7?style=flat-square&logo=microsoftedge&logoColor=white" alt="Microsoft Edge WebView2" />
  <img src="https://img.shields.io/badge/Engine-Cloudflare_Tunnel-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Tunnel" />
</p>

<p>
  <sub>
    <a href="https://ashikreza.github.io/gotunnel/">Website</a> ·
    <a href="#whats-in-v120">Features</a> ·
    <a href="#gotunnel-vs-ngrok-and-paid-alternatives">Compare</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#requirements-and-notes">Notes</a>
  </sub>
</p>

</div>

---

## Why GoTunnel?

Sharing a Next.js portfolio, Vite frontend, or local API shouldn't require terminal flags, signup tokens, or monthly subscriptions.

**GoTunnel** sits in a single Windows desktop window, detects every listening web app and API automatically, fixes Next.js/Vite dev-mode host blocks locally, and gives you a direct `https://` link with one click — plus built-in QR codes, request inspection, webhook replay, PIN locks, expiring share links, and visitor blocking.

![GoTunnel vs Traditional CLI Tunnels](assets/readme-compare.svg)

---

## What's in v1.2.0

![GoTunnel v1.2.0 Features](assets/readme-features.svg)

<details>
<summary><strong>Expand plain-text feature list</strong></summary>

- **Offline QR Code:** Generates an instant scannable SVG QR code beside any live URL (with a white quiet zone and SVG download) — zero external requests.
- **Request Inspector & Replay:** Captures the latest 200 requests (64 KB body cap) with formatted JSON, headers, Copy as cURL, and 1-click Webhook Replay straight to `localhost`.
- **Auto-Expiring Share Links:** Automatically shuts a tunnel down after `15 min`, `1 hr`, `24 hr`, or a max hit count, with live countdown badges and a `+15m` extend button.
- **PIN Lock & Auto-CORS:** Protects client previews with an HMAC-signed cookie unlock screen, and answers browser `OPTIONS` preflights automatically on backend APIs.
- **Visitors & 1-Click IP Block:** Tracks active client IPs, devices, last paths, and hits, enforces per-IP rate limits (`429`), and lets you block abusive IPs (`403`) in one click.
- **Saved Project Profiles:** Saves a port's nickname, custom subdomain (self-hosted), PIN, expiry, max hits, CORS toggle, rate limit, and favorite status.
- **System Tray & Hotkey:** Minimizes to the Windows tray with a green live dot, right-click quick actions (copy URLs, toggle favorite port, stop all, keep awake, quit), and `Ctrl+Alt+G`.
- **Keep-Awake Toggle:** Optional switch (off by default) that prevents Windows and the display from sleeping during live client demos.

</details>

---

## GoTunnel vs. ngrok and Paid Alternatives

Shorter bars mean less cost, setup, and manual configuration.

![GoTunnel vs ngrok and Paid Tunnel SaaS Comparison Cards](assets/readme-matrix.svg)

<details>
<summary><strong>Expand full side-by-side comparison table</strong></summary>

| Capability | **GoTunnel** | **ngrok (Free Tier)** | **Paid Tunnel SaaS** |
| :--- | :--- | :--- | :--- |
| **Price** | **Free forever** (zero subscriptions) | Limited; paid plans for more features | $8 – $20+/month |
| **Installation** | **1 standalone `.exe`** (no runtime needed) | CLI install + PATH + signup + authtoken | CLI + account required |
| **Port Discovery** | **Automatic live scan** (Frontend / Backend) | Manual CLI typing (`ngrok http 3000`) | Manual CLI commands |
| **Next.js / Vite Dev Mode** | **Works out of the box** (auto-rewrites `Host` & `Origin`) | Often blocked unless you edit config | Manual config needed |
| **Browser Warning Page** | **None** — visitors open your site directly | Shows an ngrok interstitial warning page | Varies by tier |
| **Request Inspector & Replay** | **Built-in free** (200 requests, cURL, 1-click Replay) | Limited on free tier | Paid add-on or higher tier |
| **Security & Share Controls** | **PIN lock, expiry timers, IP block, rate limit, QR** | Basic auth / paid tiers | Paid tiers |
| **Self-Hosted Custom Domains** | **Built-in** (connect your own relay anytime) | Paid plans only | Paid plans only |

</details>

---

## How It Works

![GoTunnel v1.2.0 Pipeline Architecture](assets/readme-flow.svg)

- **Native Go Proxy:** Compiles directly to Windows x64 machine code with zero interpreter overhead. Handles HTTP, WebSockets (HMR), and streaming responses over loopback (`127.0.0.1` / `::1`).
- **Automatic Dev-Server Fixes:** Rewrites `Host`, `Origin`, and `Referer` locally so Next.js (`allowedDevOrigins`) and Vite (`server.allowedHosts`) render fonts, scripts, and HMR without editing project config.
- **Anti-`NXDOMAIN` DNS Check:** Verifies global propagation (`1.1.1.1` + `8.8.8.8`) and flushes stale Windows DNS cache before marking a tunnel live.
- **Local-Only Privacy:** Your internal UI server binds strictly to a random `127.0.0.1` port guarded by a per-launch 128-bit key. Captured traffic and visitor history stay in memory on your PC and clear on exit.

---

## Quick Start

**Option A — One-line PowerShell install (recommended)**

```powershell
irm https://raw.githubusercontent.com/AshikReza/gotunnel/main/install.ps1 | iex
```

**Option B — Manual download**

1. Download [`GoTunnel.exe`](https://github.com/AshikReza/gotunnel/releases/latest/download/GoTunnel.exe) — only this single file is needed.
2. Start your local app or API as usual (`npm run dev`, `vite`, `python app.py`, etc.).
3. Open `GoTunnel.exe` and click **Go live** next to your port (or click the sliders icon to configure a profile first).
4. Copy the generated `https://` link or click **QR** to open it on your phone.
5. Click **Stop**, or right-click the tray icon and choose **Quit**, to shut all tunnels down.

> [!TIP]
> No Go, Rust, Node.js, or `cloudflared` installation is required. Try the interactive desktop simulator on the [GoTunnel website](https://ashikreza.github.io/gotunnel/) before downloading.

---

## Requirements and Notes

- **OS:** Windows 10 or Windows 11 (64-bit) with **Microsoft Edge WebView2 Runtime** (pre-installed on Windows 11 and most updated Windows 10 PCs).
- **Quick Tunnels:** Free Quick Tunnels assign a fresh random `*.trycloudflare.com` URL each time you click **Go live**, support up to 200 concurrent requests, and do not support Server-Sent Events (SSE). Leave GoTunnel running and your PC awake (or toggle **Awake** on) while sharing.
- **Custom Domains (Optional):** Switch to **Server Settings** and connect your own `gotunneld` relay over TLS for permanent custom subdomains. Profiles, QR codes, Inspector, Replay, and visitor controls work in both modes.
- **DNS / Ad Blockers:** If a network ad blocker (such as Pi-hole) blocks `trycloudflare.com`, allow that domain or test over mobile data.
- **No Unnecessary Source Exposure:** Only the standalone release binary, installer script, website, and documentation assets are published in this repository.
