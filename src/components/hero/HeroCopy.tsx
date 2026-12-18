import { brand } from "@/config/brand";

export function HeroCopy() {
  const { headline, cta } = brand.copy.hero;
  return (
    <div className="mx-auto flex h-full max-w-[90rem] flex-col justify-between px-5 pb-28 pt-24 md:justify-center md:gap-10 md:px-12 md:pb-12">
      <h1 className="text-[clamp(3.4rem,16.5vw,9.5rem)] leading-[0.92] tracking-[-0.035em] md:text-[clamp(5rem,10vw,10rem)]">
        {headline.map((line, i) => (
          <span key={line} className="rise block" style={{ animationDelay: `${120 + i * 110}ms` }}>
            {line}{" "}
          </span>
        ))}
      </h1>
      <div className="rise max-w-[11.5rem] md:max-w-xs" style={{ animationDelay: "520ms" }}>
        <p className="text-[0.95rem] leading-snug text-muted md:text-lg">
          <span lang="yo" className="font-semibold text-ink">{brand.nativeName}</span>: {brand.nativeMeaning}.{" "}
          {brand.tagline}
        </p>
        <a
          href="#routine"
          className="mt-5 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-on-accent transition-transform active:scale-95"
        >
          {cta}
        </a>
      </div>
    </div>
  );
}
