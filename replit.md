# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Internal Inventory Dashboard (practice scaffold)

A learning starter living inside `artifacts/api-server`:

- `src/data/inventory.ts` — hardcoded inventory items (id, name, stock, priority).
- `src/routes/inventory.ts` — `GET /api/inventory` with intentionally basic
  filtering. Look for `// TODO` markers to extend it (priority validation,
  `minStock`, `search`, pagination).
- `src/routes/notify.ts` — `POST /api/notify` simulating a call to another
  internal tool. Intentionally weak validation / error handling — `// TODO`
  markers describe the integration work to add.
- `src/routes/dashboard.ts` — serves a simple HTML/JS dashboard at
  `/dashboard` that lists items, filters by priority, and triggers notifications.

Both `/api` and `/dashboard` are exposed by the same Express service
(`artifact.toml` `paths = ["/api", "/dashboard"]`).

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
