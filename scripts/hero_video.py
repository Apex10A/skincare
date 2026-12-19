"""Turn a clip of a person against a plain, light wall into the looping hero video.

    python scripts/hero_video.py "assets/raw/Skincare studio portrait.mp4" --first 40 --last 130 --bottom 1100

Writes hero-day.mp4, hero-night.mp4 and a matching first-frame .webp for each to public/video.

--first and --last are the loop points: pick two frames with nearly the same pose. The frames just before
--first are morphed into the end, so the join does not show. --bottom crops the frame below that row.

The wall is replaced by the page's ground colour (one file per palette) rather than made transparent:
plain H.264 plays in hardware on phones and works in every browser. If you change `ground` in
src/config/brand.ts, pass the new colours with --day and --night and run this again.

Needs: pip install pillow numpy opencv-python, and ffmpeg
"""
import argparse
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FPS = 24


def main() -> int:
    ap = argparse.ArgumentParser(description="Make the looping hero video.")
    ap.add_argument("clip", type=Path)
    ap.add_argument("--first", type=int, required=True)
    ap.add_argument("--last", type=int, required=True)
    ap.add_argument("--blend", type=int, default=8, help="frames morphed at the join")
    ap.add_argument("--bottom", type=int)
    ap.add_argument("--day", default="#FFFFFF")
    ap.add_argument("--night", default="#0D0B0A")
    ap.add_argument("--face", type=int, nargs=4, metavar=("X", "Y", "RX", "RY"), default=(385, 560, 205, 300),
                    help="oval over the eyes, nose and mouth, whose highlights are left alone")
    ap.add_argument("--gap", type=int, nargs=3, metavar=("LEFT", "RIGHT", "TOP"), default=(170, 645, 640),
                    help="where wall can show between hands and jaw: clear of the fingernails, below TOP")
    ap.add_argument("--only", choices=("day", "night"), help="render just one palette")
    ap.add_argument("--crf", type=int, default=20, help="lower is sharper and heavier")
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--out", type=Path, default=ROOT / "public" / "video")
    args = ap.parse_args()
    if args.first < args.blend:
        ap.error("--first must leave room for --blend frames before it")

    args.out.mkdir(parents=True, exist_ok=True)
    frames = read(args)
    people = [lift(f) for f in frames]
    for name, colour in (("day", args.day), ("night", args.night)):
        if args.only in (None, name):
            encode(name, colour, people, args)
    return 0


