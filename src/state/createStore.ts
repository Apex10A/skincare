import { useSyncExternalStore } from "react";

/**
 * A tiny shared store. With a `key` it is saved to localStorage. The server and
 * the first client render always see `initial`, so hydration stays consistent.
 */
export function createStore<T>(initial: T, key?: string, isValid?: (v: unknown) => v is T) {
  let value = initial;
  let loaded = !key;
  const listeners = new Set<() => void>();

  const get = () => {
    if (!loaded && key && typeof window !== "undefined") {
      loaded = true;
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
        if (isValid?.(saved)) value = saved;
      } catch {
        // Storage blocked or corrupt: carry on with the initial value.
      }
    }
    return value;
  };

  const set = (next: T) => {
    get();
    value = next;
    if (key) {
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Private mode or full storage: the page still works, it just won't be remembered.
      }
    }
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => void listeners.delete(l);
  };

  return { get, set, use: () => useSyncExternalStore(subscribe, get, () => initial) };
}
