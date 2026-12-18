/** Shared motion feel: everything that lands uses `settle`, everything that slides uses `glide`. */
export const settle = { type: "spring", stiffness: 260, damping: 24, mass: 0.9 } as const;
export const glide = { type: "spring", stiffness: 170, damping: 26 } as const;
