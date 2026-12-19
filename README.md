# Storefront demo

One-page, motion-led skincare storefront. The brief is in `CLAUDE.md`.

    npm install
    npm run dev

## Re-skin for another brand
1. `src/config/brand.ts`: name, copy, palettes, photos, hero markers, WhatsApp number, currency, footer, photo credits
2. `src/config/fonts.ts`: the typeface
3. `src/data/products.json` and `src/data/ingredients.json`: the range and the ingredient story

## Photos
All photos are in `public/photos`. To change one, replace the file or point to a new one in the files above.
Each product has two: `photo`, and `onSkin`, which wipes across on hover or tap. Both are cropped 4:5.

The hero is a portrait with its background removed:

    python scripts/cutout.py assets/raw/portrait.jpg public/photos/hero.webp

Then move the `markers` in `brand.ts` to suit the new face.

The current photos are from Burst (free for commercial use) and Wikimedia Commons. The hibiscus and turmeric
photos need the credits in the footer for as long as they are used.
