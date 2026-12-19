"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef } from "react";
import { brand } from "@/config/brand";

const words = brand.copy.statement.split(" ");

/** Position, tilt and how far each small photo travels while the sentence fills in. */
const places = [
  { className: "left-[7%] top-[13%] w-24 -rotate-6 md:left-[12%] md:top-[12%] md:w-36", travel: 60 },
  { className: "right-[8%] top-[10%] w-20 rotate-6 md:right-[14%] md:top-[9%] md:w-32", travel: 130 },
  { className: "bottom-[11%] left-[12%] w-20 rotate-3 md:bottom-[9%] md:left-[20%] md:w-32", travel: 110 },
  { className: "bottom-[8%] right-[10%] w-28 -rotate-3 md:bottom-[8%] md:right-[18%] md:w-40", travel: 70 },
];

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const { scrollYProgress: passing } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section ref={ref} className="statement relative">
      <div className="statement-pin px-5 md:px-12">
        {brand.photos.statement.map((src, i) => (
          <Photo key={src} src={src} place={places[i % places.length]} progress={passing} />
        ))}
        <p className="max-w-[17ch] text-center text-[clamp(2.1rem,9.2vw,3rem)] font-medium leading-[1.02] tracking-[-0.05em] md:max-w-[22ch] md:text-[clamp(3rem,5vw,5.5rem)]">
          {words.map((word, i) => (
            <Word key={i} index={i} progress={scrollYProgress}>
              {word}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({ children, index, progress }: { children: string; index: number; progress: MotionValue<number> }) {
  const start = (index / words.length) * 0.82;
  const opacity = useTransform(progress, [start, start + 0.1], [0.14, 1]);
  return (
    <>
      <m.span className="word" style={{ opacity }}>{children}</m.span>{" "}
    </>
  );
}

function Photo({ src, place, progress }: { src: string; place: (typeof places)[number]; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [place.travel, -place.travel]);
  return (
    <div className={`absolute ${place.className}`}>
      <m.div className="statement-photo relative aspect-4/5 overflow-hidden rounded-xl" style={{ y }}>
        <Image src={src} alt="" fill sizes="160px" className="object-cover" />
      </m.div>
    </div>
  );
}
