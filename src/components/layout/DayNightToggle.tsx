"use client";

import { brand } from "@/config/brand";
import { setMode, useMode } from "@/state/theme";

/** The sun's rays fold away while a shadow slides over the disc, leaving a moon. Styled in globals.css. */
export function DayNightToggle() {
  const night = useMode() === "night";
  const { toDay, toNight } = brand.copy.nav;
  return (
    <button
      type="button"
      aria-label={night ? toDay : toNight}
      onClick={(e) => setMode(night ? "day" : "night", e.currentTarget)}
      className="sky -mr-2 grid size-12 place-items-center rounded-full text-ink"
      data-night={night}
    >
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <mask id="sky-moon">
          <rect width="32" height="32" fill="#fff" />
          <circle className="sky-shadow" cx="21" cy="12" r="8" fill="#000" />
        </mask>
        <g className="sky-rays" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M16 2.5v3.2" transform={`rotate(${i * 45} 16 16)`} />
          ))}
        </g>
        <circle className="sky-disc" cx="16" cy="16" r="7" fill="currentColor" mask="url(#sky-moon)" />
      </svg>
    </button>
  );
}
