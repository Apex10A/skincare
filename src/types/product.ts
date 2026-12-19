export const STEPS = ["cleanse", "treat", "moisturise", "protect"] as const;
export const SKIN_TYPES = ["oily", "dry", "combination", "sensitive"] as const;
export const CONCERNS = ["dark spots", "breakouts", "dullness", "dryness"] as const;

export type Step = (typeof STEPS)[number];
export type SkinType = (typeof SKIN_TYPES)[number];
export type Concern = (typeof CONCERNS)[number];
export type Time = "am" | "pm";
export type Photo = { src: string; alt: string };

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
  photo: Photo;
  /** The second photo, wiped across on hover or tap. */
  onSkin: Photo & { note: string };
};

export type Ingredient = { name: string; role: string; body: string; photo: Photo; productId: string };
