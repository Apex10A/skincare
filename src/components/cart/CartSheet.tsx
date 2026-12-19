import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import type { cartLines } from "@/lib/whatsapp";
import { QuantityControl } from "./QuantityControl";

type Props = { lines: ReturnType<typeof cartLines>; onReset: () => void };

export function CartSheet({ lines, onReset }: Props) {
  const { title, reset } = brand.copy.cart;
  return (
    <div className="px-3 pb-4 pt-3">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl">{title}</h2>
        <button type="button" onClick={onReset} className="min-h-11 px-2 text-sm text-muted underline underline-offset-4">
          {reset}
        </button>
      </div>
      <ul data-lenis-prevent className="mt-2 max-h-[45svh] overflow-y-auto overscroll-contain">
        {lines.map(({ product, quantity, subtotal }) => (
          <li key={product.id} className="flex items-center justify-between gap-3 py-2">
            <div className="min-w-0">
              <p className="font-medium leading-tight">{product.name}</p>
              <p className="text-sm tabular-nums text-muted">{formatPrice(subtotal)}</p>
            </div>
            <QuantityControl id={product.id} name={product.name} quantity={quantity} />
          </li>
        ))}
      </ul>
    </div>
  );
}
