import type { StockState } from "@/lib/stock";

const copy: Record<StockState, string> = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Sold out",
};

const dot: Record<StockState, string> = {
  in_stock: "bg-success",
  low_stock: "bg-accent",
  out_of_stock: "bg-ink-subtle",
};

type StockStatusProps = {
  state: StockState;
  /** Extra context, e.g. "Only 2 left" or "Some sizes sold out". */
  note?: string;
};

/* Color dot is decorative; the text always carries the state. */
export function StockStatus({ state, note }: StockStatusProps) {
  return (
    <p className="type-caption flex items-center gap-2">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[state]}`} />
      <span>{copy[state]}</span>
      {note && <span className="text-ink-muted">· {note}</span>}
    </p>
  );
}
