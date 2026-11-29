# Atelier

Storefront for "Atelier", a fashion eCommerce site. Built with Next.js 16 (App Router), TypeScript, Tailwind 4, Drizzle ORM on Neon Postgres, and Better Auth.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in:
   - `DATABASE_URL`: Neon Postgres connection string
   - `BETTER_AUTH_SECRET`: generate one with `npx auth secret`
   - `BETTER_AUTH_URL`: the app's base URL

3. Create the schema and load the sample catalogue:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

| Script                  | What it does                                                   |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Dev server (Turbopack)                                         |
| `npm run build`         | Production build                                               |
| `npm run start`         | Serve the production build                                     |
| `npm run lint`          | ESLint                                                         |
| `npm run db:generate`   | Generate SQL migrations into `./drizzle` (drizzle-kit)         |
| `npm run db:migrate`    | Apply migrations                                               |
| `npm run db:push`       | Push the schema directly (prototyping)                         |
| `npm run db:studio`     | Open Drizzle Studio                                            |
| `npm run db:seed`       | Seed the catalogue (idempotent)                                |
| `npm run auth:generate` | Regenerate the Better Auth tables in `src/lib/db/auth-schema.ts` |

Type-check with `npx tsc --noEmit` (run `dev` or `build` once first so `.next/types` exists).

## Important

- **`npm run build` needs the database.** The home page's catalogue queries are prerendered, so the build needs a reachable, migrated and seeded database, plus the variables above. This applies to CI and deploys too.
- **`npm run db:seed` overwrites catalogue prices and stock.** Only run it against development databases.
