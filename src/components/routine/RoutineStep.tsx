import { ProductImage } from "@/components/products/ProductImage";
import { capitalise, formatPrice } from "@/lib/format";
import type { Concern, ShopProduct, SkinType } from "@/types/product";

type Props = { product: ShopProduct; skin: SkinType; concern: Concern; onRemove: () => void };

export function RoutineStep({ product, skin, concern, onRemove }: Props) {
  const suits = product.skinTypes.includes(skin);
  const reason = !suits
    ? "Your own addition"
    : product.concerns.includes(concern)
      ? `Picked to help with ${concern}`
      : `Suits ${skin} skin`;
  return (
    <div className="flex items-center gap-3 rounded-3xl bg-surface p-3 pr-2 md:gap-6 md:p-5">
      <ProductImage product={product} sizes="96px" className="h-24 w-16 shrink-0 md:h-32 md:w-24" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-accent-text">{capitalise(product.step)}</p>
        <h3 className="text-xl leading-tight md:text-3xl">{product.name}</h3>
        <p className="mt-1 text-sm text-muted md:text-base">
          {reason}. {formatPrice(product.price)}
        </p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${product.name} from this routine`}
        className="grid size-11 shrink-0 place-items-center self-start rounded-full text-2xl leading-none text-muted transition-transform hover:text-ink active:scale-90"
      >
        ×
      </button>
    </div>
  );
}
