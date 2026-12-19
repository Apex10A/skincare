"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef } from "react";
import { brand } from "@/config/brand";
import data from "@/data/ingredients.json";
import type { Ingredient, Product } from "@/types/product";

const items: Ingredient[] = data;

/** Pinned split screen: each photo slides up over the last while its words take over beside it. */
export function Ingredients({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scroll = useTransform(scrollYProgress, (p) => p * (items.length - 0.4));
  return (
    <section ref={ref} id="ingredients" className="split relative">
      <h2 className="sr-only">{brand.copy.story.title}</h2>
      <ul className="split-pin">
        {items.map((item, i) => (
          <Panel key={item.name} item={item} index={i} scroll={scroll} product={products.find((p) => p.id === item.productId)} />
        ))}
      </ul>
    </section>
  );
}

type PanelProps = { item: Ingredient; index: number; scroll: MotionValue<number>; product?: Product };

function Panel({ item, index, scroll, product }: PanelProps) {
  const first = index === 0;
  const last = index === items.length - 1;
  const photoY = useTransform(scroll, [index - 0.45, index], [first ? "0%" : "101%", "0%"]);
  // Each photo keeps easing back while it is on show, so nothing sits still.
  const zoom = useTransform(scroll, [index - 0.45, index + 1], [1.22, 1]);
  const beats = [index - 0.25, index, index + 0.55, index + 0.75];
  const opacity = useTransform(scroll, beats, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(scroll, beats, [first ? 0 : 50, 0, 0, last ? 0 : -50]);
  const visibility = useTransform(opacity, (o) => (o === 0 ? "hidden" : "visible"));
  return (
    <li className="split-item">
      <div className="split-frame">
        <m.div className="split-photo" style={{ y: photoY }}>
          {/* Clipped until it slides in, so lazy loading would start too late. */}
          <m.div className="split-zoom absolute inset-0" style={{ scale: zoom }}>
            <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" loading="eager" fetchPriority="low" className="object-cover" />
          </m.div>
        </m.div>
      </div>
      <m.div className="split-text flex flex-col" style={{ opacity, y, visibility }}>
        <p className="font-semibold text-accent-text">{item.role}</p>
        <h3 className="mt-1 text-[clamp(3.25rem,15vw,5rem)] tracking-[-0.06em] md:text-[clamp(4.5rem,8.5vw,9rem)]">{item.name}</h3>
        <p className="mt-4 max-w-[38ch] leading-snug md:mt-7 md:text-xl">{item.body}</p>
        {product && (
          <div className="mt-5 flex items-center gap-4 md:mt-auto">
            <div className="relative size-14 md:size-20 overflow-hidden rounded-xl">
              <Image src={product.photo.src} alt="" fill sizes="80px" className="object-cover" />
            </div>
            <p className="leading-snug">
              <span className="block text-sm text-muted">{brand.copy.story.foundIn}</span>
              <span className="font-semibold">{product.name}</span>
            </p>
          </div>
        )}
      </m.div>
    </li>
  );
}
