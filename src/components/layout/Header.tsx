import { brand } from "@/config/brand";
import { nameScale } from "@/lib/format";
import { DayNightToggle } from "./DayNightToggle";

export function Header() {
  const { nav } = brand.copy;
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-ground">
      <div className="mx-auto flex h-16 max-w-[100rem] items-center gap-4 px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-12">
        <a href="#top" className="mr-auto flex items-center gap-2 whitespace-nowrap font-semibold tracking-[-0.04em]" style={{ fontSize: `${1.45 * nameScale(9)}rem` }}>
          <span className="size-[0.8em] rounded-full bg-accent" aria-hidden="true" />
          {brand.name}
        </a>
        <nav className="flex gap-4 text-[0.95rem] font-medium md:gap-8">
          <a className="py-3 hover:text-accent-text" href="#products">{nav.products}</a>
          <a className="py-3 hover:text-accent-text" href="#routine">{nav.routine}</a>
        </nav>
        <div className="md:justify-self-end">
          <DayNightToggle />
        </div>
      </div>
    </header>
  );
}
