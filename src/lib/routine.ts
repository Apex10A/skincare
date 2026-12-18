import { STEPS, type Concern, type Product, type SkinType, type Time } from "@/types/product";
import type { RoutineState } from "@/state/routine";

export const fitsTime = (p: Product, time: Time) => p.time === time || p.time === "both";

const byStep = (a: Product, b: Product) => STEPS.indexOf(a.step) - STEPS.indexOf(b.step);

/**
 * The best product for each step, in order. A step with nothing suitable for
 * this skin type is left out: a shorter routine beats an unsuitable product.
 */
export function suggest<P extends Product>(all: P[], skin: SkinType, concern: Concern, time: Time): P[] {
  // Helping with the concern counts most; then prefer something made for this time of day.
  const score = (p: Product) => (p.concerns.includes(concern) ? 2 : 0) + (p.time === time ? 1 : 0);
  return STEPS.flatMap((step) => {
    const fits = all.filter((p) => p.step === step && fitsTime(p, time) && p.skinTypes.includes(skin));
    return fits.sort((a, b) => score(b) - score(a)).slice(0, 1);
  });
}

/** What the visitor sees: their edited list if they changed it, otherwise the suggestion. */
export function currentRoutine<P extends Product>(all: P[], state: RoutineState, time: Time): P[] {
  const { skin, concern, edits } = state;
  if (!skin || !concern) return [];
  const ids = edits[time];
  return ids ? all.filter((p) => ids.includes(p.id) && fitsTime(p, time)).sort(byStep) : suggest(all, skin, concern, time);
}
