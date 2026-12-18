import { brand } from "@/config/brand";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[90rem] px-5 pb-36 pt-24 md:px-12">
      <p className="font-display text-[clamp(5rem,27vw,24rem)] leading-[0.8] tracking-[-0.05em] text-surface" aria-hidden="true">
        {brand.name}
      </p>
      <p className="mt-8 max-w-[52ch] text-muted">{brand.footer}</p>
    </footer>
  );
}
