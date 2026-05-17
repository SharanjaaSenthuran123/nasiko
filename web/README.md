# Nasiko Web (React module)

This folder hosts a **Vite + React + TypeScript + Tailwind** UI module for Nasiko. The production image referenced in `docker-compose.local.yml` is a compiled Flutter bundle; this React app is a contributor-friendly surface for new pages such as the logging dashboard.

## Prerequisites

- **Node.js 18.18+** (20 LTS recommended). Older patch releases (for example 18.16.x) trigger `EBADENGINE` warnings from ESLint and may behave oddly.

If you use [nvm](https://github.com/nvm-sh/nvm) or [nvm-windows](https://github.com/coreybutler/nvm-windows), run `nvm install` inside `web/` to pick up the version from `.nvmrc`.

## Setup

Run **one command per line** (especially in PowerShell). Pasting two commands together produces errors such as `Unknown command: "installcd"` or `Missing script: "devnpm"`.

```bash
cd web
npm install
```

## Development

```bash
npm run dev
```

Same as:

```bash
npm start
```

Open the URL printed by Vite (often `http://localhost:5173`; if that port is busy, Vite picks another such as **5174** — check the terminal output). Routes:

- `/logs` — logging dashboard  
- `/agents` — agents overview (mock data)  
- `/setup` — local Docker / uv quickstart

## Troubleshooting

| Symptom | What to do |
|--------|------------|
| `Missing script: "devnpm"` / `"previewnpm"` / `Unknown command: "installcd"` | You pasted two commands without a newline. Run `npm install`, then `npm run dev`, etc., separately. |
| Many `npm WARN EBADENGINE` lines | Upgrade Node to **18.18.0 or newer** (20 LTS is ideal). |
| `Port 5173 is in use` | Another dev server is running. Either stop it or use the alternate URL Vite prints (for example `:5174`). |

## Production build

```bash
npm run build
npm run preview
```

(Run each command separately — do not concatenate into `previewnpm`.)

## Route integration

`src/App.tsx` wires `react-router-dom` under a shared layout:

- `/` → redirect to `/logs`
- `/logs` → `LoggingDashboard`
- `/agents` → `AgentsPage`
- `/setup` → `LocalSetupPage`
