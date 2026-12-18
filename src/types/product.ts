export const STEPS = ["cleanse", "treat", "moisturise", "protect"] as const;
export const SKIN_TYPES = ["oily", "dry", "combination", "sensitive"] as const;
export const CONCERNS = ["dark spots", "breakouts", "dullness", "dryness"] as const;

export type Step = (typeof STEPS)[number];
export type SkinType = (typeof SKIN_TYPES)[number];
export type Concern = (typeof CONCERNS)[number];
export type Time = "am" | "pm";
export type VesselKind = "pump" | "jar" | "dropper" | "tube" | "pot";
export type TextureKind = "gel" | "clay" | "cream";

export type Product = {
  id: string;
  name: string;
  price: number;
  step: Step;
  time: Time | "both";
  skinTypes: SkinType[];
  concerns: Concern[];
  keyIngredients: string[];
  description: string;
  /** File name expected in /public/products. An SVG stands in until it exists. */
  image: string;
  vessel: VesselKind;
  texture: { kind: TextureKind; base: string; light: string; deep: string; note: string };
};

/** A product with its image resolved on the server: a URL, or null for the SVG. */
export type ShopProduct = Product & { imageSrc: string | null };
