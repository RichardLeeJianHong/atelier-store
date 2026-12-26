# Atelier Store

Next.js (App Router) + TypeScript + Tailwind CSS, with Better Auth, Drizzle ORM, and Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run db:migrate           # create the catalog tables
npm run db:seed              # load the sample catalog (safe to re-run)
npm run dev
```

`npm run build` prerenders every product page from the database, so it needs `DATABASE_URL` pointing at a migrated and seeded database.

## Structure

```
src/
  app/
    api/auth/[...all]/route.ts   Better Auth route handler
    products/[slug]/             Product detail page
    layout.tsx, page.tsx         App shell and homepage
  db/
    index.ts                     Drizzle client (Neon HTTP driver), server-only
    schema.ts                    Drizzle schema entry point (re-exports every table)
    catalog-schema.ts            categories, products, product_stock + relations
    seed.ts, seed-data.ts        Sample catalog seed (npm run db:seed)
  lib/
    products.ts                  Cached product queries, server-only
    stock.ts                     Stock rules shared by server and client
    catalog.ts                   Homepage/navigation content and featured slugs
    auth.ts                      Better Auth server instance (Drizzle adapter), server-only
    auth-client.ts               Better Auth React client
drizzle/                         Generated SQL migrations (committed)
drizzle.config.ts                drizzle-kit config (reads .env.local)
```

## Catalog data model

- `categories`: `slug` (unique), `name`, `sort_order`
- `products`: `slug` (unique), `category_id` → `categories` (restrict delete), `price_cents` / `compare_at_cents` in integer cents, `badge` enum (`New`, `Limited`), copy fields, and inline image + close-up crop columns
- `product_stock`: one row per product and size label (`"M"`, `"IT 40"`, `"One size"`), with `position` for display order and `quantity >= 0`. PK `(product_id, size)`, cascades with the product. Sizes are stock labels only, not variants.

## Scripts

| Script                  | Purpose                                            |
| ----------------------- | -------------------------------------------------- |
| `npm run dev`           | Start dev server                                   |
| `npm run build`         | Production build (needs a seeded database)         |
| `npm run lint`          | ESLint                                             |
| `npm run typecheck`     | TypeScript check                                   |
| `npm run auth:generate` | Generate Better Auth tables into `src/db/auth-schema.ts` |
| `npm run db:generate`   | Generate SQL migrations from the schema            |
| `npm run db:migrate`    | Apply migrations                                   |
| `npm run db:seed`       | Upsert the sample catalog                          |
| `npm run db:push`       | Push schema directly (prototyping)                 |
| `npm run db:studio`     | Open Drizzle Studio                                |

## Next steps

1. Run `npm run auth:generate`, then re-export the generated tables from `src/db/schema.ts`.
2. Enable auth methods (e.g. `emailAndPassword`) in `src/lib/auth.ts`.
3. Run `npm run db:generate && npm run db:migrate`.
