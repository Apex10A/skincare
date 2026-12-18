import type { Product } from "@/types/product";

const ROWS = 30;
/** Repeatable scatter in 0..1, rounded so server and client draw the same smear. */
const scatter = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return Math.round((v - Math.floor(v)) * 100) / 100;
};

const look = {
  gel: { ridge: 0.22, shine: 0.6, spread: 30 },
  clay: { ridge: 0.5, shine: 0.14, spread: 64 },
  cream: { ridge: 0.4, shine: 0.5, spread: 42 },
};

/** A swipe of product: overlapping bristle strokes, then ridges and shine on top. */
export function TextureSmear({ texture }: { texture: Product["texture"] }) {
  const { ridge, shine, spread } = look[texture.kind];
  const rows = Array.from({ length: ROWS }, (_, i) => {
    const y = 62 + i * 12.5;
    // Bristles lift off unevenly at both ends, with a slow swell so the edge reads as one swipe.
    const swell = Math.round(Math.sin(i / 4.5) * 14);
    const x0 = Math.round(34 + scatter(i + 1) * spread) + swell;
    const x1 = Math.round(366 - scatter(i + 31) * spread) + swell;
    const bow = Math.round((scatter(i + 61) - 0.5) * 14);
    return `M${x0} ${y + 34}C120 ${y - 34 + bow} 250 ${y + 62 + bow} ${x1} ${y - 30}`;
  });
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeLinecap="round">
        <g stroke={texture.base} strokeWidth="20">
          {rows.map((d) => <path key={d} d={d} />)}
        </g>
        <g stroke={texture.deep} opacity={ridge}>
          {rows.map((d, i) => (
            <path key={d} d={d} strokeWidth={Math.round(1 + scatter(i + 91) * 3)} transform={`translate(0 ${5 + (i % 3)})`} />
          ))}
        </g>
        <g stroke={texture.light} opacity={shine}>
          {rows.map((d, i) => (
            <path
              key={d}
              d={d}
              strokeWidth={Math.round(1 + scatter(i + 121) * 4)}
              pathLength="100"
              strokeDasharray={`${Math.round(18 + scatter(i + 151) * 50)} 100`}
              strokeDashoffset={-Math.round(8 + scatter(i + 181) * 34)}
              transform="translate(0 -3)"
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
