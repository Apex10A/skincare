"use client";

import { useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { brand } from "@/config/brand";

const words = brand.copy.statement.split(" ");
const photos = brand.photos.statement;

/**
 * Where each photo lands, measured from the middle of the screen: [x in vw, y in svh] on phones, then on
 * wider screens. `pile` and `tilt` are its angle in the pile and once it has landed.
 */
const places = [
  { phone: [-31, -31], wide: [-37, -25], pile: -14, tilt: -6, size: "w-24 md:w-40" },
  { phone: [2, -32], wide: [3, -31], pile: 9, tilt: 4, size: "w-20 md:w-28" },
  { phone: [33, -29], wide: [36, -22], pile: 16, tilt: 7, size: "w-20 md:w-36" },
  { phone: [-32, 29], wide: [-33, 25], pile: -8, tilt: 5, size: "w-20 md:w-36" },
  { phone: [1, 34], wide: [-3, 35], pile: 5, tilt: -4, size: "w-20 md:w-28" },
  { phone: [31, 30], wide: [37, 24], pile: -3, tilt: -5, size: "w-24 md:w-40" },
];

/** The photos arrive as one pile, deal themselves out to the edges, and the sentence fills the space they leave. */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const textOpacity = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);
  return (
    <section ref={ref} className="statement relative">
      <div className="statement-pin px-5 md:px-12">
        <m.p
          className="statement-text max-w-[17ch] text-center text-[clamp(2.1rem,9.2vw,3rem)] font-medium leading-[1.02] tracking-[-0.05em] md:max-w-[22ch] md:text-[clamp(3rem,5vw,5.5rem)]"
          style={{ opacity: textOpacity }}
        >
          {words.map((word, i) => (
            <Word key={i} index={i} progress={scrollYProgress}>
              {word}
            </Word>
          ))}
        </m.p>
        {photos.map((src, i) => (
          <Photo key={src} src={src} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

function Word({ children, index, progress }: { children: string; index: number; progress: MotionValue<number> }) {
  const start = 0.33 + (index / words.length) * 0.54;
  const opacity = useTransform(progress, [start, start + 0.08], [0.14, 1]);
  return (
    <>
      <m.span className="word" style={{ opacity }}>{children}</m.span>{" "}
    </>
  );
}

function Photo({ src, index, progress }: { src: string; index: number; progress: MotionValue<number> }) {
  const { phone, wide, pile, tilt, size } = places[index % places.length];
  // The top photo leaves first. After landing, each one keeps drifting outwards a little.
  const start = 0.02 + (photos.length - 1 - index) * 0.018;
  const target = useTransform(progress, [start, start + 0.24, 1], [0, 1, 1.1]);
  const spread = useSpring(target, { stiffness: 130, damping: 19, mass: 0.7 });
  const place = {
    "--x": `${phone[0]}vw`, "--y": `${phone[1]}svh`,
    "--wide-x": `${wide[0]}vw`, "--wide-y": `${wide[1]}svh`,
    "--pile": `${pile}deg`, "--tilt": `${tilt}deg`,
  } as CSSProperties;
  return (
    <div className="statement-place" style={place}>
      <m.div className={`statement-photo relative aspect-4/5 overflow-hidden rounded-xl ${size}`} style={{ "--spread": spread } as MotionStyle}>
        <Image src={src} alt="" fill sizes="(min-width: 768px) 240px, 150px" className="object-cover" />
      </m.div>
    </div>
  );
}
