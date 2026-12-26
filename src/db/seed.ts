/*
 * Seeds the catalog tables from ./seed-data.ts. Run with `npm run db:seed`.
 *
 * Idempotent: categories and products upsert by slug, stock upserts by
 * (product, size). Everything runs as one neon-http batch, which Postgres
 * executes in a single transaction.
 *
 * Builds its own client because src/db/index.ts imports "server-only",
 * which throws outside Next.js.
 */

import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { getTableColumns, sql } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { drizzle } from "drizzle-orm/neon-http";
import type { PgTable } from "drizzle-orm/pg-core";

import * as schema from "./schema";
import { categories, products, productStock } from "./schema";
import { seedProducts } from "./seed-data";

config({ path: ".env.local" });
config(); // fall back to .env

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is not set");

const db = drizzle({ client: neon(databaseUrl), schema });

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const cents = (dollars: number) => Math.round(dollars * 100);

/**
 * On conflict, overwrite these fields with the incoming row's values.
 * Keys are Drizzle field names (type-checked); `set` must be keyed by them,
 * since Drizzle silently drops keys it doesn't recognise. The SQL side uses
 * each column's real database name.
 */
function excluded<T extends PgTable>(table: T, fields: (keyof T["$inferInsert"] & string)[]) {
  const columns = getTableColumns(table);
  return Object.fromEntries(
    fields.map((field) => [field, sql.raw(`excluded."${columns[field].name}"`)]),
  );
}

const categoryIdFor = (slug: string) =>
  sql`(select ${categories.id} from ${categories} where ${categories.slug} = ${slug})`;

const productIdFor = (slug: string) =>
  sql`(select ${products.id} from ${products} where ${products.slug} = ${slug})`;

async function main() {
  // Categories in order of first appearance in the sample catalog.
  const categoryNames = [...new Set(seedProducts.map((p) => p.category))];

  const queries: BatchItem<"pg">[] = [
    db
      .insert(categories)
      .values(
        categoryNames.map((name, i) => ({ slug: slugify(name), name, sortOrder: i })),
      )
      .onConflictDoUpdate({
        target: categories.slug,
        set: { ...excluded(categories, ["name", "sortOrder"]), updatedAt: sql`now()` },
      }),

    db
      .insert(products)
      .values(
        seedProducts.map((p) => ({
          slug: p.slug,
          name: p.name,
          categoryId: categoryIdFor(slugify(p.category)),
          priceCents: cents(p.price),
          compareAtCents: p.compareAt === undefined ? null : cents(p.compareAt),
          badge: p.badge ?? null,
          color: p.color,
          colorCount: p.colors ?? 1,
          description: p.description,
          details: p.details,
          composition: p.composition,
          care: p.care,
          imageSrc: p.image.src,
          imageAlt: p.image.alt,
          imageFocus: p.image.focus ?? null,
          closeUpAlt: p.closeUp.alt,
          closeUpFocus: p.closeUp.focus,
          closeUpZoom: p.closeUp.zoom,
        })),
      )
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          ...excluded(products, [
            "name",
            "categoryId",
            "priceCents",
            "compareAtCents",
            "badge",
            "color",
            "colorCount",
            "description",
            "details",
            "composition",
            "care",
            "imageSrc",
            "imageAlt",
            "imageFocus",
            "closeUpAlt",
            "closeUpFocus",
            "closeUpZoom",
          ]),
          updatedAt: sql`now()`,
        },
      }),

    db
      .insert(productStock)
      .values(
        seedProducts.flatMap((p) =>
          p.sizes.map((s, position) => ({
            productId: productIdFor(p.slug),
            size: s.label,
            position,
            quantity: s.stock,
          })),
        ),
      )
      .onConflictDoUpdate({
        target: [productStock.productId, productStock.size],
        set: { ...excluded(productStock, ["position", "quantity"]), updatedAt: sql`now()` },
      }),
  ];

  await db.batch(queries as [BatchItem<"pg">, ...BatchItem<"pg">[]]);

  const [counts] = await db.execute<{
    categories: number;
    products: number;
    stock: number;
  }>(sql`
    select
      (select count(*)::int from ${categories}) as categories,
      (select count(*)::int from ${products}) as products,
      (select count(*)::int from ${productStock}) as stock
  `).then((r) => r.rows);

  console.log(
    `Seeded: ${counts.categories} categories, ${counts.products} products, ${counts.stock} stock rows.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
