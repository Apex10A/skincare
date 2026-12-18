"""Cut product photos out of their backgrounds for the site.

    python scripts/cutout.py              every assets/raw/product-*.png|jpg|jpeg|webp
    python scripts/cutout.py 3            only product-3

Needs: pip install "rembg[cpu]" pillow   (rembg downloads its model on first use)
"""
import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TYPES = {".png", ".jpg", ".jpeg", ".webp"}
MAX_HEIGHT = 1400


def main() -> int:
    ap = argparse.ArgumentParser(description="Cut product images out of their backgrounds.")
    ap.add_argument("numbers", nargs="*", help="product numbers, e.g. 1 4 (default: all)")
    ap.add_argument("--model", default="birefnet-general-lite", help="rembg model name")
    ap.add_argument("--raw", type=Path, default=ROOT / "assets" / "raw")
    ap.add_argument("--out", type=Path, default=ROOT / "public" / "products")
    args = ap.parse_args()

    sources = sorted(p for p in args.raw.glob("product-*") if p.suffix.lower() in TYPES)
    if args.numbers:
        sources = [p for p in sources if p.stem.removeprefix("product-") in args.numbers]
    if not sources:
        print(f"No matching product images in {args.raw}")
        return 1

    from PIL import Image, ImageOps
    from rembg import new_session, remove

    session = new_session(args.model)
    args.out.mkdir(parents=True, exist_ok=True)
    failed = 0
    for src in sources:
        with Image.open(src) as im:
            cut = remove(ImageOps.exif_transpose(im).convert("RGB"), session=session)
        # Trim to the product so every item stands on the same baseline.
        box = cut.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
        if not box:
            print(f"{src.name}: found no product, skipped")
            failed += 1
            continue
        cut = cut.crop(box)
        cut.thumbnail((MAX_HEIGHT, MAX_HEIGHT))
        dest = args.out / f"{src.stem}.webp"
        cut.save(dest, quality=88, method=6)
        print(f"{src.name} -> {dest.name} ({cut.width}x{cut.height}, {dest.stat().st_size // 1024} KB)")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
