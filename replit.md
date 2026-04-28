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

## Artifacts

### Golden Synergy (artifacts/golden-synergy)
- Full landing page for Golden Synergy by CannonBalm Australia
- Dark/gold premium aesthetic — Lora serif headings, DM Sans body, #0A0A0A background, #C9A96E gold
- All sections: hero, product pathways (Calm Focus, High Gear, Sleep Easy), how it works, formula transparency, pricing, founding privileges, what to expect, founder's note, application form
- 8-step application form with validation — submits to `/api/applications` and saves to database
- Framer Motion scroll-triggered animations throughout

### API Server (artifacts/api-server)
- Express 5 REST API at `/api`
- Routes: `GET/POST /api/applications`, `GET /api/healthz`

## Database Schema

### applications
All 8-step founding member application fields stored in PostgreSQL:
- Personal details (firstName, lastName, email, mobile, country)
- Role description, goals (wantHelpWith array)
- Baseline scores (stress/focus/memory/fatigue/sleep — 0-10 integers)
- Pathway interest (array), pathway fit reason
- Continuation likelihood, motivation type, monthly spend
- Health suitability fields (meds, conditions, pregnancy booleans)
- Commitment + desired change
- submittedAt timestamp

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec (also patches lib/api-zod/src/index.ts)
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Notes

- The `lib/api-spec/package.json` codegen script patches `lib/api-zod/src/index.ts` after orval runs to resolve a naming collision between Zod schema and TypeScript interface exports.
- Orval config: `schemas` option removed from zod output to avoid duplicate type generation.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
