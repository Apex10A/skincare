import { brand } from "@/config/brand";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

export function ProductShelf({ products }: { products: Product[] }) {
  const { title, hint } = brand.copy.products;
  return (
    <section id="products" className="mx-auto max-w-[100rem] px-5 py-24 md:px-12 md:py-40">
      <div className="md:flex md:items-end md:justify-between">
        <h2 className="max-w-[13ch] text-[clamp(2.75rem,11.5vw,6rem)]">{title}</h2>
        <p className="mt-5 text-muted md:pb-2">{hint}</p>
      </div>
      {/* The middle column hangs lower, so the rows never line up like a catalogue. */}
      <ul className="mt-12 grid gap-14 md:mt-20 md:grid-cols-3 md:gap-x-5 md:gap-y-20 md:pb-24">
        {products.map((p) => (
          <li key={p.id} className="md:nth-[3n+2]:translate-y-24">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
