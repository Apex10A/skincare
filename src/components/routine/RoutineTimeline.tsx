"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { settle } from "@/lib/motion";
import type { Concern, ShopProduct, SkinType } from "@/types/product";
import { RoutineStep } from "./RoutineStep";

type Props = { items: ShopProduct[]; skin: SkinType; concern: Concern; onRemove: (id: string) => void };

export function RoutineTimeline({ items, skin, concern, onRemove }: Props) {
  return (
    <ol className="relative grid gap-4 pl-9 md:gap-5 md:pl-14">
      <m.span
        aria-hidden="true"
        className="absolute bottom-8 left-[0.6rem] top-8 w-0.5 origin-top bg-gold md:left-4"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <AnimatePresence mode="popLayout">
        {items.map((p, i) => (
          <m.li
            key={p.id}
            layout="position"
            className="relative"
            initial={{ opacity: 0, y: -90, rotate: i % 2 ? 2.5 : -2.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0, transition: { ...settle, delay: i * 0.11 } }}
            exit={{ opacity: 0, x: 60, transition: { duration: 0.2 } }}
            transition={settle}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[2.05rem] top-1/2 size-4 -translate-y-1/2 rounded-full border-[3px] border-gold bg-ground md:-left-[3.05rem] md:size-5"
            />
            <RoutineStep product={p} skin={skin} concern={concern} onRemove={() => onRemove(p.id)} />
          </m.li>
        ))}
      </AnimatePresence>
    </ol>
  );
}
