"use client";

import { setQuantity } from "@/state/cart";

const button = "grid size-11 place-items-center rounded-full text-xl leading-none transition-transform active:scale-90";

export function QuantityControl({ id, name, quantity }: { id: string; name: string; quantity: number }) {
  return (
    <div className="inline-flex items-center rounded-full border border-line">
      <button type="button" className={button} aria-label={`Remove one ${name}`} onClick={() => setQuantity(id, quantity - 1)}>
        −
      </button>
      <span className="min-w-5 text-center font-semibold tabular-nums">{quantity}</span>
      <button type="button" className={button} aria-label={`Add one ${name}`} onClick={() => setQuantity(id, quantity + 1)}>
        +
      </button>
    </div>
  );
}
