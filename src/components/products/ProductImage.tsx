import Image from "next/image";
import { Vessel } from "@/components/art/Vessel";
import type { ShopProduct } from "@/types/product";

type Props = { product: ShopProduct; className?: string; sizes: string; priority?: boolean };

/** The real cutout when it exists, the drawn stand-in when it doesn't. Size it by height. */
export function ProductImage({ product, className = "", sizes, priority }: Props) {
  if (!product.imageSrc) {
    return (
      <div role="img" aria-label={product.name} className={className}>
        <Vessel
          kind={product.vessel}
          caption={product.keyIngredients[0]}
          tint={product.texture.base}
          className="h-full w-full"
        />
      </div>
    );
  }
  return (
    <div className={`relative ${className}`}>
      <Image
        src={product.imageSrc}
        alt={product.name}
        fill
        sizes={sizes}
        preload={priority}
        className="object-contain object-bottom"
      />
    </div>
  );
}
