# NEXURA — Enterprise OS & Company Platform

NEXURA is a Tokyo-based international AI & software development company. This
repository contains two things:

1. **The company introduction website** — a polished, production-ready marketing
   site (Next.js) presenting the company, its services, portfolio, and careers.
2. **The Enterprise OS platform foundation** — a multi-tenant back-end (NestJS +
   PostgreSQL) implementing identity, companies/tenancy, RBAC, and audit logging
   (Roadmap **Phase 1**), designed to grow into the full integrated platform
   (projects, CRM, finance, HR, documents, chat, notifications).

---

## Monorepo layout

```
.
├── apps/
│   ├── web/          # Next.js 15 marketing website (App Router, Tailwind)
│   └── api/          # NestJS 11 API + Prisma (PostgreSQL)
├── docker-compose.yml
├── .env.example
└── README.md
```

Managed with npm **workspaces**. Root scripts proxy into each app.

---

## Tech stack

| Layer         | Technology                                             |
| ------------- | ------------------------------------------------------ |
| Frontend      | Next.js 15, React 19, TypeScript, Tailwind CSS         |
| Backend       | NestJS 11 (modular), TypeScript                         |
| Database      | PostgreSQL 16 + Prisma ORM                              |
| Auth          | JWT (access tokens), Passport, bcrypt password hashing  |
| Authorization | RBAC — roles & permissions assigned via memberships     |
| API docs      | OpenAPI / Swagger (`/api/docs`)                         |
| Infra         | Docker Compose (Postgres, Redis, Adminer)              |

---

## Prerequisites

- **Node.js 20+** and npm 10+
- **Docker** (optional, for the local database) — or a local PostgreSQL instance

---

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the company website

```bash
npm run dev:web
```

The site is available at **http://localhost:3000**. It is fully static and needs
no back-end to run.

Pages: Home, About, Services (+ AI Development, Software Development), Portfolio,
Careers, Contact, Privacy Policy, Terms of Service.

### 3. Run the platform API

Start infrastructure (PostgreSQL, Redis, Adminer):

```bash
cp .env.example .env
docker compose up -d db redis
```

Configure and prepare the API:

```bash
cp apps/api/.env.example apps/api/.env   # then edit if needed
npm run db:generate      # generate Prisma client
npm run db:migrate       # create the schema (dev migration)
npm run db:seed          # seed roles, permissions, demo tenant & users
npm run dev:api          # start the API
```

The API runs at **http://localhost:4000/api** with Swagger docs at
**http://localhost:4000/api/docs**.

---

## Seed accounts

After `npm run db:seed`:

| Role        | Email                   | Password       |
| ----------- | ----------------------- | -------------- |
| Super Admin | `admin@nexura.jp`       | `ChangeMe123!` |
| Project Mgr | `pm@nexura.jp`          | `Password123!` |
| Developer   | `dev@nexura.jp`         | `Password123!` |
| Customer    | `client@acme.example`   | `Password123!` |

Log in via `POST /api/auth/login` to receive a JWT, then send it as
`Authorization: Bearer <token>`.

---

## API overview (Phase 1)

| Method & path                | Auth        | Description                              |
| ---------------------------- | ----------- | --------------------------------------- |
| `GET  /api/health`           | public      | Service health check                    |
| `POST /api/auth/register`    | public      | Register a developer account            |
| `POST /api/auth/login`       | public      | Authenticate, returns JWT               |
| `GET  /api/auth/me`          | bearer      | Current user + memberships              |
| `GET  /api/users/me/profile` | bearer      | Get my full profile                     |
| `PATCH /api/users/me/profile`| bearer      | Update my profile                       |
| `GET  /api/users`            | admin / HR  | List users                              |
| `PATCH /api/users/:id/status`| admin / HR  | Approve / suspend a user                |
| `POST /api/organizations`    | super-admin | Create an organization                  |
| `GET  /api/organizations`    | super-admin | List organizations                      |
| `POST /api/companies`        | super-admin | Create a company (tenant) + roles       |
| `GET  /api/companies`        | bearer      | List companies I can access             |
| `GET  /api/companies/:id`    | bearer      | Get a company I'm a member of           |
| `GET  /api/audit?companyId=` | owner/admin | Company audit log                       |

---

## Deploying to Vercel

The **website** (`apps/web`) is a static/SSG Next.js app and deploys to Vercel
with no back-end required (the contact form is client-side).

1. Push this repository to GitHub (already configured for
   `github.com/codexola/NEXURA`).
2. In Vercel, **Import Project** → select the `NEXURA` repo.
3. Set **Root Directory** to `apps/web`. Vercel auto-detects Next.js and, because
   this is an npm workspaces monorepo, installs from the repo root automatically.
4. (Optional) Add env var `NEXT_PUBLIC_API_URL` pointing at your deployed API.
5. Deploy. Framework preset: **Next.js**, Build: `next build`, Output: `.next`.

> Because Root Directory is `apps/web`, no root-level `vercel.json` is needed.

### Deploying the API

The NestJS API is a long-running Node server, best hosted on a platform such as
**Railway**, **Render**, **Fly.io**, or a container host (a `Dockerfile` is
provided in `apps/api`). Provision a **PostgreSQL** database, set `DATABASE_URL`
and `JWT_SECRET`, then run `prisma migrate deploy` on boot (the Dockerfile does
this automatically). Point the website's `NEXT_PUBLIC_API_URL` at the API URL.

## Architecture notes

- **Multi-tenancy.** `Organization → Company (tenant) → everything`. Every
  tenant-scoped record carries a `companyId`, and access is filtered by the
  caller's memberships so one company can never read another's data.
- **RBAC.** Users have one global identity. Access is granted through
  `Membership` records that bind a user to a company with a `Role`; roles hold
  `Permission`s (`resource:action`). Super admins bypass checks. Guards:
  `JwtAuthGuard` (global, opt out with `@Public()`) and `RolesGuard`
  (`@Roles(...)`).
- **Auditability.** Sensitive actions (login, create, permission/role changes,
  invoice paid, wallet update) are recorded in `AuditLog`.
- **Data model.** The Prisma schema already models projects, milestones, tasks,
  CRM customers, channels/messages, documents, invoices/payments, contracts, and
  notifications so later phases can be built without migrations churn.

---

## Development roadmap

- **Phase 1 (implemented):** authentication, organizations, companies, users,
  roles & permissions, audit logs.
- **Phase 2:** developer & customer portals, project management (Kanban,
  sprints, milestones), chat, notifications.
- **Phase 3:** finance, invoicing & payment tracking, document management.
- **Phase 4:** AI features (developer matching, estimation, doc search),
  analytics dashboards, workflow automation, GitHub/Slack/payment integrations.

---

## Useful scripts

| Command                | What it does                             |
| ---------------------- | ---------------------------------------- |
| `npm run dev:web`      | Start the website (port 3000)            |
| `npm run dev:api`      | Start the API in watch mode (port 4000)  |
| `npm run build`        | Build API then web                       |
| `npm run db:generate`  | Generate the Prisma client               |
| `npm run db:migrate`   | Run a dev migration                      |
| `npm run db:seed`      | Seed demo data                           |

---

## Image credits

Photography on the website is sourced from [Unsplash](https://unsplash.com)
under the Unsplash License and stored in `apps/web/public/images`.

© NEXURA K.K. (株式会社ネクサラ). All rights reserved.
