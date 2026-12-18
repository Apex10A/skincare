import { useId, type ReactNode } from "react";
import { brand } from "@/config/brand";
import { nameScale } from "@/lib/format";
import type { VesselKind } from "@/types/product";

type Props = {
  kind: VesselKind;
  /** Short line under the brand name on the label. */
  caption: string;
  /** Liquid or pack tint. */
  tint: string;
  className?: string;
};

/** Stand-in packaging, drawn in one 240 x 420 frame so every product shares a baseline. */
export function Vessel({ kind, caption, tint, className }: Props) {
  const id = useId();
  const glass = `${id}g`;
  const cap = `${id}c`;
  const paper = `${id}p`;

  const label = (x: number, y: number, w: number, h: number, size = 25) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={`url(#${paper})`} />
      <circle cx={x + w / 2} cy={y + h * 0.26} r={h * 0.1} fill="var(--art-cap)" />
      <text
        x={x + w / 2}
        y={y + h * 0.62}
        textAnchor="middle"
        fontSize={size * nameScale(6)}
        fill="var(--art-label-ink)"
        style={{ fontFamily: "var(--font-display-face)" }}
      >
        {brand.name}
      </text>
      <text
        x={x + w / 2}
        y={y + h * 0.82}
        textAnchor="middle"
        fontSize={size * 0.42}
        fill="var(--art-label-ink)"
      >
        {caption}
      </text>
    </g>
  );

  const shapes: Record<VesselKind, ReactNode> = {
    dropper: (
      <>
        <path d="M100 62V28c0-14 8-22 20-22s20 8 20 22v34z" fill="var(--art-glass-deep)" />
        <path d="M108 56V30c0-8 4-13 9-15v41z" fill="var(--art-glass-light)" opacity=".5" />
        <rect x="88" y="58" width="64" height="54" rx="5" fill={`url(#${cap})`} />
        <path d="M96 112h48v16c0 12 52 18 52 58v204c0 14-10 24-24 24H68c-14 0-24-10-24-24V186c0-40 52-46 52-58z" fill={`url(#${glass})`} />
        <path d="M54 214h132v172c0 10-7 18-17 18H71c-10 0-17-8-17-18z" fill={tint} opacity=".34" />
        <path d="M117 112h6v196l-3 8-3-8z" fill="var(--art-label)" opacity=".22" />
        <path d="M60 196c0-20 18-30 32-40-10 14-18 26-18 48v178c-8 0-14-5-14-13z" fill="#fff" opacity=".24" />
        <path d="M182 200c2 4 3 9 3 16v160c0 7-2 12-5 15z" fill="#fff" opacity=".14" />
        {label(64, 232, 112, 122)}
      </>
    ),
    pump: (
      <>
        <path d="M62 40c0-8 6-12 14-12h62c10 0 16 5 16 13v7h-30v18h-12V48H62z" fill={`url(#${cap})`} />
        <rect x="90" y="64" width="60" height="42" rx="5" fill={`url(#${cap})`} />
        <path d="M74 106h92c20 0 32 14 32 32v252c0 14-10 24-24 24H66c-14 0-24-10-24-24V138c0-18 12-32 32-32z" fill={`url(#${glass})`} />
        <path d="M52 168h136v218c0 10-7 18-17 18H69c-10 0-17-8-17-18z" fill={tint} opacity=".4" />
        <path d="M56 142c0-12 8-20 20-20-5 6-7 12-7 22v246c-8-1-13-6-13-14z" fill="#fff" opacity=".26" />
        {label(62, 206, 116, 128)}
      </>
    ),
    jar: (
      <>
        <path d="M30 222h180c10 0 16 8 16 18v134c0 24-16 40-40 40H54c-24 0-40-16-40-40V240c0-10 6-18 16-18z" fill={`url(#${glass})`} />
        <path d="M28 246h184v126c0 18-12 30-30 30H58c-18 0-30-12-30-30z" fill={tint} opacity=".42" />
        <path d="M28 244h14v126c0 12 4 20 10 26-14-3-24-12-24-28z" fill="#fff" opacity=".26" />
        <rect x="18" y="160" width="204" height="66" rx="9" fill={`url(#${cap})`} />
        <path d="M27 160h186c5 0 9 4 9 9H18c0-5 4-9 9-9z" fill="var(--art-cap-light)" opacity=".7" />
        {label(60, 262, 120, 114)}
      </>
    ),
    pot: (
      <>
        <path d="M32 236h176c8 0 12 5 11 13l-16 137c-2 17-14 28-31 28H68c-17 0-29-11-31-28L21 249c-1-8 3-13 11-13z" fill={`url(#${glass})`} />
        <path d="M34 252h14l12 132c1 10 4 16 9 20-12-2-20-9-21-20z" fill="#fff" opacity=".2" />
        <path d="M26 214c0-20 42-32 94-32s94 12 94 32v24H26z" fill={`url(#${cap})`} />
        <ellipse cx="120" cy="180" rx="17" ry="13" fill={`url(#${cap})`} />
        <path d="M38 208c8-11 38-19 76-20-30 5-52 12-62 24z" fill="var(--art-cap-light)" opacity=".6" />
        {label(64, 266, 112, 112)}
      </>
    ),
    tube: (
      <>
        <path d="M62 26h116c5 0 8 3 8 8l8 280c0 8-5 14-13 14H59c-8 0-13-6-13-14l8-280c0-5 3-8 8-8z" fill="var(--art-label)" />
        <path d="M54 40h132l2 34H52z" fill={tint} />
        <path d="M60 26h120v13H60z" fill="var(--art-label-ink)" opacity=".16" />
        <path d="M66 84h14l-5 238H58z" fill="#fff" opacity=".6" />
        <path d="M172 84h13l7 232c0 5-3 9-8 10z" fill="var(--art-label-ink)" opacity=".1" />
        <rect x="70" y="328" width="100" height="86" rx="9" fill={`url(#${cap})`} />
        {label(62, 136, 116, 126)}
      </>
    ),
  };

  return (
    <svg viewBox="0 0 240 420" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={glass} x1="0" x2="1">
          <stop offset="0" stopColor="var(--art-glass-deep)" />
          <stop offset=".28" stopColor="var(--art-glass)" />
          <stop offset=".62" stopColor="var(--art-glass-light)" />
          <stop offset="1" stopColor="var(--art-glass-deep)" />
        </linearGradient>
        <linearGradient id={cap} x1="0" x2="1">
          <stop offset="0" stopColor="var(--art-cap-deep)" />
          <stop offset=".3" stopColor="var(--art-cap-light)" />
          <stop offset=".55" stopColor="var(--art-cap)" />
          <stop offset="1" stopColor="var(--art-cap-deep)" />
        </linearGradient>
        <linearGradient id={paper} x1="0" x2="1">
          <stop offset="0" stopColor="var(--art-butter)" />
          <stop offset=".45" stopColor="var(--art-label)" />
          <stop offset="1" stopColor="var(--art-butter)" />
        </linearGradient>
      </defs>
      {shapes[kind]}
    </svg>
  );
}
