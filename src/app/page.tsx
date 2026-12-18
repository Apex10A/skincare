import { CartBar } from "@/components/cart/CartBar";
import { Stage } from "@/components/hero/Stage";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductShelf } from "@/components/products/ProductShelf";
import { RoutineBuilder } from "@/components/routine/RoutineBuilder";
import { brand } from "@/config/brand";
import { products } from "@/lib/products";

export default function Home() {
  const hero = products.find((p) => p.id === brand.heroProductId) ?? products[0];
  return (
    <>
      <Header />
      <main id="top">
        <Stage product={hero} />
        <ProductShelf products={products} />
        <RoutineBuilder products={products} />
      </main>
      <Footer />
      <CartBar products={products} />
    </>
  );
}
