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
  /** The disc of light behind the hero product: sun by day, moon by night. */
  glow: string;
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

  /** Product shown in the hero and scroll story. */
  heroProductId: "vitamin-c-turmeric-serum",

  palette: {
    day: {
      ground: "#F3E7D3",
      surface: "#E8D6BA",
      ink: "#2C1810",
      muted: "#664A3A",
      accent: "#A3182F",
      accentText: "#A3182F",
      onAccent: "#FFF5E6",
      gold: "#B5832E",
      line: "#CDB594",
      glow: "#F0BC5E",
    },
    night: {
      ground: "#1C0F0A",
      surface: "#301C13",
      ink: "#F5E8D3",
      muted: "#C9B099",
      accent: "#B91F3A",
      accentText: "#F2858F",
      onAccent: "#FFF5E6",
      gold: "#DDAE57",
      line: "#523628",
      glow: "#E9D9BC",
    },
  } satisfies Record<"day" | "night", Palette>,

  /** Illustration colours. These stay the same day and night. */
  art: {
    petal: "#C2203C",
    petalDeep: "#7E0F24",
    petalLight: "#E4566B",
    pollen: "#F0B93F",
    leaf: "#59662F",
    nut: "#6B3A20",
    nutDeep: "#3D1E10",
    nutLight: "#A9683C",
    butter: "#F2DFB4",
    root: "#E08A1E",
    rootDeep: "#A9570F",
    rootLight: "#F7B94B",
    glass: "#5A2A14",
    glassDeep: "#2A1109",
    glassLight: "#B5652F",
    cap: "#C6973F",
    capDeep: "#7F5818",
    capLight: "#F2D48C",
    label: "#F6EAD2",
    labelInk: "#2C1810",
  },

  copy: {
    nav: { products: "Products", routine: "Routine", toNight: "Switch to night", toDay: "Switch to day" },
    hero: {
      headline: ["Skin that", "keeps", "the light"],
      cta: "Build your routine",
    },
    story: { title: "What’s inside" },
    products: {
      title: "Six things, and you won’t need all of them",
      hint: "Touch a product to see how it spreads.",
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
};

export type Mode = keyof typeof brand.palette;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const toVars = (prefix: string, o: Record<string, string>) =>
  Object.entries(o)
    .map(([k, v]) => `--${prefix}-${kebab(k)}:${v}`)
    .join(";");

/** Turns the palettes into CSS variables. Tailwind maps onto them in globals.css. */
export const brandCss = [
  `:root{${toVars("art", brand.art)}}`,
  `:root,[data-theme=day]{${toVars("c", brand.palette.day)};color-scheme:light}`,
  `[data-theme=night]{${toVars("c", brand.palette.night)};color-scheme:dark}`,
].join("");
