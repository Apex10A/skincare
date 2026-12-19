import Image from "next/image";
import { capitalise, formatPrice } from "@/lib/format";
import type { Concern, Product, SkinType } from "@/types/product";

type Props = { product: Product; skin: SkinType; concern: Concern; onRemove: () => void };

export function RoutineStep({ product, skin, concern, onRemove }: Props) {
  const suits = product.skinTypes.includes(skin);
  const reason = !suits
    ? "Your own addition"
    : product.concerns.includes(concern)
      ? `Picked to help with ${concern}`
      : `Suits ${skin} skin`;
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-surface p-3 pr-2 md:gap-6">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl md:h-32 md:w-28">
        <Image src={product.photo.src} alt="" fill sizes="112px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-accent-text">{capitalise(product.step)}</p>
        <h3 className="text-xl leading-tight tracking-[-0.03em] md:text-2xl">{product.name}</h3>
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
