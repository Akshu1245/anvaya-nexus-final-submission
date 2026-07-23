# AGENTS.md

## Cursor Cloud specific instructions

ANVAYA NEXUS is a single product with a split codebase: a Python 3 / Flask backend (`backend/`) and a React + Vite + TypeScript frontend (`frontend/`), orchestrated by root `package.json` scripts. Data is embedded synthetic SQLite (`anvaya_local.db`); there is no external database, cache, or queue to run. Standard commands live in the root `package.json` scripts and `README.md`.

### Environment specifics (already handled by the startup update script)
- Backend Python deps are installed into a virtualenv at `/workspace/.venv`. That venv's `bin` is on `PATH` via `~/.bashrc`, which is why the bare `python` used by the npm scripts (e.g. `npm run dev:backend` runs `python -m flask ...`) resolves. If a fresh shell can't find `python`, run `export PATH="/workspace/.venv/bin:$PATH"` (or `source ~/.bashrc`).
- The codebase nominally targets Python 3.11; the VM has only Python 3.12, which works fine for install, tests, build, and run.
- `python-dotenv` is intentionally not installed, so `.env` is NOT auto-loaded. This is fine for local dev because `DevelopmentConfig` in `backend/anvaya/config.py` hardcodes safe defaults (including `DEMO_PASSWORD="ANVAYA-DEMO-ONLY-2026"`). To actually apply `.env` overrides, export the vars in the shell instead of relying on a `.env` file.

### Running / testing (non-obvious notes)
- Seed the SQLite DB before running or manually testing: `npm run seed:test` (creates/resets `anvaya_local.db`). Tests seed their own data, so seeding is only needed for `npm run dev` and manual use.
- `npm run dev` starts both services via `concurrently`: backend on `http://localhost:5000` (health: `/api/health`), frontend on `http://localhost:5173` (Vite proxies `/api` to the backend).
- Local login uses role-review credentials: username `investigator.demo` (also `analyst.demo`, `supervisor.demo`) with password `ANVAYA-DEMO-ONLY-2026` (synthetic, dev-only).
- `python -m pytest backend/tests` runs the full suite, but `backend/tests/test_production_frontend.py` FAILS unless `frontend/dist/index.html` exists — run `npm run build` first (or exclude it with `--ignore=backend/tests/test_production_frontend.py`, which is what CI's backend-only job does). CI runs that one integration test separately, after the frontend build.
- Frontend "lint" is a TypeScript type-check only: `npm --prefix frontend run lint` (`tsc -b --pretty false`); there is no ESLint.
