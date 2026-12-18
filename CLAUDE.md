# CLAUDE.md: "Imole" skincare demo site

## What we're building
A one-page, motion-led storefront for a fictional Nigerian skincare brand called **Imole** ("light" in Yoruba). It is a **portfolio demo** I will film and show to real skincare brands. The point is how it *feels*: smooth, tactile, premium. It must not look like a template or like AI output.

The headline interaction is a **Routine Builder**: the visitor picks their skin type and concern, and a morning and night routine assembles itself with animation. They add products and send the order to WhatsApp.

## Stack
- Next.js (App Router), TypeScript strict, Tailwind, Framer Motion
- No backend for v1. Data in `src/data/products.json`; brand in `src/config/brand.ts`
- No heavy 3D libraries. CSS transforms, SVG and Framer Motion only
- Deploy target: Vercel

## Brand config (`src/config/brand.ts`)
Everything client-specific lives here so I can re-skin the site for a real brand in minutes: name, tagline, colours, fonts, WhatsApp number, currency symbol, hero copy, footer text. Nothing about "Imole" may be hard-coded in components.

## Design direction
- Warm, earthy, luxurious: deep cocoa, shea cream, hibiscus red, a touch of gold. Not pastel-pink "spa".
- A serif display font with character paired with a clean sans. Large type, generous whitespace, asymmetry.
- Avoid: purple gradients, centred hero plus three feature cards, stock icon grids.

## Motion (the main event)
1. **Hero:** the product bottle floats in with a slow drift. Soft ingredient shapes (hibiscus petals, shea nuts, turmeric slices as SVG) drift at different depths and respond slightly to the cursor or device tilt.
2. **Scroll story:** as the user scrolls, the bottle stays pinned while ingredient cards slide in beside it, one per scroll step.
3. **Texture swatch:** hovering or pressing a product shows its texture as a smear that wipes across a card (CSS mask or clip-path).
4. **Day/night toggle:** a sun-to-moon morph switches the page palette and swaps the AM/PM routine.
5. **Routine Builder:** steps (cleanse, treat, moisturise, protect) drop into a vertical timeline with spring animations; adding or removing a product reorders it smoothly (layout animations).
6. **Cart:** a floating bar with a running total and a "Send order on WhatsApp" button that builds a clear order message.
- Respect `prefers-reduced-motion` (fall back to simple fades). Keep it at 60fps on a mid-range Android phone.

## Products (seed data, 6 items, prices are made up for the demo)
1. Hibiscus Gel Cleanser: ₦6,500
2. Black Soap Clay Mask: ₦8,000
3. Vitamin C + Turmeric Serum: ₦12,500
4. Shea & Baobab Day Cream: ₦9,500
5. Niacinamide Night Treatment: ₦11,000
6. Mineral SPF 40 Fluid: ₦10,500
Each has: name, price, step (cleanse/treat/moisturise/protect), time (am/pm/both), skinTypes[], concerns[], key ingredients, one-line description, image.

## Images
I will generate product images with Gemini and place them in `/assets/raw`. Use `/assets/raw/product-1.png` and so on. Until then, use simple SVG placeholders so the build never breaks. Background removal can be done with rembg in `scripts/cutout.py`.

## Rules
- The footer must say: "Demo site. All product images were generated with AI. Brand and products are fictional."
- Mobile-first. Test at 390px width first.
- Accessible: keyboard focus, alt text, contrast, reduced motion.
- Do not touch or print any secrets or `.env` files.
- Work in small steps and commit after each.

## Build order
0. Plan mode: read this file and propose the file structure and component list. Wait for my approval.
1. Scaffold, fonts, colours, `brand.ts`, `products.json`
2. Layout and hero with floating bottle and drifting ingredients
3. Scroll story section
4. Product cards with texture swatch hover
5. Day/night toggle
6. Routine Builder
7. Cart bar and WhatsApp order message
8. Polish: performance, reduced motion, mobile checks, demo footer
