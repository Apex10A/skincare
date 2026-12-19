import { Hanken_Grotesk } from "next/font/google";

// When swapping fonts, check that the new one contains the currency symbol and any
// accented letters in the brand name. Many Google fonts lack ₦ and ọ/ẹ.
// The "vietnamese" subset is what carries ọ and ẹ here.
const text = Hanken_Grotesk({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-text-face",
});

export const fontVariables = text.variable;