def read(args):
    """The frames from `blend` before --first up to --last, as RGB."""
    video = cv2.VideoCapture(str(args.clip))
    frames = []
    for i in range(args.last):
        ok, frame = video.read()
        if not ok:
            raise SystemExit(f"The clip has only {i} frames")
        if i >= args.first - args.blend:
            h = args.bottom or frame.shape[0]
            frames.append(cv2.cvtColor(frame[: h // 2 * 2], cv2.COLOR_BGR2RGB))
    return frames


def lift(frame):
    """The person's own colour, how solid each pixel is (0 to 1), and how close it is to the wall (0 to 1)."""
    rgb = frame.astype(np.float32)
    h, w = rgb.shape[:2]
    # The wall is light and neutral, and reaches the edge of the frame.
    pale = ((rgb.min(axis=2) > 165) & (np.ptp(rgb, axis=2) < 24)).astype(np.uint8)
    _, labels, stats, _ = cv2.connectedComponentsWithStats(pale)
    outer = np.unique(np.concatenate([labels[0], labels[:, 0], labels[:, -1]]))
    wall = np.isin(labels, outer[outer > 0])
    back = spread(rgb, cv2.erode(wall.astype(np.uint8), np.ones((7, 7), np.uint8)), 12, 60)
    # Gaps between hands and face are wall too. Face cream is also pale, but brighter and uneven.
    for n in range(1, len(stats)):
        if n in outer or stats[n, cv2.CC_STAT_AREA] < 60:
            continue
        gap = labels == n
        off = rgb[gap] - back[gap]
        if abs(np.median(off)) < 14 and off.std() < 14:
            wall |= gap

    # Hair and skin are darker than the wall; nails are light, but a different colour.
    darker = 1 - (rgb / back).min(axis=2)
    soft = np.clip((darker - 0.08) / 0.6, 0, 1)
    # Anything well inside the outline is solid, whatever its colour (cream, highlights).
    disc = lambda d: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (d, d))
    body = cv2.morphologyEx(1 - wall.astype(np.uint8), cv2.MORPH_OPEN, disc(11))
    inside = cv2.erode(body, disc(13))
    alpha = np.maximum(soft, cv2.GaussianBlur(inside.astype(np.float32), (0, 0), 1.5))
    # Nothing away from the body counts, so marks and noise on the wall disappear with it.
    alpha *= cv2.GaussianBlur(cv2.dilate(body, disc(9)).astype(np.float32), (0, 0), 2)

    # The outline has wall light mixed into it, so its colour is carried out from just inside.
    deep = cv2.erode(body, disc(17))
    edge = 1 - cv2.GaussianBlur(cv2.erode(body, disc(11)).astype(np.float32), (0, 0), 2)
    carried = np.minimum(spread(rgb, deep, 5, 30, scale=2), rgb + 12)
    reach = cv2.distanceTransform(1 - wall.astype(np.uint8), cv2.DIST_L2, 5)
    beside = np.clip((34 - reach) / 16, 0, 1)
    return rgb * (1 - edge[..., None]) + carried * edge[..., None], alpha, beside


def take_out_light(rgb, beside, face, gap):
    """For dark grounds: remove pale wall light from the outline, and from slivers of wall caught behind the hands.

    Skin is warm and hair is dark, so whatever is both grey and light there came from the wall.
    Returns the colour, and what to keep of each pixel (0 where a speck of wall was found).
    """
    h, w = beside.shape
    y, x = np.arange(h)[:, None], np.arange(w)[None, :]
    cx, cy, rx, ry = face
    away = np.clip((np.hypot((x - cx) / rx, (y - cy) / ry) - 1) / 0.08, 0, 1)
    below = np.clip((y - cy + 20) / 40, 0, 1) * away
    # Face cream is pale too, but comes in blobs rather than slivers.
    pale = ((rgb.min(axis=2) > 120) & (beside < 0.5)).astype(np.uint8)
    blob = cv2.morphologyEx(pale, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    cream = cv2.GaussianBlur(cv2.dilate(blob, np.ones((25, 25), np.uint8)).astype(np.float32), (0, 0), 3)
    where = np.maximum(beside, below) * (1 - cream)

    red, blue = rgb[..., 0], rgb[..., 2]
    grey = np.clip((40 - (red - blue)) / 16, 0, 1)
    share = np.clip((blue - 0.45 * red - 6) / (196 - 0.45 * 204), 0, 1.3) * grey * where
    share = cv2.GaussianBlur(share.astype(np.float32), (0, 0), 0.8)
    clean = np.clip(rgb - share[..., None] * np.array([204, 200, 196], np.float32), 0, 255)

    # Specks of wall too small to have lost a warm tint are almost colourless next to skin, so they go entirely.
    # Fingernails can be as pale, so this only looks in the gap between the hands and the jaw,
    # and is stricter at the height the nails reach.
    left, right, top = gap
    between = (y > top) & (((x > left) & (x < right)) | (y > top + 75))
    tint = (red - blue) / np.maximum(red, 1)
    speck = ((tint < np.where(y > top + 95, 0.27, 0.21)) & (rgb.min(axis=2) > 85) & (where > 0.5) & between).astype(np.uint8)
    speck = cv2.GaussianBlur(cv2.dilate(speck, np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 0.9)
    return clean, 1 - speck


def spread(rgb, known, near, far, scale=8):
    """Fill the whole frame with colour taken from the `known` pixels, nearest first."""
    h, w = known.shape
    size = (w // scale, h // scale)
    weight = cv2.resize(known.astype(np.float32), size, interpolation=cv2.INTER_AREA)
    seen = cv2.resize(rgb * known[..., None], size, interpolation=cv2.INTER_AREA)
    total, share = 0, 1e-6
    for sigma, strength in ((near, 1), (far, 0.01)):
        total = total + strength * cv2.GaussianBlur(seen, (0, 0), sigma)
        share = share + strength * cv2.GaussianBlur(weight, (0, 0), sigma)
    return cv2.resize(total / share[..., None], (w, h), interpolation=cv2.INTER_LINEAR)


def between(a, b, t):
    """A frame part of the way from a to b, moving the picture across instead of cross-fading it."""
    grey = [cv2.cvtColor(v.astype(np.uint8), cv2.COLOR_RGB2GRAY) for v in (a, b)]
    h, w = grey[0].shape
    x, y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    flow = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)

    def moved(image, start, end, amount):
        f = cv2.GaussianBlur(flow.calc(start, end, None), (0, 0), 3) * amount
        return cv2.remap(image, x - f[..., 0], y - f[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

    mix = moved(a, grey[0], grey[1], t) * (1 - t) + moved(b, grey[1], grey[0], 1 - t) * t
    return np.clip(mix, 0, 255)


def encode(name, colour, people, args):
    h, w = people[0][1].shape
    ground = np.array([int(colour[i : i + 2], 16) for i in (1, 3, 5)], np.float32)
    # Fades into the page at the bottom. The sides fade more and more towards the shoulders, which the clip crops.
    y, x = np.linspace(0, 1, h)[:, None], np.linspace(0, 1, w)[None, :]
    ease = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    side = 0.015 + 0.2 * ease((y - 0.84) / 0.15)
    fade = ease((0.99 - y) / 0.18) * ease(x / side) * ease((1 - x) / side)

    dark = ground.mean() < 128
    shots = []
    for rgb, alpha, beside in people:
        # A pale hairline shows on dark grounds, so the outline is drawn in by a couple of pixels there.
        tight = cv2.GaussianBlur(cv2.erode(alpha, np.ones((5, 5), np.uint8)), (0, 0), 0.9) if dark else alpha
        keep = 1
        if dark:
            rgb, keep = take_out_light(rgb, beside, args.face, args.gap)
        a = (tight * fade * keep)[..., None]
        shots.append(rgb * a + ground * (1 - a))
    lead, loop = shots[: args.blend], shots[args.blend :]
    for i, early in enumerate(lead):
        t = (i + 1) / (args.blend + 1)
        at = len(loop) - args.blend + i
        loop[at] = between(loop[at], early, t)
    loop = [s.round().astype(np.uint8) for s in loop]

    Image.fromarray(loop[0]).save(args.out / f"hero-{name}.webp", quality=86, method=6)
    target = args.out / f"hero-{name}.mp4"
    proc = subprocess.Popen(
        [args.ffmpeg, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(FPS),
         "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int",
         "-c:v", "libx264", "-preset", "veryslow", "-crf", str(args.crf), "-pix_fmt", "yuv420p",
         "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
         "-movflags", "+faststart", "-an", str(target)],
        stdin=subprocess.PIPE,
    )
    for shot in loop:
        proc.stdin.write(shot.tobytes())
    proc.stdin.close()
    if proc.wait():
        raise SystemExit(f"ffmpeg failed for {name}")
    print(f"{target.name}: {w}x{h}, {len(loop) / FPS:.1f}s, {target.stat().st_size // 1024} KB", flush=True)


if __name__ == "__main__":
    sys.exit(main())
