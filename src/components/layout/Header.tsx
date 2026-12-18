import { brand } from "@/config/brand";
import { nameScale } from "@/lib/format";
import { DayNightToggle } from "./DayNightToggle";

export function Header() {
  const { nav } = brand.copy;
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 bg-linear-to-b from-ground via-ground/80 to-transparent pb-5">
      <div className="pointer-events-auto mx-auto flex h-16 max-w-[90rem] items-center gap-4 px-5 md:gap-8 md:px-12">
        <a href="#top" className="mr-auto whitespace-nowrap font-display tracking-tight" style={{ fontSize: `${1.5 * nameScale(9)}rem` }}>
          {brand.name}
        </a>
        <nav className="flex gap-4 text-[0.95rem] font-medium md:gap-8">
          <a className="py-3 hover:text-accent-text" href="#products">{nav.products}</a>
          <a className="py-3 hover:text-accent-text" href="#routine">{nav.routine}</a>
        </nav>
        <DayNightToggle />
      </div>
    </header>
  );
}
