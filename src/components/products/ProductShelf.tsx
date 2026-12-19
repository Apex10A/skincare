import * as m from "motion/react-m";
import { brand } from "@/config/brand";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

const hidden = { opacity: 0, y: 70 };
const shown = { opacity: 1, y: 0 };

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
        {products.map((p, i) => (
          <li key={p.id} className="md:nth-[3n+2]:translate-y-24">
            <m.div
              initial={hidden}
              whileInView={shown}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
            >
              <ProductCard product={p} />
            </m.div>
          </li>
        ))}
      </ul>
    </section>
  );
}
