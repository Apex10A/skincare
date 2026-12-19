"use client";

import Image from "next/image";
import { useState } from "react";
import { QuantityControl } from "@/components/cart/QuantityControl";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { setQuantity, useCart } from "@/state/cart";
import type { Product } from "@/types/product";

const sizes = "(min-width: 768px) 33vw, 100vw";

export function ProductCard({ product }: { product: Product }) {
  const [held, setHeld] = useState(false);
  const quantity = useCart()[product.id] ?? 0;
  const { photo, onSkin } = product;

  return (
    <article>
      <button
        type="button"
        className="swatch relative block aspect-4/5 w-full overflow-hidden rounded-2xl bg-surface"
        aria-pressed={held}
        aria-label={`Show ${product.name} on skin`}
        onClick={() => setHeld(!held)}
      >
        {/* The skin photo sits underneath and the product photo wipes off it, so both load before they are needed. */}
        <Image src={onSkin.src} alt={onSkin.alt} fill sizes={sizes} className="swatch-under object-cover" />
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="swatch-over object-cover" />
        <span className="swatch-note absolute bottom-3 left-3 rounded-lg bg-ground px-3 py-2 text-sm font-medium text-ink">
          {onSkin.note}
        </span>
      </button>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl leading-tight tracking-[-0.03em]">{product.name}</h3>
        <p className="font-medium tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <p className="mt-1.5 max-w-[40ch] leading-snug text-muted">{product.description}</p>
      <div className="mt-4">
        {quantity ? (
          <QuantityControl id={product.id} name={product.name} quantity={quantity} />
        ) : (
          <button
            type="button"
            className="min-h-11.5 rounded-xl bg-ink px-5 font-semibold text-ground transition-transform active:scale-95"
            onClick={() => setQuantity(product.id, 1)}
          >
            {brand.copy.products.add}
            <span className="sr-only">: {product.name}</span>
          </button>
        )}
      </div>
    </article>
  );
}
