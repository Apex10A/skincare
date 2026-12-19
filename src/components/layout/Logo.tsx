import { brand } from "@/config/brand";

/** Letters in the text colour, dots in the accent. Size it with a height or width class. */
export function Logo({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  const { viewBox, letters, dots, dotRadius } = brand.logo;
  const name = decorative ? { "aria-hidden": true } : { role: "img", "aria-label": brand.name };
  return (
    <svg viewBox={viewBox} className={className} {...name}>
      <path d={letters} fill="currentColor" />
      {dots.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={dotRadius} className="fill-accent" />
      ))}
    </svg>
  );
}
