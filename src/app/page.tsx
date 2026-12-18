import { Stage } from "@/components/hero/Stage";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { brand } from "@/config/brand";
import { products } from "@/lib/products";

export default function Home() {
  const hero = products.find((p) => p.id === brand.heroProductId) ?? products[0];
  return (
    <>
      <Header />
      <main id="top">
        <Stage product={hero} />
      </main>
      <Footer />
    </>
  );
}
