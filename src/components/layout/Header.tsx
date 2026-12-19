"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { brand } from "@/config/brand";
import { nameScale } from "@/lib/format";
import { DayNightToggle } from "./DayNightToggle";
import { MobileMenu } from "./MobileMenu";

/**
 * Phones get a floating bar that steps aside while you scroll down, returns as you scroll up, and grows
 * into the menu. Wider screens get a plain full-width bar. The phone styles are .bar in globals.css.
 */
export function Header() {
  const { nav } = brand.copy;
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [lifted, setLifted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const turn = useRef(0);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setLifted(y > 24);
    // `turn` is where the current direction began, so a small wobble of the thumb changes nothing.
    const down = y > (scrollY.getPrevious() ?? 0);
    if (down === away) turn.current = y;
    if (Math.abs(y - turn.current) < 24 && y > 80) return;
    setAway(down && y > 80);
    if (down) setOpen(false);
  });

  return (
    <>
      <AnimatePresence>
        {open && (
          <m.div
            aria-hidden="true"
            className="fixed inset-0 z-45 bg-[rgb(0_0_0/0.45)] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
      <header
        className="bar fixed z-50 md:inset-x-0 md:top-0 md:z-30 md:bg-ground"
        data-away={away && !open}
        data-lifted={lifted || open}
        onFocus={() => setAway(false)}
        onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !open) return;
          setOpen(false);
          button.current?.focus();
        }}
      >
        <div className="mx-auto flex h-14 max-w-[100rem] items-center pl-4 pr-1.5 md:grid md:h-16 md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-12">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="mr-auto flex min-h-11 items-center gap-2 whitespace-nowrap font-semibold tracking-[-0.04em]"
            style={{ fontSize: `${1.45 * nameScale(9)}rem` }}
          >
            <span className="size-[0.8em] rounded-full bg-accent" aria-hidden="true" />
            {brand.name}
          </a>
          <nav className="hidden gap-8 text-[0.95rem] font-medium md:flex">
            <a className="py-3 hover:text-accent-text" href="#products">{nav.products}</a>
            <a className="py-3 hover:text-accent-text" href="#routine">{nav.routine}</a>
          </nav>
          <div className="md:justify-self-end">
            <DayNightToggle />
          </div>
          <button
            ref={button}
            type="button"
            aria-label={open ? nav.close : nav.open}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="menu-button ml-3 grid size-11 place-items-center rounded-xl bg-ink text-ground transition-transform active:scale-90 md:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 7h14" />
              <path d="M3 13h14" />
            </svg>
          </button>
        </div>
        <div id="menu" className="md:hidden">
          <AnimatePresence>{open && <MobileMenu onChoose={() => setOpen(false)} />}</AnimatePresence>
        </div>
      </header>
    </>
  );
}
