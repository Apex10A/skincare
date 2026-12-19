import { CartBar } from "@/components/cart/CartBar";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductShelf } from "@/components/products/ProductShelf";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RoutineBuilder } from "@/components/routine/RoutineBuilder";
import { Ingredients } from "@/components/story/Ingredients";
import { Statement } from "@/components/story/Statement";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main id="top">
        <Hero productCount={products.length} />
        <Statement />
        <Ingredients products={products} />
        <ProductShelf products={products} />
        <RoutineBuilder products={products} />
      </main>
      <Footer />
      <CartBar products={products} />
    </>
  );
}
