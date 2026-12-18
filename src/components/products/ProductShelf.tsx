import { brand } from "@/config/brand";
import type { ShopProduct } from "@/types/product";
import { ProductCard } from "./ProductCard";

/** An uneven shelf: widths and drops repeat every six products. */
const places = [
  "w-[88%] md:w-auto md:col-span-5",
  "w-[74%] ml-auto md:w-auto md:ml-0 md:col-span-4 md:col-start-7 md:mt-40",
  "w-[80%] md:w-auto md:col-span-4 md:col-start-2",
  "w-[88%] ml-auto md:w-auto md:ml-0 md:col-span-5 md:col-start-8 md:mt-24",
  "w-[74%] md:w-auto md:col-span-4",
  "w-[84%] ml-auto md:w-auto md:ml-0 md:col-span-5 md:col-start-6 md:mt-32",
];

export function ProductShelf({ products }: { products: ShopProduct[] }) {
  const { title, hint } = brand.copy.products;
  return (
    <section id="products" className="mx-auto max-w-[90rem] px-5 py-24 md:px-12 md:py-40">
      <h2 className="max-w-[13ch] text-[clamp(2.5rem,10.5vw,6rem)]">{title}</h2>
      <p className="mt-5 text-muted md:text-xl">{hint}</p>
      <ul className="mt-14 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
        {products.map((p, i) => (
          <li key={p.id} className={places[i % places.length]}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
