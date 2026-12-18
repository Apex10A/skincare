import { flushSync } from "react-dom";
import { brand, type Mode } from "@/config/brand";
import { createStore } from "./createStore";

const store = createStore<Mode>("day");
export const useMode = store.use;

function apply(mode: Mode) {
  document.documentElement.dataset.theme = mode;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", brand.palette[mode].ground);
  flushSync(() => store.set(mode));
}

/** Switches mode, spreading the new palette outwards from `origin` where the browser can. */
export function setMode(mode: Mode, origin?: Element | null) {
  if (mode === store.get()) return;
  if (!document.startViewTransition) return apply(mode);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !origin) {
    document.startViewTransition(() => apply(mode));
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;
  root.dataset.spread = "";
  const transition = document.startViewTransition(() => apply(mode));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.65, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {}); // Skipped transitions (a quick second tap) still apply the palette.
  transition.finished.finally(() => delete root.dataset.spread);
}
