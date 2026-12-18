import { brand } from "@/config/brand";

export function HeroCopy() {
  const { headline, cta } = brand.copy.hero;
  return (
    <div className="mx-auto flex h-full max-w-[90rem] flex-col px-5 pb-[9svh] pt-24 md:justify-center md:px-12 md:pb-12">
      <h1 className="text-[clamp(3.4rem,16.5vw,9.5rem)] leading-[0.92] tracking-[-0.035em] md:text-[clamp(5rem,10vw,10rem)]">
        {headline.map((line, i) => (
          <span key={line} className="rise block" style={{ animationDelay: `${120 + i * 110}ms` }}>
            {line}{" "}
          </span>
        ))}
      </h1>
      <p
        className="rise mt-5 max-w-[19rem] leading-snug text-muted md:mt-10 md:max-w-xs md:text-lg"
        style={{ animationDelay: "480ms" }}
      >
        <span lang="yo" className="font-display text-[1.1em] text-ink">{brand.nativeName}</span>, {brand.nativeMeaning}.{" "}
        {brand.tagline}
      </p>
      <a
        href="#routine"
        className="rise mt-auto inline-flex min-h-13 items-center self-start whitespace-nowrap rounded-full bg-accent px-6 font-semibold text-on-accent transition-transform active:scale-95 md:mt-8"
        style={{ animationDelay: "600ms" }}
      >
        {cta}
      </a>
    </div>
  );
}
