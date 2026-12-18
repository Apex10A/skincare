import { createStore } from "./createStore";

/** Product id to quantity. */
export type Cart = Record<string, number>;

const isCart = (v: unknown): v is Cart =>
  typeof v === "object" &&
  v !== null &&
  !Array.isArray(v) &&
  Object.values(v).every((n) => Number.isInteger(n) && n > 0);

const store = createStore<Cart>({}, "storefront-cart", isCart);
export const useCart = store.use;

export function setQuantity(id: string, quantity: number) {
  const next = { ...store.get() };
  if (quantity > 0) next[id] = Math.min(quantity, 99);
  else delete next[id];
  store.set(next);
}

/** Adds any of these that aren't in the order yet. */
export function addMissing(ids: string[]) {
  store.set({ ...Object.fromEntries(ids.map((id) => [id, 1])), ...store.get() });
}

export const clearCart = () => store.set({});
