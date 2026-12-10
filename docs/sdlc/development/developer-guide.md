# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `1f7e201` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
studentms is a generated scaffold for a student assignment-submission app, split into two independently runnable pieces in one repo: a React 19 + Vite SPA (frontend/) whose screens were approved against seeded sample data and have not yet been wired to a real API, and a FastAPI 0.115 service (backend/) that currently only implements a health check and a bcrypt/JWT-based auth flow (login + me), with every other route a typed 'not implemented' stub generated from the approved API spec. The backend uses SQLAlchemy models with Alembic migrations (run automatically on startup) and defaults to a local SQLite file so it runs with no external database, while the approved production stack is PostgreSQL 16 on AWS; a docker-compose.yml provides Postgres and Redis services for local parity with that target architecture.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for the Vite/React 19 frontend)
- Python 3.12 (matches backend/Dockerfile)
- pip
- Docker and Docker Compose (optional, for docker-compose.yml's Postgres/Redis services)
- PostgreSQL 16 (required to run backend's pytest suite per TESTING.md)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. git clone the repository and cd into it
2. cd frontend && npm install
3. cd backend && pip install -r requirements.txt
4. (optional) copy .env.example to .env and adjust values such as DATABASE_URL, ALLOWED_ORIGINS, VITE_API_BASE_URL, VITE_API_PROJECT_ID as needed
5. (optional) docker compose up -d to start Postgres (db) and Redis (redis-queue) if you want to run against Postgres instead of the default SQLite file
6. From backend/, run uvicorn app.main:app --reload to start the API (it applies Alembic migrations and seeds initial users on startup)
7. From frontend/, run npm run dev to start the SPA (it points at http://localhost:8000 by default via VITE_API_BASE_URL)
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| backend dev server | `uvicorn app.main:app --reload` | Runs the FastAPI app from backend/; applies migrations and seeds users on startup. |
| frontend dev server | `npm run dev` | Starts the Vite dev server for the React SPA from frontend/. |
| frontend build | `npm run build` | Bundles the app with Vite; does not run TypeScript typechecking. |
| frontend preview | `npm run preview` | Serves the production build locally. |
| frontend typecheck | `npm run typecheck` | Runs tsc --noEmit over the frontend source. |
| backend ruff check | `ruff check .` | Lints the backend Python code. |
| backend ruff format | `ruff format .` | Formats the backend Python code. |
| generate API client | `npm run gen:api` | Exports the backend's OpenAPI schema and regenerates frontend/src/api/schema.ts via openapi-typescript. |
| docker compose | `docker compose up -d` | Starts Postgres (db) and Redis (redis-queue) containers with health checks, per docker-compose.yml. |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `frontend/` | React 19 + Vite SPA; approved screens run on seeded sample data. |
| `frontend/src` | Application source: blocks/components, lib (api client, UI, icons), styles, entry point main.tsx. |
| `frontend/e2e` | Playwright acceptance test specs and support fixtures. |
| `backend/` | FastAPI service: entrypoint, models, schemas, auth, migrations. |
| `backend/app` | Application package: main.py (entrypoint/lifespan), models.py, schemas.py, auth.py, database.py, services.py, seed.py, routers/. |
| `backend/alembic` | Alembic migration environment and versioned schema migrations, applied automatically at startup. |
| `backend/tests` | Pytest unit and integration tests (auth, health). |
| `backend/scripts` | Utility scripts: export_openapi.py (OpenAPI export for the frontend client generator), smoke.py. |
| `.devcontainer/` | VS Code devcontainer configuration. |
| `docker-compose.yml` | Local Postgres and Redis services with health checks, matching the approved architecture. |
| `README.md / TESTING.md` | Top-level run instructions and test-case/report documentation. |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend Pydantic models extend a shared ApiModel base so API JSON uses camelCase field names (app/api_model.py).
- One SQLAlchemy model class per entity in the approved data model (app/models.py).
- One FastAPI router per architecture component that owns endpoints; unimplemented routes return a typed StubResponse rather than raising, keeping the OpenAPI doc and service startable (app/main.py, app/schemas.py).
- Database schema is managed entirely through Alembic migrations (alembic/versions/), never via create_all; the app runs migrations at startup via a lifespan hook.
- Sessions/dependencies are request-scoped (get_db yields one Session per request and always closes it).
- Frontend API calls go exclusively through the generated client in src/api/client.ts (from npm run gen:api), not raw fetch.
- Frontend session token is stored in localStorage and sent as a bearer token on authenticated calls (frontend/src/lib/api.ts).
- Test and build reports are written to fixed reports/ (JUnit XML) and coverage/ folders for both frontend and backend, consumed by the platform's dashboards.
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `npm run test` | Runs Vitest component tests located beside the components they cover. |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright acceptance tests from frontend/e2e; boots backend and frontend locally unless E2E_BASE_URL is set. |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app. |
| backend tests | `pytest` | Runs backend unit and integration tests; requires PostgreSQL per TESTING.md. |
| backend lint | `ruff check .` | Lints backend Python source with Ruff. |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| backend pytest fails or cannot connect to a database | Backend tests require PostgreSQL (see TESTING.md); start it with docker compose up -d (the db service) and ensure DATABASE_URL points at it. |
| Frontend requests are blocked by CORS | Set ALLOWED_ORIGINS on the backend to include the frontend's origin (defaults to http://localhost:5173/127.0.0.1:5173 in development). |
| App fails to start with 'alembic.ini is missing' | Ensure alembic.ini and the alembic/ directory are present beside backend/app (the Dockerfile copies both into the image; don't remove them from a local checkout). |
| npm run build succeeds but deployment/typecheck fails | npm run build does not typecheck; run npm run typecheck (tsc --noEmit) to catch type errors before shipping. |
| Frontend can't reach the API in dev | Confirm the backend is running on http://localhost:8000 (the default VITE_API_BASE_URL fallback) or set VITE_API_BASE_URL explicitly. |
<!-- sdlc:auto:end troubleshooting -->
