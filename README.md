<div align="center">

![GoTunnel Desktop Showcase](assets/readme-hero.svg)

# GoTunnel

**Publish any local web app, API, or portfolio to the public internet in one click.**
<br>
A lightweight, free Windows desktop replacement for paid tunneling tools like ngrok — packaged as a single standalone `.exe`.

<p>
  <a href="output/GoTunnel.exe">
    <img src="https://img.shields.io/badge/Download-GoTunnel.exe_(Windows_x64)-10b981?style=for-the-badge&logo=windows&logoColor=white" alt="Download GoTunnel.exe" />
  </a>
  <a href="../../releases/latest">
    <img src="https://img.shields.io/badge/Release-v1.0.0-3b82f6?style=for-the-badge&logo=github&logoColor=white" alt="Latest Release v1.0.0" />
  </a>
  <img src="https://img.shields.io/badge/Price-100%25_Free-1e293b?style=for-the-badge" alt="100% Free" />
  <img src="https://img.shields.io/badge/Dependencies-None_(Single_.exe)-1e293b?style=for-the-badge" alt="Zero Dependencies" />
</p>

<p>
  <sub><strong>Built with:</strong></sub><br>
  <img src="https://img.shields.io/badge/Go-1.22+-00ADD8?style=flat-square&logo=go&logoColor=white" alt="Go 1.22+" />
  <img src="https://img.shields.io/badge/UI-HTML5_%2F_CSS3_%2F_JS-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5 CSS3 JS" />
  <img src="https://img.shields.io/badge/Shell-WebView2-0078D7?style=flat-square&logo=microsoftedge&logoColor=white" alt="Microsoft Edge WebView2" />
  <img src="https://img.shields.io/badge/Engine-Cloudflare_Tunnel-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Tunnel" />
</p>

</div>

---

## Why GoTunnel?

When you are building a Next.js portfolio, Vite frontend, or local API, sharing your work with clients, teammates, or testing on your phone shouldn't require terminal flags, accounts, or monthly subscriptions.

**GoTunnel** sits in a single clean desktop window, automatically finds every web app and backend running on your PC, and gives you a live public `https://` link with one click.

![GoTunnel vs Traditional CLI Tunnels](assets/readme-compare.svg)

---

## GoTunnel vs. ngrok & Paid Alternatives

> **Shorter bar = zero friction, zero cost, zero manual config.** Click the expandable matrix below the cards for full text details.

![GoTunnel vs ngrok & Paid Alternatives Comparison Cards](assets/readme-matrix.svg)

<details>
<summary><strong>Click to expand the full side-by-side comparison table</strong></summary>

| Feature | **GoTunnel** | **ngrok (Free Tier)** | **Paid Tunnel SaaS** |
| :--- | :--- | :--- | :--- |
| **Price** | **Free forever** (zero subscriptions) | Limited; paid plans for more features | $8 – $20+/month |
| **Installation** | **1 standalone `.exe`** (no runtime needed) | CLI install + PATH + signup + authtoken | CLI + account required |
| **Port Discovery** | **Automatic live scan** (Frontend / Backend) | Manual CLI typing (`ngrok http 3000`) | Manual CLI commands |
| **Next.js / Vite Dev Mode** | **Works out of the box** (auto-rewrites `Host` & `Origin`) | Often blocked unless you edit config | Manual config needed |
| **Browser Warning Page** | **None** — visitors open your site directly | Shows an ngrok interstitial warning page | Varies by tier |
| **Self-Hosted Custom Domains** | **Built-in** (connect your own relay anytime) | Paid plans only | Paid plans only |

</details>

---

## How Fast & Reliable Is It?

![GoTunnel Pipeline Architecture](assets/readme-flow.svg)

GoTunnel is compiled into a native Windows executable with zero interpreter overhead:

- **Instant Local Detection:** Scans listening ports concurrently and classifies **Frontend** apps (HTML), **Backend** APIs, and **Other** services automatically—no need to remember port numbers.
- **Zero-Buffer Streaming Proxy:** Forwards HTTP, WebSockets (Hot Module Replacement / HMR), and WebGL/3D assets directly over loopback (`127.0.0.1` / `::1`) without buffering full responses in memory.
- **Automatic Dev-Server Compatibility:** Rewrites `Host`, `Origin`, and `Referer` headers locally so **Next.js 15/16 (`allowedDevOrigins`)** and **Vite (`server.allowedHosts`)** render fonts, scripts, and HMR without editing your project config.
- **Anti-`NXDOMAIN` DNS Verification:** Before marking a tunnel **Live**, GoTunnel verifies global DNS propagation (`1.1.1.1` + `8.8.8.8`), confirms edge routing, and flushes stale Windows DNS cache—so your link opens on the very first click.

---

## Quick Start (30 Seconds)

**Option A — One-line PowerShell install (recommended):**
```powershell
irm https://raw.githubusercontent.com/AshikReza/gotunnel/main/install.ps1 | iex
```

**Option B — Manual download:**
1. **Download** [`GoTunnel.exe`](https://github.com/AshikReza/gotunnel/releases/latest/download/GoTunnel.exe) (only this single file is needed).
2. **Start your local project** as usual (e.g. `npm run dev`, `vite`, `python app.py`, etc.).
3. **Open `GoTunnel.exe`** and click **Go live** next to your port.
4. **Click or copy** the generated `https://` link to open it on any phone, tablet, or external device.
5. **Click Stop** (or close GoTunnel) to take your local app offline immediately.

> [!TIP]
> You do **not** need Go, Rust, Node.js, or `cloudflared` installed on your computer to run `GoTunnel.exe`. Everything needed for Quick Tunnels is bundled right inside the executable.

---

## Key Features

- **Single-File Portable App:** Share `GoTunnel.exe` with anyone on Windows 10/11—no installer, no zip dependencies.
- **Search & Filter (`Ctrl + K`):** Quickly filter active tunnels, Frontend apps, Backend APIs, or other listening ports by port number or process name.
- **Live 3-Step Provisioning:** Watch real-time tunnel progress (`Connect` → `Global DNS` → `Local DNS`) before the link appears.
- **Optional Self-Hosted Mode:** Want permanent custom subdomains on your own domain? Switch to **Server Settings** and connect your own relay server over TLS.
- **Safe by Default:** Closing the GoTunnel window automatically shuts down every active tunnel so your machine is never left exposed.

---

## Requirements & Quick-Tunnel Notes

- **OS:** Windows 10 or Windows 11 (64-bit) with **Microsoft Edge WebView2 Runtime** (pre-installed on Windows 11 and most updated Windows 10 systems).
- **Quick Tunnel Limits:** Free Quick Tunnels generate a fresh random `*.trycloudflare.com` URL each time you click **Go live**, support up to 200 concurrent requests, and do not support Server-Sent Events (SSE). Keep your PC awake and GoTunnel open while sharing.
- **DNS / Ad Blockers:** If a network ad blocker (such as Pi-hole) blocks `trycloudflare.com`, allow that domain or test on mobile data.
