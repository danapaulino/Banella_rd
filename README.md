# BANELLA

A website for a small-batch sourdough bakery, plus a private web app for the owner.

- **Customer website:** browse the menu, read the bakery story, and find pickup details.
- **Owner app:** manage products, orders, and pickups.
- **Demo mode:** the frontend can run with no backend, using browser `localStorage`.

This project is built one feature at a time for a student learning full-stack development.

## Stack

| Part | Tools |
| --- | --- |
| Frontend | Preact, TypeScript, Vite (`frontend/`) |
| Backend | FastAPI, SQLAlchemy, Alembic, uv (`backend/`) |
| Demo mode | Browser `localStorage`, no backend |
| Development database | SQLite |
| Production database | Neon Postgres |
| Hosting | Vercel |

## Project status

The **customer website and owner app are built and run on fake data** in the browser.
There is no backend yet; the `backend/` folder is still a skeleton.

- [x] Customer site: Home, Menu, Product detail, Our story, Pickup, Contact
- [x] Owner app: login, dashboard, orders, products, inventory, schedule, settings
- [x] Demo login: `demo@example.com` / `demo1234`
- [x] Basket and checkout save orders to `localStorage`
- [x] Data survives a page refresh
- [x] Mobile layouts
- [x] Deployed to Vercel: <https://banella-rd.vercel.app>
- [ ] `design.pen` is not in the repository yet; `DESIGN.md` is the visual source
- [ ] Backend features and real persistence

`DESIGN.md` is the source of truth for colors, fonts, and layout.

## Requirements

- Node.js LTS and npm
- uv (for Python)

## Setup

```bash
npm run setup
```

This installs the root tools, the frontend packages, and the backend packages.

## How to run it

Demo mode (frontend only, no backend):

```bash
make demo
```

If `make` is not installed, use `npm run demo` instead.

Open http://localhost:5173.

Owner app: open http://localhost:5173/#/admin and sign in with
`demo@example.com` / `demo1234`.

Full development (backend and frontend together):

```bash
make dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/health

## Checks

```bash
make lint
make test
make build
```

On Windows without `make`, the same commands work as `npm run lint`,
`npm run test`, and `npm run build`.

## Deployment

Live site: <https://banella-rd.vercel.app>

- Vercel project: `banella-rd` (production deploys come from `.vercel` link info, which is git-ignored).
- `vercel.json` at the repository root sets the install command, build command, and `frontend/dist` as the output folder.
- The site uses hash routing, so it needs no SPA rewrite rule.
- `.vercelignore` keeps the backend, secrets, and `node_modules` out of the upload.

Deploy by hand:

```bash
vercel --prod
```

## Environment variables

Copy `.env.example` to `.env` and fill in your own values. Never commit real secrets.

- `DATABASE_URL` is the pooled Neon Postgres URL, used by the app at runtime.
- `DATABASE_URL_UNPOOLED` is the direct URL, used by Alembic migrations.
- `VITE_API_URL` is the backend address the frontend calls.

`neon deploy` writes the real Neon values to `.env.local`, which is git-ignored.

## Project layout

```
frontend/   Preact + TypeScript + Vite
backend/    FastAPI + SQLAlchemy + Alembic (uv)
DESIGN.md   Brand, color, and typography rules
AGENTS.md   Instructions for AI coding agents
neon.ts     Neon service configuration
```

## Database

- Development uses SQLite at `backend/dev.db`, created automatically on first use.
- Production uses Neon Postgres.
- Migrations use Alembic with the unpooled connection string.

The backend uses the pure-Python `pg8000` driver so it installs on every platform,
including Windows on ARM.
