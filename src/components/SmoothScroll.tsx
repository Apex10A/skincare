"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Eases wheel and trackpad scrolling. Touch keeps the phone's own scrolling, which is already
 * smooth and cheaper. Lenis switches its easing off for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085 });
    return () => lenis.destroy();
  }, []);
  return null;
}
