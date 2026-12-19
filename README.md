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

The hero is a short clip of a person, cut out and looped:

    python scripts/hero_video.py clip.mp4 --start 5.9 --end 9.4 --crop 330 0 1330 1012

It writes a day and a night file, because the page's background colour is baked in (that keeps it smooth on
phones). Changing `ground` in `brand.ts` means running it again with `--day` and `--night`. Set the crop size in
`photos.hero` and move the `markers` in `brand.ts` to suit the new face.

The hero clip is from Coverr and the photos are from Burst (both free for commercial use) and Wikimedia Commons. The hibiscus and turmeric
photos need the credits in the footer for as long as they are used.
