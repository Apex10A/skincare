"use client";

import { useState } from "react";
import { QuantityControl } from "@/components/cart/QuantityControl";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { setQuantity, useCart } from "@/state/cart";
import type { ShopProduct } from "@/types/product";
import { ProductImage } from "./ProductImage";
import { TextureSmear } from "./TextureSmear";

export function ProductCard({ product }: { product: ShopProduct }) {
  const [held, setHeld] = useState(false);
  const quantity = useCart()[product.id] ?? 0;

  return (
    <article>
      <button
        type="button"
        className="swatch relative block aspect-4/5 w-full overflow-hidden rounded-3xl bg-surface"
        aria-pressed={held}
        aria-label={`Show the texture of ${product.name}`}
        onClick={() => setHeld(!held)}
      >
        <span className="swatch-smear absolute inset-0 block">
          <TextureSmear texture={product.texture} />
        </span>
        <span className="swatch-product absolute inset-x-0 bottom-[9%] block h-[76%]">
          <ProductImage product={product} sizes="(min-width: 768px) 30vw, 70vw" className="h-full w-full" />
        </span>
        <span className="swatch-note absolute left-4 top-4 rounded-full bg-ground px-4 py-2 text-sm font-medium text-ink">
          {product.texture.note}
        </span>
      </button>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl leading-tight md:text-[1.75rem]">{product.name}</h3>
        <p className="font-semibold tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <p className="mt-2 max-w-[40ch] text-muted">{product.description}</p>
      <p className="mt-1 text-sm text-muted">{product.keyIngredients.join(", ")}</p>
      <div className="mt-4">
        {quantity ? (
          <QuantityControl id={product.id} name={product.name} quantity={quantity} />
        ) : (
          <button
            type="button"
            className="min-h-11.5 rounded-full border border-ink px-5 font-semibold transition-transform active:scale-95"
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
