# BANELLA

A website for a home sourdough bakery, plus a private web app for the owner.

- **Customer website:** browse the menu, read the bakery story, and place a pickup order.
- **Owner app:** manage products, orders, inventory, pickups, and settings.

This project is built one feature at a time for a student learning full-stack development.

## Stack

| Part | Tools |
| --- | --- |
| Frontend | Preact, TypeScript, Vite (`frontend/`) |
| Backend | FastAPI, SQLAlchemy, Alembic, uv (`backend/`) |
| Development database | SQLite |
| Production database | Neon Postgres |
| Hosting | Vercel (frontend and backend in one project) |

## Project status

The **whole app runs on the real API and Neon Postgres**. Orders placed in the
browser are saved in the database and show up in the owner app.

- [x] Customer site: Home, Menu, Product detail, Our story, Pickup, Contact
- [x] Owner app: login, dashboard, orders, products, inventory, schedule, settings
- [x] Owner login: `demo@example.com` / `demo1234`
- [x] Basket and checkout save orders through the API
- [x] Mobile layouts
- [x] Customer site in Spanish and English; owner app always in Spanish
- [x] Bakery address and phone are hidden on the customer site for now; email is shown instead. The fields stay in owner Settings so they can come back later.
- [x] Contact page also hides the sample email and opening days until the owner adds real details.
- [x] Product photos: the owner picks one in the product form
- [x] Deployed to Vercel: <https://banella-rd.vercel.app>
- [x] Backend API: products, orders, inventory, pickup slots, settings, owner login
- [x] Neon Postgres: tables migrated and seeded with demo data
- [x] Frontend loads and saves everything through the API
- [ ] `design.pen` is not in the repository yet; `DESIGN.md` is the visual source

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

The app needs the API, so start both parts together:

```bash
make dev
```

If `make` is not installed, use `npm run dev` instead.

On the first run, create the tables and add the demo data:

```bash
make migrate
make seed-local
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/health

Vite forwards `/api` to `http://127.0.0.1:8000`, so the browser talks to the API
without any CORS setup. Set `VITE_API_URL` only when the API lives somewhere else.

Owner app: open http://localhost:5173/#/admin and sign in with
`demo@example.com` / `demo1234`.

## Languages

- Customers pick **ES** or **EN** with the switch in the header. The choice is
  saved in the browser.
- Spanish is the default for customers.
- The owner app is always in Spanish. The customer switch does not change it.
- The demo data (products, inventory, settings, and order notes) is in Spanish too.
- All interface text lives in `frontend/src/lib/i18n.ts`.
- Text typed by the owner (product names, descriptions, settings) is shown as
  written. It is not translated.

To add a new label, add the key to both `en` and `es` in
`frontend/src/lib/i18n.ts`, then call `t("your.key")` in the component.

## Product photos

- The owner adds a photo in **Productos → Editar/Añadir producto**.
- The browser resizes the file to at most 1000 px and turns it into a JPEG
  before sending it, so the request stays small.
- The photo is saved in the `image` column of `products` as a data URL.
  A product without a photo keeps the drawn bread artwork.
- Customers see the photo on the menu card, product page, and in the basket.
- `image` is a text column, so no extra storage service is needed. If the
  bakery grows a lot of photos, move them to Vercel Blob later.

## Checks

```bash
make lint
make test
make build
```

On Windows without `make`, the same commands work as `npm run lint`,
`npm run test`, and `npm run build`.

## API

The API is live at <https://banella-rd.vercel.app/api>. The interactive API docs
run locally at <http://localhost:8000/docs>.

| Method | Path | Who |
| --- | --- | --- |
| `GET` | `/api/health` | anyone |
| `GET` | `/api/db` | anyone, returns everything at once |
| `GET` | `/api/products`, `/api/products/{id}` | anyone |
| `POST` `PATCH` `DELETE` | `/api/products` | owner only |
| `GET` | `/api/orders`, `/api/orders/{id}` | anyone |
| `POST` | `/api/orders` | anyone (checkout) |
| `PATCH` `DELETE` | `/api/orders/{id}` | owner only |
| `GET` | `/api/inventory` | anyone |
| `POST` `PATCH` `DELETE` | `/api/inventory`, `/api/inventory/{id}` | owner only |
| `POST` | `/api/inventory/{id}/adjust` | owner only |
| `GET` | `/api/slots` | anyone |
| `PATCH` | `/api/slots/{id}` | owner only |
| `GET` | `/api/settings` | anyone |
| `PATCH` | `/api/settings` | owner only |
| `POST` | `/api/auth/login` | anyone with the owner password |
| `GET` | `/api/auth/me` | owner only |
| `POST` | `/api/admin/reset` | owner only |

"Owner only" means the request needs `Authorization: Bearer <token>`, where the
token comes from `/api/auth/login`.

Prices are always read from the database, so a customer cannot send their own
price. All prices are in Dominican pesos (DOP) and are shown as `RD$`.
Placing an order also lowers the product stock and books a pickup slot.

## Deployment

Live site: <https://banella-rd.vercel.app>

One Vercel project serves two services, set up in `vercel.json`:

- `backend` (FastAPI, `backend/`) answers every `/api/*` request.
- `frontend` (Vite, `frontend/`) answers everything else.
- Both share one domain, so the frontend can call `/api` with no CORS setup.

The site uses hash routing, so it needs no SPA rewrite rule.
`.vercelignore` keeps secrets, `node_modules`, and `.venv` out of the upload.

Deploy by hand:

```bash
vercel --prod
```

## Environment variables

Copy `.env.example` to `.env` and fill in your own values. Never commit real secrets.

Database:

- `DATABASE_URL` is the pooled Neon Postgres URL, used by the app at runtime.
- `DATABASE_URL_UNPOOLED` is the direct URL, used by Alembic migrations.

Owner login:

- `ADMIN_EMAIL` and `ADMIN_PASSWORD` default to `demo@example.com` / `demo1234`.
- `AUTH_SECRET` signs the login token. Always set a real value in production.
- `AUTH_TOKEN_TTL_SECONDS` is how long a sign-in lasts (default 12 hours).
- `CORS_ORIGINS` is a comma separated list of allowed browser origins.

Frontend:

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

- Development uses SQLite at `backend/dev.db`.
- Production uses Neon Postgres.
- Migrations use Alembic with the unpooled connection string.

Create or update the tables:

```bash
make migrate
```

Fill the database with the demo bakery data:

```bash
make seed        # uses the database in .env.local (Neon)
make seed-local  # uses the local SQLite file
```

Seeding deletes the existing rows first, so it is safe to run more than once.

The backend uses the pure-Python `pg8000` driver so it installs on every platform,
including Windows on ARM. Neon requires an encrypted connection, so `app/db.py`
builds an SSL context for Postgres and drops the libpq-only URL flags.
