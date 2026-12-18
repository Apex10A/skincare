import { Bricolage_Grotesque, Young_Serif } from "next/font/google";

// When swapping fonts, check that the text font contains the currency symbol
// and any accented letters in the brand name. Many Google fonts lack ₦ and ọ/ẹ.
const display = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
});

const text = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-text-face",
});

export const fontVariables = `${display.variable} ${text.variable}`;
