# BakeryInsight

A login page for FGF BakeryInsight — smart bakery analytics.

- **Frontend:** React + TypeScript + Vite
- **Backend:** Node.js + Express (JWT auth)
- **Credentials:** a single email/password pair stored in `backend/.env`

## Project layout

```
brandInsight/
├── backend/     Express API (login + JWT)
│   ├── server.js
│   ├── .env           # real credentials (git-ignored)
│   └── .env.example   # template
└── frontend/    Vite + React login UI
    └── src/
```

## Run it

You need **two terminals**.

### 1. Backend

```bash
cd backend
npm install          # first time only
npm run dev          # starts on http://localhost:4000
```

Credentials live in `backend/.env`:

```
AUTH_EMAIL=Adam.Levere@fgfbrands.com
AUTH_PASSWORD=BakeryInsight2026!
```

Change these to whatever you want.

### 2. Frontend

```bash
cd frontend
npm install          # first time only
npm run dev          # starts on http://localhost:5173
```

Open **http://localhost:5173** and sign in with the credentials above.
The Vite dev server proxies `/api/*` to the backend automatically.

## API

| Method | Route         | Purpose                                  |
|--------|---------------|------------------------------------------|
| GET    | `/api/health` | Health check                             |
| POST   | `/api/login`  | `{ email, password }` → `{ token, user }`|
| GET    | `/api/me`     | Verify token (send `Authorization: Bearer <token>`) |

On success the token is stored in `localStorage` (or `sessionStorage` if
"Remember me" is unchecked). The follow-up/dashboard page can read it from there
and call protected routes with the `Authorization: Bearer <token>` header.
