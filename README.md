# Landing (Next.js)

Portfolio-style landing built with Next.js 16, React 19, and Tailwind CSS.

## Requirements

- Node.js 22+ (recommended)

## Setup

```bash
npm ci
```

## Scripts

| Command | Description |
|--------|-------------|
| `npm run dev` | Development server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |

## Deploy (Linux server)

Optional scripts live under `scripts/`. Copy `scripts/env.production.example` to your server env and see `scripts/setup-server.sh`, `scripts/deploy-all.sh`, and the Nginx template in `scripts/nginx/`.

## Environment

Do not commit `.env` or `.env.local`. Use local env files only on your machine or server.
