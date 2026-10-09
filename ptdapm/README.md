# HRMS — Human Resource Management System

Monorepo for the HRMS project built with Node.js + npm workspaces, Turborepo, Express (backend), and React/Vite (frontend).

## Prerequisites

- [Node.js](https://nodejs.org) v24+ (comes with npm)
- [Docker](https://docs.docker.com/get-docker/) (for PostgreSQL)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL
docker compose up -d

# 3. Copy environment variables
cp .env.example .env
# Edit .env if needed. If your Postgres runs on another host/port
# (e.g. a docker container mapped to 5433), change DATABASE_URL:
#   DATABASE_URL=postgres://user:password@localhost:5433/hrms

# 4. Push database schema & seed data
npm run db:push -w @hrms/backend
npm run seed -w @hrms/backend

# 5. Start all apps in dev mode
npm run dev
```

Backend runs at `http://localhost:3000`, frontend at `http://localhost:5173`.

## Project Structure

```
apps/
  backend/          @hrms/backend    — Express 5 REST API (runs on Node via tsx in dev, tsup bundle in prod)
  frontend/         @hrms/frontend   — React + Vite SPA
packages/
  shared/           @hrms/shared     — Validators, types, constants (shared between apps)
  env/              @hrms/env        — Environment variable validation
docs/                                — Architecture docs, dev assignments, conventions
```

## Available Commands

### Root (runs across all workspaces via Turborepo)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in dev mode (hot reload) |
| `npm run build` | Build all apps and packages |
| `npm run type-check` | Run `tsc --noEmit` across all workspaces |
| `npm run lint` | Run Biome linter across all workspaces |

To target a specific workspace, use `-w` (or run the command inside that app's folder):

```bash
npm run dev -w @hrms/backend
npm run type-check -w @hrms/frontend
```

### Backend (`apps/backend`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload (`tsx watch`) |
| `npm run build` | Bundle for production into `dist/server.js` (tsup) |
| `npm start` | Run the production bundle with Node |
| `npm run type-check` | TypeScript type checking |
| `npm run lint` | Biome lint |
| `npm test` | Run all tests (Vitest + Supertest, needs the database) |

**Database (Drizzle)**

| Command | Description |
|---------|-------------|
| `npm run db:push` | Push schema changes to database (dev) |
| `npm run db:generate` | Generate SQL migration files |
| `npm run db:migrate` | Run pending migrations |
| `npm run db:studio` | Open Drizzle Studio (database GUI) |

**Seed Data**

| Command | Description |
|---------|-------------|
| `npm run seed` | Seed all demo data (roles, users, config, org units, employees, training) |
| `npm run seed:roles` | Seed roles only |
| `npm run seed:users` | Seed users only |

Test accounts after seeding:

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| tccb_user | tccb1234 | TCCB |
| tckt_user | tckt1234 | TCKT |
| employee_user | employee1234 | EMPLOYEE |

### Frontend (`apps/frontend`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type check + production build |
| `npm run type-check` | TypeScript type checking |
| `npm run lint` | Biome lint |
| `npm run preview` | Preview production build locally |

### Docker

| Command | Description |
|---------|-------------|
| `docker compose up -d` | Start PostgreSQL |
| `docker compose down` | Stop PostgreSQL |
| `docker compose down -v` | Stop + delete database volume |

## Environment Variables

Copy `.env.example` to `.env` at the repo root. All backend scripts read from this file automatically.

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgres://user:password@localhost:5432/hrms` | PostgreSQL connection string. Change the port here if your Postgres container is mapped to a different host port (e.g. `5433`) |
| `BETTER_AUTH_SECRET` | — | Secret for auth session signing (min 32 chars) |
| `BETTER_AUTH_URL` | `http://localhost:3000` | Backend URL for better-auth |
| `FRONTEND_URL` | `http://localhost:5173` | Frontend URL for CORS |
| `PORT` | `3000` | Backend server port |

## Documentation

See `docs/` for detailed architecture and developer guides:

- `conventions.md` — Coding conventions, API response format, error handling, project structure
- `project-plan.md` — Phasing, git workflow, dependency graph
- `dev-{1..4}-*.md` — Per-developer module assignments and use case references
