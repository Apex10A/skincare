"use client";

import { useTransform, type MotionStyle, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { Ingredient, type IngredientArt } from "@/components/art/Ingredients";

export type StoryIngredient = { art: IngredientArt; name: string; role: string; body: string };
type Props = { item: StoryIngredient; index: number; count: number; scroll: MotionValue<number> };

/**
 * Sits in the pinned stage. `scroll` counts viewports travelled, and each card owns one.
 * Only --t (position) and --o (opacity) change; globals.css turns them into a transform,
 * so the reduced-motion version can simply ignore them.
 */
export function IngredientCard({ item, index, count, scroll }: Props) {
  const start = index + 0.6;
  const last = index === count - 1;
  const t = useTransform(scroll, [start, start + 0.36, start + 0.8, start + 1.04], [1, 0, 0, last ? 0 : -1]);
  const o = useTransform(scroll, [start, start + 0.24, start + 0.84, start + 1], [0, 1, 1, last ? 1 : 0]);

  return (
    <m.li className="story-card" style={{ "--t": t, "--o": o } as MotionStyle}>
      <m.div className="story-art w-32 shrink-0 md:w-64" style={{ "--t": t } as MotionStyle}>
        <Ingredient art={item.art} className="block w-full" />
      </m.div>
      <div>
        <p className="font-semibold text-accent-text">{item.role}</p>
        <h3 className="text-[clamp(2.75rem,13vw,6.5rem)] leading-[0.95] md:text-[clamp(4rem,7vw,7rem)]">
          {item.name}
        </h3>
        <p className="mt-3 max-w-[34ch] text-muted md:mt-5 md:text-xl">{item.body}</p>
      </div>
    </m.li>
  );
}
