# CLAUDE.md

## Project Overview
Regulars is a restaurant loyalty app. Patrons check in via QR code to earn "regular" status at restaurants. See docs/prd.md and docs/schema.md for full context.

## Tech Stack
- **Framework**: Next.js (App Router) + React
- **Language**: TypeScript (strict mode)
- **ORM / Access Control**: ZenStack (built on Prisma)
- **Database**: PostgreSQL — hosted on Neon (serverless)
- **API Layer**: Next.js Route Handlers
- **Auth**: Clerk
- **Component Library**: shadcn/ui (TBD vs React Aria)
- **State**: React Context + URL search params (`useContext` + `useSearchParams`)
- **Linting / Formatting**: ESLint + Prettier

## Folder Structure
Feature-based. Group by domain, not by type.
```
app/
  (auth)/
  restaurants/
  check-ins/
  profile/
features/
  restaurants/
  checkIns/
  auth/
lib/
  db.ts        # Prisma/ZenStack client
  auth.ts
components/    # shared UI only
```

## Naming Conventions
- **Route/page folders**: kebab-case (matches URL — e.g. `check-ins/`, `restaurant-profile/`)
- **React component files**: PascalCase (e.g. `CheckInCard.tsx`)
- **Utility / hook files**: camelCase (e.g. `useCheckIn.ts`, `formatDate.ts`)
- **Variables / functions**: camelCase
- **Types / interfaces**: PascalCase
- **Constants**: SCREAMING_SNAKE_CASE
- **Database fields**: camelCase (as defined in docs/schema.md)

## Key Rules
- Use the App Router — no Pages Router patterns
- Prefer server components by default; add `"use client"` only when needed
- ZenStack schema is the source of truth for data shape — do not duplicate types manually
- All database access goes through the ZenStack-enhanced Prisma client
- Environment variables prefixed with `NEXT_PUBLIC_` only when truly needed on the client
