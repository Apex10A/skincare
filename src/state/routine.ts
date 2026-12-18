import { CONCERNS, SKIN_TYPES, type Concern, type SkinType, type Time } from "@/types/product";
import { createStore } from "./createStore";

export type RoutineState = {
  skin: SkinType | null;
  concern: Concern | null;
  /** Product ids per time of day, once the visitor changes the suggestion. */
  edits: Partial<Record<Time, string[]>>;
};

const initial: RoutineState = { skin: null, concern: null, edits: {} };

const isIds = (v: unknown) =>
  v === undefined || (Array.isArray(v) && v.every((id) => typeof id === "string"));
const isRoutine = (v: unknown): v is RoutineState => {
  if (typeof v !== "object" || v === null) return false;
  const { skin, concern, edits } = v as RoutineState;
  return (
    (skin === null || SKIN_TYPES.includes(skin)) &&
    (concern === null || CONCERNS.includes(concern)) &&
    typeof edits === "object" &&
    edits !== null &&
    isIds(edits.am) &&
    isIds(edits.pm)
  );
};

const store = createStore<RoutineState>(initial, "storefront-routine", isRoutine);
export const useRoutine = store.use;

/** A new answer gives a fresh suggestion, so earlier edits are dropped. */
export const answer = (pick: Partial<Pick<RoutineState, "skin" | "concern">>) =>
  store.set({ ...store.get(), ...pick, edits: {} });

export const editRoutine = (time: Time, ids: string[]) => {
  const s = store.get();
  store.set({ ...s, edits: { ...s.edits, [time]: ids } });
};

export const clearRoutine = () => store.set(initial);
