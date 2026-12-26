"use client";

import { useId, useState } from "react";

import {
  isOneSize,
  productStock,
  stockState,
  type SizeOption,
} from "@/lib/stock";

import { StockStatus } from "./stock-status";

type PurchasePanelProps = {
  productName: string;
  sizes: SizeOption[];
  /** id of the page's size-guide <details>, opened by the "Size guide" link. */
  sizeGuideId: string;
};

/*
 * Size selection, live stock state and the add-to-bag action.
 * There is no cart yet, so adding only confirms the selection inline.
 *
 * IDs come from useId: Cache Components keeps hidden routes mounted, so
 * hard-coded radio names could collide across product pages.
 */
export function PurchasePanel({ productName, sizes, sizeGuideId }: PurchasePanelProps) {
  const uid = useId();
  const oneSize = isOneSize(sizes);
  const overall = productStock(sizes);
  const soldOut = overall.state === "out_of_stock";

  const [selected, setSelected] = useState<string | null>(oneSize ? sizes[0].label : null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  const selectedSize = sizes.find((s) => s.label === selected);
  // Before a size is chosen, describe the product as a whole.
  const state = selectedSize ? stockState(selectedSize.stock) : overall.state;
  const quantity = selectedSize ? selectedSize.stock : overall.quantity;

  let note: string | undefined;
  if (state === "low_stock") note = `Only ${quantity} left`;
  else if (!selectedSize && overall.someSizesSoldOut) note = "Some sizes sold out";

  const sizeGroup = `${uid}-size`;
  const errorId = `${uid}-error`;

  function add() {
    if (!selectedSize) {
      setError(true);
      setAdded(null);
      return;
    }
    setAdded(selectedSize.label);
  }

  return (
    <div className="flex flex-col gap-6">
      <StockStatus state={state} note={note} />

      {!oneSize && (
        <fieldset
          aria-describedby={error ? errorId : undefined}
          disabled={soldOut}
          className="relative"
        >
          {/* legend must be the fieldset's first child to name the group. */}
          <legend className="type-label mb-3">
            Size{selected && <span className="text-ink-muted"> · {selected}</span>}
          </legend>
          <a
            href={`#${sizeGuideId}`}
            // A closed <details> doesn't open on a fragment jump; open it first.
            onClick={() => {
              const el = document.getElementById(sizeGuideId);
              if (el instanceof HTMLDetailsElement) el.open = true;
            }}
            className="type-caption link-underline absolute top-0 right-0 text-ink-muted"
          >
            Size guide
          </a>

          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {sizes.map((size) => {
              const id = `${sizeGroup}-${size.label}`;
              const unavailable = size.stock <= 0;
              return (
                <div key={size.label}>
                  <input
                    type="radio"
                    id={id}
                    name={sizeGroup}
                    value={size.label}
                    checked={selected === size.label}
                    disabled={unavailable}
                    onChange={() => {
                      setSelected(size.label);
                      setError(false);
                      setAdded(null);
                    }}
                    className="peer visually-hidden"
                  />
                  <label htmlFor={id} className="size-option">
                    {size.label}
                    {unavailable && <span className="visually-hidden"> (sold out)</span>}
                  </label>
                </div>
              );
            })}
          </div>

          {error && (
            <p id={errorId} role="alert" className="type-caption mt-3 text-sale">
              Please select a size.
            </p>
          )}
        </fieldset>
      )}

      <div className="flex flex-col gap-3">
        {soldOut ? (
          <>
            <button type="button" className="btn btn-primary btn-lg w-full" disabled>
              Sold out
            </button>
            <a href="/contact" className="btn btn-secondary btn-lg w-full">
              Contact a client advisor
            </a>
          </>
        ) : (
          <button type="button" onClick={add} className="btn btn-primary btn-lg w-full">
            Add to bag
          </button>
        )}
      </div>

      {/* Polite live region so screen readers hear the confirmation. */}
      <p role="status" className="type-caption text-ink-muted empty:hidden">
        {added &&
          `${productName}${oneSize ? "" : `, size ${added},`} selected. The bag and checkout are coming soon.`}
      </p>
    </div>
  );
}
