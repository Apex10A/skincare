import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";

// When swapping fonts, check that the text font contains the currency symbol
// and any accented letters in the brand name. Many Google fonts lack ₦ and ọ/ẹ.
// Young Serif (SIL Open Font License) is self-hosted because the Google Fonts
// web version leaves out ọ and ẹ, which the Yoruba name needs.
const display = localFont({
  src: "./fonts/young-serif.woff2",
  weight: "400",
  variable: "--font-display-face",
});

const text = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-text-face",
});

export const fontVariables = `${display.variable} ${text.variable}`;
