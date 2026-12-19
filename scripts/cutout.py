"""Cut a photo out of its background, for the hero portrait.

    python scripts/cutout.py assets/raw/portrait.jpg public/photos/hero.webp

Needs: pip install "rembg[cpu]" pillow   (rembg downloads its model on first use)
Afterwards, put the printed width and height in `photos.hero` in src/config/brand.ts.
"""
import argparse
import sys
from pathlib import Path

MAX_HEIGHT = 2400


def main() -> int:
    ap = argparse.ArgumentParser(description="Cut a photo out of its background.")
    ap.add_argument("source", type=Path)
    ap.add_argument("dest", type=Path)
    ap.add_argument("--model", default="birefnet-general-lite", help="rembg model name")
    args = ap.parse_args()

    from PIL import Image, ImageOps
    from rembg import new_session, remove

    with Image.open(args.source) as im:
        photo = ImageOps.exif_transpose(im).convert("RGB")
    photo.thumbnail((MAX_HEIGHT, MAX_HEIGHT))
    cut = remove(photo, session=new_session(args.model))
    box = cut.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
    if not box:
        print("Found nothing to cut out")
        return 1
    # Only the empty space above the subject goes, so the framing stays as shot.
    cut = cut.crop((0, box[1], cut.width, cut.height))
    args.dest.parent.mkdir(parents=True, exist_ok=True)
    cut.save(args.dest, quality=86, method=6)
    print(f"{args.dest}: {cut.width}x{cut.height}, {args.dest.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
