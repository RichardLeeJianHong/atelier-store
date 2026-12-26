// Catalog tables: categories, products and per-size stock.
//
// Money is stored in integer cents. A size is only a stock-keeping label
// (no price, SKU or color of its own), so this is not a variant model.

import { relations, sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  real,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const productBadge = pgEnum("product_badge", ["New", "Limited"]);

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const products = pgTable(
  "products",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    priceCents: integer("price_cents").notNull(),
    /** Original price when the product is reduced. */
    compareAtCents: integer("compare_at_cents"),
    badge: productBadge("badge"),
    /** Color shown on the product page. */
    color: text("color").notNull(),
    /** Number of colorways, shown on cards when more than one. */
    colorCount: integer("color_count").notNull().default(1),
    description: text("description").notNull(),
    details: text("details").array().notNull().default(sql`'{}'::text[]`),
    composition: text("composition").notNull(),
    care: text("care").notNull(),
    imageSrc: text("image_src").notNull(),
    imageAlt: text("image_alt").notNull(),
    /** CSS object-position for the main photo. */
    imageFocus: text("image_focus"),
    /** Close-up cropped from the main photo for the product page gallery. */
    closeUpAlt: text("close_up_alt").notNull(),
    closeUpFocus: text("close_up_focus").notNull(),
    closeUpZoom: real("close_up_zoom").notNull(),
    ...timestamps,
  },
  (t) => [
    index("products_category_id_idx").on(t.categoryId),
    check("products_price_nonnegative", sql`${t.priceCents} >= 0`),
    check(
      "products_compare_at_above_price",
      sql`${t.compareAtCents} IS NULL OR ${t.compareAtCents} > ${t.priceCents}`,
    ),
    check("products_color_count_positive", sql`${t.colorCount} >= 1`),
  ],
);

export const productStock = pgTable(
  "product_stock",
  {
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    /** Size label, e.g. "M", "IT 40" or "One size". */
    size: text("size").notNull(),
    /** Display order of the size on the product page. */
    position: integer("position").notNull(),
    quantity: integer("quantity").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    primaryKey({ columns: [t.productId, t.size] }),
    check("product_stock_quantity_nonnegative", sql`${t.quantity} >= 0`),
  ],
);

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  stock: many(productStock),
}));

export const productStockRelations = relations(productStock, ({ one }) => ({
  product: one(products, {
    fields: [productStock.productId],
    references: [products.id],
  }),
}));
