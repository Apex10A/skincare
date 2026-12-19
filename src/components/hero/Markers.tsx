"use client";

import { brand } from "@/config/brand";
import { answer } from "@/state/routine";

/** Frames on the portrait. Tapping one answers the concern question and moves to the routine. */
export function Markers() {
  return brand.markers.map(({ label, concern, x, y }, i) => (
    <a
      key={concern}
      href="#routine"
      className="marker"
      style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${900 + i * 140}ms` }}
      onClick={() => answer({ concern })}
    >
      <span>
        <span className="sr-only">{brand.copy.hero.markerHint} </span>
        {label}
      </span>
    </a>
  ));
}
