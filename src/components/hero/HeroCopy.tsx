import { brand } from "@/config/brand";
import { SKIN_TYPES } from "@/types/product";

export function HeroCopy({ productCount }: { productCount: number }) {
  const { headline, cta, facts } = brand.copy.hero;
  const rows = [
    [productCount, facts.products],
    [SKIN_TYPES.length, facts.skinTypes],
    [2, facts.routines],
  ];
  return (
    <div className="mx-auto flex h-full max-w-[100rem] items-end justify-between px-5 pb-7 md:px-12 md:pb-14">
      <div>
        <h1 className="text-[clamp(3rem,14.5vw,4.5rem)] leading-[0.92] tracking-[-0.06em] md:text-[clamp(4rem,6.6vw,7.5rem)]">
          {headline.map((line, i) => (
            <span key={line} className="rise block" style={{ animationDelay: `${120 + i * 90}ms` }}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="rise mt-4 max-w-[20rem] leading-snug text-muted md:mt-7" style={{ animationDelay: "420ms" }}>
          <span lang="yo" className="font-semibold text-ink">{brand.nativeName}</span>, {brand.nativeMeaning}. {brand.tagline}
        </p>
        <a
          href="#routine"
          className="rise pointer-events-auto mt-5 inline-flex min-h-13 items-center whitespace-nowrap rounded-xl bg-accent px-6 font-semibold text-on-accent transition-transform active:scale-95 md:mt-7"
          style={{ animationDelay: "520ms" }}
        >
          {cta}
        </a>
      </div>
      <dl className="hidden gap-7 text-right md:grid">
        {rows.map(([value, label], i) => (
          <div key={label} className="rise flex flex-col-reverse" style={{ animationDelay: `${600 + i * 90}ms` }}>
            <dt className="ml-auto max-w-[9rem] text-sm leading-tight text-muted">{label}</dt>
            <dd className="text-4xl font-medium tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
