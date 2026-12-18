import { brand } from "@/config/brand";

export const formatPrice = (n: number) =>
  brand.currencySymbol + Math.round(n).toLocaleString("en-US");

/** Scale (up to 1) that keeps the brand name inside a space drawn for `letters` characters. */
export const nameScale = (letters: number) => Math.min(1, letters / brand.name.length);

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
