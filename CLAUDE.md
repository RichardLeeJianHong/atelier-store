# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Atelier Store is an eCommerce app in its early state. The stack is wired up (Next.js 16 App Router, TypeScript, Tailwind 4, Better Auth, Drizzle ORM, Neon Postgres) and a global design system exists. The catalog (categories, products, per-size stock) lives in Postgres; there is no cart, checkout, or auth method yet. `AGENTS.md` holds Next.js-managed notes; read the bundled docs in `node_modules/next/dist/docs/` before using a Next.js API from memory.

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build; needs DATABASE_URL set (see below)
npm run lint           # ESLint (flat config, eslint-config-next)
npm run typecheck      # tsc --noEmit
npm run auth:generate  # Better Auth CLI -> writes tables to src/db/auth-schema.ts
npm run db:generate    # drizzle-kit: SQL migrations from schema into ./drizzle
npm run db:migrate     # apply migrations
npm run db:seed        # upsert the sample catalog from src/db/seed-data.ts (idempotent)
npm run db:push        # push schema without migrations (prototyping only)
npm run db:studio      # Drizzle Studio
```

No test framework is configured yet.

Environment: copy `.env.example` to `.env.local`. `drizzle.config.ts` loads `.env.local`, then `.env`. Required: `DATABASE_URL` (Neon pooled connection string), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` (Better Auth warns when missing), `NEXT_PUBLIC_APP_URL` (auth client base URL).

## Next.js config that changes defaults

- `cacheComponents: true`: data fetching is **dynamic by default**; caching is opt-in via `use cache`, `cacheLife`, `cacheTag`. Partial Prerendering is the default (static shell + streamed dynamic parts). Never add `export const runtime = ...` to a route segment; Cache Components doesn't support it.
- `partialPrefetching: true`: `<Link>` prefetches only the static parts of a route; set `prefetch={true}` to fetch more.
- Tailwind 4 runs through the `@tailwindcss/turbopack` loader in `next.config.ts`. There is no `tailwind.config` file; everything is configured in CSS.

## Data and auth

- `src/db/index.ts` exports `db`, a Drizzle client on the **Neon HTTP driver** (`drizzle-orm/neon-http`). It **does not support `db.transaction`** (it throws). Switch to the WebSocket `Pool` driver (`drizzle-orm/neon-serverless`) if interactive transactions are needed, e.g. for checkout.
- `src/db/schema.ts` is the **single schema entry point**, read by both `drizzle.config.ts` and the Better Auth Drizzle adapter. Generated auth tables (`src/db/auth-schema.ts`) and all app tables must be re-exported from it.
- `src/lib/auth.ts` is the Better Auth server instance (Drizzle adapter, `provider: "pg"`); enable auth methods here. `nextCookies()` must stay **last** in `plugins`. Server-side session: `auth.api.getSession({ headers: await headers() })`.
- `src/lib/auth-client.ts` exports `authClient` for Client Components. `src/app/api/auth/[...all]/route.ts` routes `/api/auth/*` to Better Auth.
- `src/db/index.ts` and `src/lib/auth.ts` import `server-only`; never import them from a Client Component. `db/index.ts` throws at import without `DATABASE_URL`.
- **`next build` needs a real, migrated and seeded database**: `generateStaticParams` and the cached homepage rails query products at build time, and Cache Components fails the build if `/products/[slug]` gets zero params. Setup order: `db:migrate` → `db:seed` → `build`.

## Catalog

- Tables live in `src/db/catalog-schema.ts` (re-exported from `schema.ts`): `categories`, `products` (money in integer cents, `badge` pgEnum, inline image + close-up columns), `product_stock` (PK `product_id, size`; one row per size label, `"One size"` for unsized items; `position` orders sizes). Sizes are stock labels, not variants.
- Migrations are generated with `db:generate` into `./drizzle` and committed; don't use `db:push` for shared databases.
- `src/lib/products.ts` (server-only) is the only reader. Its functions use `'use cache'` + `cacheLife("hours")` + `cacheTag("products"`, `` `product:${slug}` ``), and `toProduct()` maps rows to the UI `Product` type (prices in dollars, `sizes: SizeOption[]`). Call `revalidateTag` with those tags from any future mutation.
- `src/lib/catalog.ts` holds editorial content only (featured slugs, nav, hero); keep it free of DB imports because the header and footer use it.
- `src/db/seed.ts` builds its own Drizzle client (it can't import `db/index.ts`, which is server-only) and runs all upserts in one `db.batch`.

## Design system

Visual direction is quiet-luxury editorial: monochrome canvas so product imagery carries the color, hairline borders, square corners, serif display headings against small tracked uppercase labels, generous whitespace. Light theme only.

`src/app/globals.css` imports Tailwind, then three layers in `src/styles/`:

- `tokens.css`: `@theme` tokens. Each token becomes Tailwind utilities, so prefer them over arbitrary values: colors (`canvas`, `surface`, `ink`, `ink-muted`, `line`, `accent`, `sale`, ...), fluid type sizes (`text-display` ... `text-label`), lengths (`px-gutter`, `py-section`, `gap-x-grid-x`, `h-control`, `h-header`), containers (`max-w-page`, `max-w-content`, `max-w-text`, `max-w-narrow`), `aspect-product`, `rounded-control` (0), `ease-standard`. Viewport-dependent values (header height) live on `:root` and are bridged with `@theme inline`.
- `base.css`: element defaults. Plain `border` is a hairline in `--color-line` (not `currentColor`); focus ring, selection, `:target` offset for the sticky header, reduced motion.
- `utilities.css`: `@utility` primitives that work with variants (`md:`, `hover:`):
  - Layout: `container-page`, `container-content`, `section-y`, `grid-products` (2/3/4 columns), `media-frame` (3:4 image well, child img/video fills it), `scroll-rail` (snap carousel, no JS), `visually-hidden`.
  - Type: `type-display`, `type-headline` (serif), `type-title`, `type-body`, `type-caption`, `type-label` (uppercase, tracked), `link-underline`.
  - Buttons compose: `btn` + one variant (`btn-primary`, `btn-secondary`, `btn-inverse`, `btn-text`) + optional size (`btn-sm`, `btn-lg`), or `btn-icon` for icon-only (needs `aria-label`). Sizes only set `--btn-height` / `--btn-padding-x`, so they combine with any variant.

Fonts are loaded in `src/app/layout.tsx` via `next/font/google` (Inter Tight for UI/body, Cormorant Garamond for display) and exposed as CSS variables consumed by `--font-sans` / `--font-serif`.

When adding tokens, avoid names that collide with Tailwind built-ins (e.g. `--container-prose` would be shadowed by the built-in `max-w-prose`). Tailwind only emits utilities that appear in source, so an unused custom utility isn't validated by `npm run build`.
