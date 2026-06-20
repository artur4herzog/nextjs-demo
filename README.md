# Next.js × Coolify Demo

Minimal Next.js (App Router, TypeScript) app to test build & deploy on [Coolify](https://coolify.io).

## Local

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy on Coolify

Two options — both work out of the box:

### Option A — Dockerfile (recommended)
1. Create a new **Application** → connect this public repo.
2. Build Pack: **Dockerfile**.
3. Port: **3000**.
4. Health check path: `/api/health`.
5. Deploy.

### Option B — Nixpacks
Coolify auto-detects Next.js. Just set the port to **3000** and deploy — no
config needed. The `output: "standalone"` setting keeps the image small either way.

## Endpoints
- `/` — landing page (shows build timestamp)
- `/api/health` — JSON health check (`{ "status": "ok" }`)
