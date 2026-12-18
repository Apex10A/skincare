import { brand } from "@/config/brand";
import type { Cart } from "@/state/cart";
import type { RoutineState } from "@/state/routine";
import type { Product } from "@/types/product";
import { formatPrice } from "./format";
import { currentRoutine } from "./routine";

export const cartLines = (products: Product[], cart: Cart) =>
  products
    .filter((p) => cart[p.id])
    .map((product) => ({ product, quantity: cart[product.id], subtotal: cart[product.id] * product.price }));

export function orderMessage(products: Product[], cart: Cart, routine: RoutineState): string {
  const { am, pm } = brand.copy.routine;
  const lines = cartLines(products, cart);
  const total = lines.reduce((sum, l) => sum + l.subtotal, 0);
  const names = (time: "am" | "pm") => currentRoutine(products, routine, time).map((p) => p.name).join(", ");

  const parts = [
    brand.copy.cart.greeting.replace("{brand}", brand.name),
    lines
      .map(({ product, quantity, subtotal }) => {
        const each = quantity > 1 ? ` (${formatPrice(product.price)} each)` : "";
        return `${quantity} x ${product.name}${each}: ${formatPrice(subtotal)}`;
      })
      .join("\n"),
    `*Total: ${formatPrice(total)}*`,
  ];
  if (routine.skin && routine.concern) {
    parts.push(
      [
        `My skin: ${routine.skin}, ${routine.concern}`,
        names("am") && `${am}: ${names("am")}`,
        names("pm") && `${pm}: ${names("pm")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
  return parts.join("\n\n");
}

export const whatsappLink = (message: string) =>
  `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
