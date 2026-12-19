"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/config/brand";
import { useMode } from "@/state/theme";

/**
 * A silent loop over a still of its own first frame, so the hero is complete before the video arrives.
 * The video is skipped for reduced motion and data saver, and paused whenever it is off screen.
 */
export function HeroVideo({ active }: { active: boolean }) {
  const { hero } = brand.photos;
  const mode = useMode();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const time = useRef(0);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (reduced || connection?.saveData) return;
    // After the page has loaded, so the video never competes with it.
    const start = () => setAllowed(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduced]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Refused in some battery-saver modes. The still stays in view then.
    if (active) video.play().catch(() => {});
    else video.pause();
  }, [active, allowed, mode]);

  return (
    <>
      {(["day", "night"] as const).map((m) => (
        <Image
          key={m}
          src={hero[m].still}
          alt={m === "day" ? hero.alt : ""}
          width={hero.width}
          height={hero.height}
          sizes="(min-width: 768px) 110svh, 85svh"
          preload={m === "day"}
          className={`hero-still hero-still-${m} absolute inset-0 h-full w-full`}
        />
      ))}
      {allowed && !reduced && (
        <video
          key={mode}
          ref={ref}
          src={hero[mode].video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full transition-opacity duration-300"
          style={{ opacity: playing ? 1 : 0 }}
          // Day and night are separate files: carry on from the same moment in the other one.
          onLoadedMetadata={(e) => (e.currentTarget.currentTime = time.current)}
          onTimeUpdate={(e) => (time.current = e.currentTarget.currentTime)}
          onPlaying={() => setPlaying(true)}
          onEmptied={() => setPlaying(false)}
        />
      )}
    </>
  );
}
