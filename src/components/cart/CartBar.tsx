"use client";

import { AnimatePresence, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { glide } from "@/lib/motion";
import { cartLines, orderMessage, whatsappLink } from "@/lib/whatsapp";
import { clearCart, useCart } from "@/state/cart";
import { clearRoutine, useRoutine } from "@/state/routine";
import type { Product } from "@/types/product";
import { CartSheet } from "./CartSheet";

export function CartBar({ products }: { products: Product[] }) {
  const cart = useCart();
  const routine = useRoutine();
  const [open, setOpen] = useState(false);
  const lines = cartLines(products, cart);
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const total = lines.reduce((n, l) => n + l.subtotal, 0);
  const copy = brand.copy.cart;

  const reset = () => {
    clearCart();
    clearRoutine();
  };

  return (
    <AnimatePresence onExitComplete={() => setOpen(false)}>
      {count > 0 && (
        <m.aside
          aria-label={copy.title}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl rounded-[1.75rem] border border-line bg-ground p-2 shadow-[0_12px_40px_rgb(0_0_0/0.28)]"
          initial={{ y: 140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 140, opacity: 0 }}
          transition={glide}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <div id="cart-sheet">
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CartSheet lines={lines} onReset={reset} />
                </m.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="cart-sheet"
              onClick={() => setOpen(!open)}
              className="min-h-13 flex-1 rounded-full px-3 text-left leading-tight"
            >
              <RunningTotal value={total} />
              <span className="block text-sm text-muted">
                {open ? copy.hide : copy.view} ({count})
              </span>
            </button>
            <a
              href={whatsappLink(orderMessage(products, cart, routine))}
              target="_blank"
              rel="noopener noreferrer"
              className="grid min-h-13 place-items-center rounded-full bg-accent px-5 text-center text-[0.95rem] font-semibold leading-tight text-on-accent transition-transform active:scale-95"
            >
              {copy.cta}
            </a>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}

function RunningTotal({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 190, damping: 28 });
  const text = useTransform(spring, formatPrice);
  useEffect(() => spring.set(value), [spring, value]);
  return (
    <>
      <m.span aria-hidden="true" className="block text-xl font-bold tabular-nums">{text}</m.span>
      <span className="sr-only" aria-live="polite">{formatPrice(value)}</span>
    </>
  );
}
