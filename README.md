# Storefront demo

One-page, motion-led skincare storefront. The brief is in `CLAUDE.md`.

    npm install
    npm run dev

## Re-skin for another brand
1. `src/config/brand.ts`: name, copy, palettes, WhatsApp number, currency, footer
2. `src/config/fonts.ts`: the two typefaces
3. `src/data/products.json` and `src/data/ingredients.json`: the range and the scroll story

## Product images
1. Save the originals as `assets/raw/product-1.png` to `product-6.png`
2. Run `python scripts/cutout.py` (needs `pip install "rembg[cpu]" pillow`)
3. Restart the dev server or rebuild

Any product without a finished image uses an SVG illustration.
