import { useId } from "react";

export type IngredientArt = "hibiscus" | "petal" | "shea" | "turmeric";
type ArtProps = { className?: string };

const PETAL = "M100 100C70 84 50 52 62 24c5-12 17-12 23-5 5-11 25-11 30 0 6-7 18-7 23 5 12 28-8 60-38 76z";

function Hibiscus({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="100" cy="100" r="92">
          <stop offset="0" stopColor="var(--art-petal-deep)" />
          <stop offset=".45" stopColor="var(--art-petal)" />
          <stop offset="1" stopColor="var(--art-petal-light)" />
        </radialGradient>
      </defs>
      {[0, 72, 144, 216, 288].map((r) => (
        <g key={r} transform={`rotate(${r} 100 100)`}>
          <path d={PETAL} fill={`url(#${id})`} />
          <path
            d="M100 94C98 70 98 50 100 26M97 88C88 68 80 52 74 36M103 88c9-20 17-36 23-52"
            fill="none"
            stroke="var(--art-petal-deep)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity=".45"
          />
        </g>
      ))}
      <path d="M100 100c10-12 24-24 42-32" fill="none" stroke="var(--art-petal-light)" strokeWidth="5" strokeLinecap="round" />
      {[[122, 76], [130, 80], [130, 67], [138, 75], [139, 62], [147, 70], [148, 60]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="var(--art-pollen)" />
      ))}
    </svg>
  );
}

function Petal({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="52 8 96 96" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2=".3" y2="0">
          <stop offset="0" stopColor="var(--art-petal-deep)" />
          <stop offset=".6" stopColor="var(--art-petal)" />
          <stop offset="1" stopColor="var(--art-petal-light)" />
        </linearGradient>
      </defs>
      <path d={PETAL} fill={`url(#${id})`} />
      <path d="M100 94C98 70 98 50 100 26M97 88C88 68 80 52 74 36M103 88c9-20 17-36 23-52" fill="none" stroke="var(--art-petal-deep)" strokeWidth="1.2" strokeLinecap="round" opacity=".4" />
    </svg>
  );
}

function Shea({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".35" cy=".28" r=".8">
          <stop offset="0" stopColor="var(--art-nut-light)" />
          <stop offset=".5" stopColor="var(--art-nut)" />
          <stop offset="1" stopColor="var(--art-nut-deep)" />
        </radialGradient>
      </defs>
      <g transform="rotate(-24 100 100)">
        <path d="M100 22c36 0 58 36 58 80 0 46-24 76-58 76s-58-30-58-76c0-44 22-80 58-80z" fill={`url(#${id})`} />
        <path d="M118 28c24 14 34 44 32 78-2 34-16 58-38 68 10-26 14-50 14-76s-2-48-8-70z" fill="var(--art-butter)" opacity=".85" />
        <path d="M64 56c-8 14-10 30-9 46" fill="none" stroke="var(--art-butter)" strokeWidth="7" strokeLinecap="round" opacity=".55" />
      </g>
    </svg>
  );
}

function Turmeric({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".48" cy=".46" r=".56">
          <stop offset="0" stopColor="var(--art-root-light)" />
          <stop offset=".7" stopColor="var(--art-root)" />
          <stop offset="1" stopColor="var(--art-root-deep)" />
        </radialGradient>
      </defs>
      <path d="M104 20c34-2 70 24 76 62 5 34-12 74-46 90-32 14-76 8-98-22C16 122 18 78 42 50c16-19 36-29 62-30z" fill="var(--art-nut)" />
      <path d="M104 28c30-2 62 22 68 56 4 30-11 66-41 80-29 12-68 7-88-19-18-25-16-64 5-89 14-17 33-27 56-28z" fill={`url(#${id})`} />
      <path d="M102 56c22-1 42 14 45 37 2 20-8 42-28 50-20 7-45 3-57-14-11-17-9-41 4-56 9-11 21-16 36-17z" fill="none" stroke="var(--art-root-deep)" strokeWidth="2.5" opacity=".55" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d="M104 66v-9" transform={`rotate(${i * 25.7} 104 99)`} stroke="var(--art-root-light)" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      ))}
    </svg>
  );
}

const arts = { hibiscus: Hibiscus, petal: Petal, shea: Shea, turmeric: Turmeric };

export function Ingredient({ art, className }: { art: IngredientArt; className?: string }) {
  const Art = arts[art];
  return <Art className={className} />;
}
