import type { Concern } from "@/types/product";

/**
 * Everything client-specific lives here. To re-skin the site, edit this file,
 * `fonts.ts` beside it, and the two files in `src/data`.
 */
export type Palette = {
  ground: string;
  surface: string;
  ink: string;
  muted: string;
  /** Filled buttons and selected chips. */
  accent: string;
  /** The same hue, tuned to be readable as small text on the ground colour. */
  accentText: string;
  onAccent: string;
  gold: string;
  line: string;
  /** Soft light behind the hero portrait. */
  glow: string;
  /** Panel colour beside the ingredient photos. */
  tint: string;
};

export const brand = {
  name: "Imole",
  nativeName: "Ìmọ́lẹ̀",
  nativeMeaning: "“light” in Yoruba",
  tagline: "Skincare made with hibiscus, shea and turmeric.",
  locale: "en-NG",
  currencySymbol: "₦",

  /**
   * Digits only, with country code, e.g. "2348012345678".
   * Empty: WhatsApp opens with the message ready and the visitor picks a contact.
   */
  whatsappNumber: "",

  palette: {
    day: {
      ground: "#FFFFFF",
      surface: "#F5F4F2",
      ink: "#15120F",
      muted: "#6A645E",
      accent: "#FFC24D",
      accentText: "#8A5200",
      onAccent: "#15120F",
      gold: "#EFA42C",
      line: "#DEDAD5",
      glow: "#FFE9C4",
      tint: "#FFE6B8",
    },
    night: {
      ground: "#0E0B09",
      surface: "#1D1815",
      ink: "#F7F3EE",
      muted: "#ADA49C",
      accent: "#FFC24D",
      accentText: "#FFC24D",
      onAccent: "#15120F",
      gold: "#EFA42C",
      line: "#3A322C",
      glow: "#4A2C12",
      tint: "#3A2408",
    },
  } satisfies Record<"day" | "night", Palette>,

  /** Files in /public/photos. The hero is a cutout with a transparent background. */
  photos: {
    hero: { src: "/photos/hero.webp", width: 1601, height: 2243, alt: "Woman with short natural hair and gold hoops, looking at the camera" },
    routine: { src: "/photos/gold.webp", alt: "Woman in a marigold jacket against a marigold wall" },
    statement: ["/photos/serum-skin.webp", "/photos/hibiscus.webp", "/photos/spf-skin.webp", "/photos/serum.webp"],
  },

  /** Squares on the hero portrait. Each one starts the routine with that concern. x and y are % of the photo. */
  markers: [
    { label: "Glow", concern: "dullness", x: 33, y: 16 },
    { label: "Even tone", concern: "dark spots", x: 51, y: 31 },
    { label: "Clear", concern: "breakouts", x: 44, y: 49 },
    { label: "Soft", concern: "dryness", x: 62, y: 46 },
  ] satisfies { label: string; concern: Concern; x: number; y: number }[],

  copy: {
    nav: { products: "Products", routine: "Routine", toNight: "Switch to night", toDay: "Switch to day" },
    hero: {
      headline: ["Skin that", "keeps", "the light"],
      cta: "Build your routine",
      markerHint: "Build a routine for",
      facts: { products: "products", skinTypes: "skin types", routines: "daily routines" },
    },
    statement: "Good skin doesn’t need twelve steps. It needs the right few, in the right order, made with things we grew up with.",
    story: { title: "What’s inside", foundIn: "Found in" },
    products: {
      title: "Six things, and you won’t need all of them",
      hint: "Touch a photo to see it on skin.",
      add: "Add to order",
    },
    routine: {
      title: "Tell us your skin. We’ll set the order.",
      skin: "My skin is",
      concern: "I’d like help with",
      empty: "Choose a skin type and a concern, and your routine will land here.",
      am: "Morning",
      pm: "Night",
      more: "Add to this routine",
      addAll: "Add routine to order",
      allAdded: "Routine is in your order",
    },
    cart: {
      cta: "Send order on WhatsApp",
      title: "Your order",
      view: "View order",
      hide: "Hide order",
      reset: "Start over",
      greeting: "Hello {brand}, I’d like to place an order:",
    },
  },

  footer:
    "Demo site. All product images were generated with AI. Brand and products are fictional.",

  /** The hibiscus and turmeric photos are licensed on condition that their credits stay on the page. */
  credits: {
    title: "Photography",
    items: [
      { text: "Portraits and products: Burst", href: "https://www.shopify.com/stock-photos" },
      { text: "Hibiscus: Christian Schuster, CC BY 3.0, cropped", href: "https://commons.wikimedia.org/wiki/File:Red_Flower_(29711131).jpeg" },
      { text: "Turmeric: formulatehealth, CC BY 2.0, cropped", href: "https://commons.wikimedia.org/wiki/File:Turmeric_Powder_on_a_Spoon_-_Black_Background.jpg" },
      { text: "Shea: USAID in Africa, public domain", href: "https://commons.wikimedia.org/wiki/File:USAID_in_Ghana_Shea_Butter_Processing_(39771241160).jpg" },
    ],
  },
};

export type Mode = keyof typeof brand.palette;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const toVars = (prefix: string, o: Record<string, string>) =>
  Object.entries(o)
    .map(([k, v]) => `--${prefix}-${kebab(k)}:${v}`)
    .join(";");

/** Turns the palettes into CSS variables. Tailwind maps onto them in globals.css. */
export const brandCss = [
  `:root,[data-theme=day]{${toVars("c", brand.palette.day)};color-scheme:light}`,
  `[data-theme=night]{${toVars("c", brand.palette.night)};color-scheme:dark}`,
].join("");
