import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/lib/products";
import { productStock } from "@/lib/stock";

import { Price } from "./price";

type ProductCardProps = {
  product: Product;
  /** Responsive `sizes` hint matching the grid the card sits in. */
  sizes: string;
};

export function ProductCard({ product, sizes }: ProductCardProps) {
  const { name, category, price, compareAt, badge, colors, image, href } = product;
  const stock = productStock(product.sizes);
  const soldOut = stock.state === "out_of_stock";
  // Sold out outranks marketing badges.
  const label = soldOut ? "Sold out" : badge;

  return (
    <article className="group relative">
      <div className="media-frame">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: image.focus }}
          className={`transition-transform duration-700 ease-standard group-hover:scale-[1.03] ${soldOut ? "opacity-60" : ""}`}
        />
        {label && (
          <span className="type-label absolute top-3 left-3 bg-canvas px-2 py-1">
            {label}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1">
        <p className="type-label text-ink-muted">{category}</p>
        <h3 className="type-caption">
          {/* Stretched link: the whole card is clickable, one tab stop. */}
          <Link href={href} className="after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <Price price={price} compareAt={compareAt} className="type-caption" />
        {colors && colors > 1 && (
          <p className="type-caption text-ink-muted">{colors} colors</p>
        )}
      </div>
    </article>
  );
}
