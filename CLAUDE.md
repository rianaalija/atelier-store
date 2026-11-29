# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project status

Early-stage eCommerce storefront ("Atelier"): Next.js 16 (App Router, `src/`), TypeScript, Tailwind 4, Better Auth, Drizzle ORM, Neon Postgres. There is a home page (`src/app/page.tsx` + `src/components/home/*`), product pages (`/products/[slug]`), collection pages (`/collections/[slug]`), a New Arrivals listing (`/new-in`), a Women category page (`/women`), a shared header/footer in `layout.tsx`, and a design-system specimen at `/design-system`. The catalogue (products, categories, stock, collections) lives in Postgres. There are no carts, orders, other category pages (only Women), auth UI or tests yet.

Next.js 16 differs from older versions (see AGENTS.md above). Check `node_modules/next/dist/docs/` before relying on remembered Next APIs. `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`, which changes caching and prerender behavior for pages and GET route handlers.

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build; needs a reachable, migrated and seeded DB (see below)
npm run lint           # ESLint 9 flat config
npx tsc --noEmit       # type-check (needs .next/types; run dev or build once first)

npm run auth:generate  # Better Auth CLI (`auth` package): writes src/lib/db/auth-schema.ts
npm run db:generate    # drizzle-kit: generate SQL migrations into ./drizzle
npm run db:migrate     # apply migrations
npm run db:push        # push schema directly (prototyping)
npm run db:studio      # Drizzle Studio
npm run db:seed        # idempotent catalogue seed; OVERWRITES prices/stock, so use on dev DBs only
```

There is no test runner configured.

## Environment

Copy `.env.example` to `.env.local`: `DATABASE_URL` (Neon), `BETTER_AUTH_SECRET` (`npx auth secret`), `BETTER_AUTH_URL`. `drizzle.config.ts` and `src/lib/db/seed.ts` load env through `@next/env` in development mode (`.env.development*`, `.env.local`, `.env`). They switch to production files only when `NODE_ENV=production`, so set that explicitly in CI/deploy migrate jobs. The Better Auth CLI also reads `.env.local`, so one file serves Next, drizzle-kit and the auth CLI. `src/lib/auth.ts` throws at runtime in production (not during `next build`) if `BETTER_AUTH_URL` is missing.

`src/lib/db/index.ts` throws at import time if `DATABASE_URL` is missing. Anything importing `@/lib/db` or `@/lib/auth`, including the auth route during `next build`, fails without it. Because the home page's catalogue queries are prerendered (`'use cache'`), `next build` also needs the DB to be reachable, migrated and seeded. CI and deploys need all of this at build time. Only the root `.env*` files are read; a `.env` inside `src/` is ignored.

## Architecture

- **Auth request path:** `src/app/api/auth/[...all]/route.ts` (`toNextJsHandler(auth)`) → `src/lib/auth.ts` (`betterAuth` + Drizzle adapter, `provider: "pg"`) → `src/lib/db/index.ts` (Drizzle over `drizzle-orm/neon-http`) → Neon.
- **Plugins:** `nextCookies()` must remain the last entry in `plugins`.
- **Sign-in methods:** none are enabled yet. Add `emailAndPassword` or `socialProviders` in `auth.ts` when building auth flows.
- **Client:** `src/lib/auth-client.ts` exports a React `authClient` with no `baseURL`, so it calls same-origin `/api/auth`.
- **Schema:** `src/lib/db/schema.ts` is the single schema entry point. drizzle-kit reads it, and `db/index.ts` passes it to `drizzle()`. The Better Auth adapter resolves its tables from that same schema (no `schema` option in `auth.ts`). Workflow for auth tables:
  1. `npm run auth:generate`
  2. Add `export * from "./auth-schema";` to `schema.ts`.
  3. `npm run db:generate && npm run db:migrate`

  Put app tables in `schema.ts` or in files re-exported from it. Don't hand-edit `auth-schema.ts`; regenerate it after changing the Better Auth config or plugins.

- **Catalogue:** `categories 1──< products 1──1 product_stock` and `collections >──< products` via `collection_products` (composite PK, `position` orders products within a collection) in `schema.ts`.
  - Prices are integer cents.
  - Slugs are unique and used in URLs and for seed upserts.
  - A product without a stock row counts as sold out.
  - `src/lib/catalog.ts` (`server-only`) holds the view types (`Product`, `Category`), `formatPrice` and the read queries (`getNewArrivals`, `getHomeCategories`, plus `getProductBySlug` → `ProductDetail` with the nullable `products.description`, and `getProductSlugs` for `generateStaticParams`; `getCategoryBySlug` → `CategoryDetail` with products newest first (used by `/women`); for collections `getFeaturedCollections` → `CollectionSummary[]` (featured, by `sort_order`), `getCollectionBySlug` → `CollectionDetail` with products in `position` then name order, and `getCollectionSlugs`). The queries use `'use cache'` + `cacheLife('minutes')` + `cacheTag('catalog')`. Callers are async server components.
  - **Invalidating after writes:** use `updateTag('catalog')` in Server Actions only, because it throws in Route Handlers. Use `revalidateTag('catalog', ...)` in Route Handlers and webhooks. The seed runs outside Next and can't invalidate the cache, so the data refreshes on the `minutes` profile.
  - **Freshness:** the `minutes` profile can serve stock that is up to ~5 min old. Never use these cached queries for cart or checkout stock checks.
  - Never value-import `catalog.ts` from the seed (`src/lib/db/seed*.ts`): `server-only` only resolves inside Next's bundler, not under `tsx`. Type imports are fine.
  - `src/lib/sample-data.ts` holds only the hero and campaign editorial images (plus the `unsplash` helper the seed uses). Featured collections come from `getFeaturedCollections`, and `/collections/[slug]` renders `getCollectionBySlug`.
  - Product images must match `images.remotePatterns` in `next.config.ts` (Unsplash, one fixed query string).
- **Transactions:** `neon-http` does not support interactive transactions. Use the `neon-serverless` (WebSocket) driver if multi-statement transactions are needed.
- **Styling:** Tailwind 4 runs through the `@tailwindcss/turbopack` loader rule in `next.config.ts` (no PostCSS config). `globals.css` does `@import "tailwindcss"`.
- **Imports:** path alias `@/*` → `./src/*`.
