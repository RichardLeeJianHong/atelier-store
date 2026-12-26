import { formatPrice } from "@/lib/stock";

type PriceProps = {
  price: number;
  compareAt?: number;
  className?: string;
};

/* Current price, plus the struck-through original when reduced. Used by cards and the PDP. */
export function Price({ price, compareAt, className }: PriceProps) {
  if (!compareAt || compareAt <= price) {
    return <p className={className}>{formatPrice(price)}</p>;
  }

  return (
    <p className={className}>
      <span className="visually-hidden">Sale price </span>
      <span className="text-sale">{formatPrice(price)}</span>{" "}
      <span className="visually-hidden">Original price </span>
      <s className="text-ink-muted">{formatPrice(compareAt)}</s>
    </p>
  );
}
