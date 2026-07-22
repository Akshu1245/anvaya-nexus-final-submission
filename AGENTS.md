# AGENTS.md

## Cursor Cloud specific instructions

ANVAYA NEXUS is a self-contained synthetic-data prototype: a Flask backend API + React/Vite
frontend + an embedded SQLite database. There are no external services (no separate DB server,
cache, queue, or third-party API); optional LLM and Zoho Catalyst integrations are off by default.
Standard commands live in `README.md`, root `package.json`, and `frontend/package.json`; the notes
below only cover non-obvious, environment-specific gotchas.

### Python / venv (important)

- Only Python 3.12 is available on the VM (the project nominally targets 3.11; 3.12 works fine for
  the pinned deps). The one-time system package `python3.12-venv` is required to create a venv and is
  already installed in this environment.
- A virtualenv at `.venv` is used because the npm scripts invoke a bare `python` (e.g.
  `dev:backend`, `test:backend`, `seed:*`), and there is no system `python` on PATH — only `python3`.
  You MUST activate the venv before running any `npm run` script that shells out to Python:
  `source .venv/bin/activate` (then `python` resolves to `.venv/bin/python`).
- The update script refreshes `.venv` and node deps on startup; it does NOT seed the database.

### Database seeding (required before the app returns data)

- The SQLite file `anvaya_local.db` is gitignored. Seed it before running the app / backend tests:
  `python -m scripts.seed_data --scale test --reset` (or `npm run seed:test`). Use `--scale full`
  for the larger fixture set.

### Running / config

- `.env` is gitignored; copy it from `.env.example` (`cp .env.example .env`). Development defaults
  need no secrets. Production startup deliberately fails without `ANVAYA_SESSION_SECRET`.
- `npm run dev` runs backend (Flask, `http://localhost:5000`) and frontend (Vite,
  `http://localhost:5173`) concurrently. Vite proxies `/api` -> `127.0.0.1:5000`, so use the 5173
  origin in the browser. Health check: `http://localhost:5000/api/health`.
- Local role-review login (private reviewer mode): usernames `investigator.demo`, `analyst.demo`,
  `supervisor.demo` with the synthetic password in `.env.example` (`ANVAYA_DEMO_PASSWORD`). "Open
  public demo" only works when `ANVAYA_PUBLIC_DEMO_MODE=true`.

### Testing gotcha

- `backend/tests/test_production_frontend.py` asserts `frontend/dist/index.html` exists, so it fails
  unless you run `npm --prefix frontend run build` first (CI runs it last, after the build). The rest
  of `backend/tests` and the frontend Vitest suite pass without a build.

### Known pre-existing app bug (not an environment issue)

- The "Open Case 360" button (in FIR search results / Related Cases / FIR graph) fails with
  `INVALID_PURPOSE`. The frontend `m3Api.case360()` calls `GET /api/cases/<id>/360` without the
  required `?purpose=` query param that the route reads. The Case 360 data itself works when a valid
  purpose is supplied (e.g. `?purpose=Active%20Case%20Investigation`), and the investigation-scoped
  endpoints (search, related cases, FIR graph, and the cited `brief.pdf`) all pass purpose correctly
  and work. Do not "fix" this unless asked.
