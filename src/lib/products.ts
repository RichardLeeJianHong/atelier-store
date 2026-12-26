/*
 * Product data access. Every product page and card reads from here, so the
 * listing and detail views always agree.
 *
 * Reads are cached ('use cache') so product content stays in the prerendered
 * shell. Tags: "products" for everything, "product:<slug>" per product. Call
 * revalidateTag() with them once products or stock can be edited.
 */

import "server-only";

import { asc, desc, eq, inArray, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/db";
import { products, productStock, type categories } from "@/db/schema";

import type { SampleImage } from "./images";
import type { SizeOption } from "./stock";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  /** Original price when the product is reduced. */
  compareAt?: number;
  badge?: "New" | "Limited";
  /** Color shown on the product page. */
  color: string;
  /** Number of colorways, shown on cards when more than one. */
  colors?: number;
  description: string;
  details: string[];
  composition: string;
  care: string;
  sizes: SizeOption[];
  image: SampleImage;
  /** Close-up cropped from the main photo for the product page gallery. */
  closeUp: { alt: string; focus: string; zoom: number };
  href: string;
};

type ProductRow = typeof products.$inferSelect & {
  category: typeof categories.$inferSelect;
  stock: (typeof productStock.$inferSelect)[];
};

/** Related rows every product read loads, with sizes in display order. */
const withCategoryAndStock = {
  category: true as const,
  stock: { orderBy: [asc(productStock.position)] },
};

function toProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    category: row.category.name,
    price: row.priceCents / 100,
    compareAt: row.compareAtCents === null ? undefined : row.compareAtCents / 100,
    badge: row.badge ?? undefined,
    color: row.color,
    colors: row.colorCount,
    description: row.description,
    details: row.details,
    composition: row.composition,
    care: row.care,
    sizes: row.stock.map((s) => ({ label: s.size, stock: s.quantity })),
    image: {
      src: row.imageSrc,
      alt: row.imageAlt,
      focus: row.imageFocus ?? undefined,
    },
    closeUp: {
      alt: row.closeUpAlt,
      focus: row.closeUpFocus,
      zoom: row.closeUpZoom,
    },
    href: `/products/${row.slug}`,
  };
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product:${slug}`);

  const row = await db.query.products.findFirst({
    where: (p) => eq(p.slug, slug),
    with: withCategoryAndStock,
  });
  return row ? toProduct(row) : undefined;
}

/** All product slugs, for generateStaticParams. */
export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const rows = await db.query.products.findMany({
    columns: { slug: true },
    orderBy: (p) => [asc(p.id)],
  });
  return rows.map((r) => r.slug);
}

/**
 * Products for a hand-picked list, in the order given. Unknown slugs are
 * skipped so one removed product can't break a page.
 */
export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  if (slugs.length === 0) return [];
  const rows = await db.query.products.findMany({
    where: (p) => inArray(p.slug, slugs),
    with: withCategoryAndStock,
  });
  const bySlug = new Map(rows.map((r) => [r.slug, toProduct(r)]));
  return slugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

/** Same-category products first, then the rest of the catalog. */
export async function getRelatedProducts(current: Product, limit = 4): Promise<Product[]> {
  return relatedProducts(current.slug, limit);
}

async function relatedProducts(slug: string, limit: number): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const currentCategory = db
    .select({ id: products.categoryId })
    .from(products)
    .where(eq(products.slug, slug));

  // Seed order is catalog order, so id order matches the original listing.
  const rows = await db.query.products.findMany({
    where: (p) => ne(p.slug, slug),
    with: withCategoryAndStock,
    orderBy: (p) => [desc(sql`${p.categoryId} = (${currentCategory})`), asc(p.id)],
    limit,
  });
  return rows.map(toProduct);
}

/** Main photo followed by its close-up crop. */
export function productGallery(p: Product): SampleImage[] {
  return [p.image, { ...p.image, ...p.closeUp }];
}
