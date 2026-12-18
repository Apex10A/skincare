import { brand } from "@/config/brand";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main>
      <h1>{brand.name}</h1>
      <p>{products.length}</p>
    </main>
  );
}
