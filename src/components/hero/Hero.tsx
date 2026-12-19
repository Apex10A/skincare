"use client";

import { useInView, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef } from "react";
import { brand } from "@/config/brand";
import { usePointerDrift } from "@/hooks/usePointerDrift";
import { HeroCopy } from "./HeroCopy";
import { Markers } from "./Markers";

/** The portrait stays pinned and leans in as the page starts to scroll. */
export function Hero({ productCount }: { productCount: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { x, y } = usePointerDrift(inView);

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const copyOpacity = useTransform(scrollYProgress, [0.1, 0.7], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);
  const copyVisibility = useTransform(copyOpacity, (o) => (o === 0 ? "hidden" : "visible"));
  const driftX = useTransform(x, (v) => v * -12);
  const driftY = useTransform(y, (v) => v * -8);

  const { hero } = brand.photos;
  return (
    <section ref={ref} className="hero relative">
      <div className="hero-pin">
        <div className="hero-glow" />
        <div className="portrait">
          <m.div className="portrait-zoom" style={{ scale, x: driftX, y: driftY }}>
            <div className="lean-in relative h-full">
              <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(min-width: 768px) 80svh, 55svh" preload className="h-full w-full" />
              <Markers />
            </div>
          </m.div>
        </div>
        <m.div
          className="hero-copy pointer-events-none absolute inset-0"
          style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}
        >
          <HeroCopy productCount={productCount} />
        </m.div>
      </div>
    </section>
  );
}
