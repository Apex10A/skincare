import { brand } from "@/config/brand";

export const formatPrice = (n: number) =>
  brand.currencySymbol + Math.round(n).toLocaleString("en-US");

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
