"use client";

import { useEffect } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

const clamp = (n: number) => Math.max(-1, Math.min(1, n));
const spring = { stiffness: 45, damping: 18, mass: 1 };

/**
 * Pointer position, or device tilt on phones, as two smoothed values from -1 to 1.
 * iOS only reports tilt after a permission prompt, so iPhones keep the ambient drift alone.
 */
export function usePointerDrift(active: boolean) {
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, spring);
  const y = useSpring(rawY, spring);

  useEffect(() => {
    if (!active || reduced) return;

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(clamp((e.clientX / window.innerWidth) * 2 - 1));
      rawY.set(clamp((e.clientY / window.innerHeight) * 2 - 1));
    };
    // The way the phone is first held counts as level.
    let rest: { b: number; g: number } | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      rest ??= { b: e.beta, g: e.gamma };
      rawX.set(clamp((e.gamma - rest.g) / 22));
      rawY.set(clamp((e.beta - rest.b) / 22));
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, [active, reduced, rawX, rawY]);

  return { x, y };
}
