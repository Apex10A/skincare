"use client";

import { useInView, useScroll, useTransform, type MotionStyle } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type CSSProperties } from "react";
import { ProductImage } from "@/components/products/ProductImage";
import { ScrollStory, storyLength } from "@/components/story/ScrollStory";
import { usePointerDrift } from "@/hooks/usePointerDrift";
import type { ShopProduct } from "@/types/product";
import { HeroCopy } from "./HeroCopy";
import { IngredientField } from "./IngredientField";

/** Viewports of scrolling: one per ingredient, plus a short hold on the last. */
const TRAVEL = storyLength + 0.5;

/**
 * Hero and scroll story share this pinned stage, so the bottle that floats in
 * is the same one the ingredients arrive beside.
 */
export function Stage({ product }: { product: ShopProduct }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scroll = useTransform(scrollYProgress, (p) => p * TRAVEL);
  const { x, y } = usePointerDrift(inView);

  const heroOpacity = useTransform(scroll, [0.12, 0.5], [1, 0]);
  const heroY = useTransform(scroll, [0, 0.5], [0, -70]);
  const heroVisibility = useTransform(scroll, (s) => (s > 0.5 ? "hidden" : "visible"));
  const shift = useTransform(scroll, [0.15, 0.85], [0, 1]);
  const progress = { "--p": shift } as MotionStyle;
  const bottleX = useTransform(x, (v) => v * 12);
  const bottleTurn = useTransform(x, (v) => v * 2.5);

  return (
    <section
      ref={ref}
      className="stage relative"
      data-active={inView}
      style={{ "--travel": TRAVEL } as CSSProperties}
    >
      <div className="stage-pin">
        <div className="stage-move absolute inset-0">
          <m.div className="glow" style={progress} />
          <IngredientField x={x} y={y} progress={progress} />
          <m.div className="bottle" style={progress}>
            <m.div className="h-full" style={{ x: bottleX, rotate: bottleTurn }}>
              <div className="bottle-enter h-full">
                <ProductImage product={product} sizes="(min-width: 768px) 40vw, 60vw" priority className="bottle-float h-full" />
              </div>
            </m.div>
          </m.div>
        </div>
        <m.div
          className="hero-copy absolute inset-0"
          style={{ opacity: heroOpacity, y: heroY, visibility: heroVisibility }}
        >
          <HeroCopy />
        </m.div>
        <ScrollStory scroll={scroll} />
      </div>
    </section>
  );
}
