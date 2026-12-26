/*
 * Stock rules shared by server and client components. Kept free of catalog
 * data so client components can import it without bundling the catalog.
 */

export const LOW_STOCK_THRESHOLD = 3;

export type StockState = "in_stock" | "low_stock" | "out_of_stock";

export type SizeOption = {
  label: string;
  stock: number;
};

/** Products without sizes carry a single "One size" option. */
export const ONE_SIZE = "One size";

export function stockState(quantity: number): StockState {
  if (quantity <= 0) return "out_of_stock";
  if (quantity <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

/** Product-level state across all sizes. */
export function productStock(sizes: SizeOption[]) {
  const quantity = sizes.reduce((sum, s) => sum + Math.max(0, s.stock), 0);
  return {
    quantity,
    state: stockState(quantity),
    someSizesSoldOut: sizes.length > 1 && quantity > 0 && sizes.some((s) => s.stock <= 0),
  };
}

export const isOneSize = (sizes: SizeOption[]) =>
  sizes.length === 1 && sizes[0].label === ONE_SIZE;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
