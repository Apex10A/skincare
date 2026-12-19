"""Turn a short clip of a person into the looping hero video, with the background replaced.

    python scripts/hero_video.py clip.mp4 --start 5.9 --end 9.4 --crop 330 0 1330 1012

Writes hero-day.mp4, hero-night.mp4 and a matching first-frame .webp for each to public/video.
The clip plays forwards then backwards with eased ends, so the loop has no visible cut.

The background is baked in as the page's ground colour (one file per palette) rather than made
transparent: plain H.264 plays in hardware on phones and works in every browser. If you change
`ground` in src/config/brand.ts, pass the new colours with --day and --night and run this again.

Cutting out one mask takes 30 to 90 seconds and about 6 GB of memory, so finished masks are kept in --work and reused.
Needs: pip install "rembg[cpu]" pillow numpy opencv-python, and ffmpeg
"""
import argparse
import math
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FPS = 24
KEY_EVERY = 4


def main() -> int:
    ap = argparse.ArgumentParser(description="Make the looping hero video.")
    ap.add_argument("clip", type=Path)
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--end", type=float, default=3.5)
    ap.add_argument("--crop", type=int, nargs=4, metavar=("X", "Y", "W", "H"))
    ap.add_argument("--height", type=int, default=820)
    ap.add_argument("--loop", type=float, default=8, help="seconds for one forwards-and-back loop")
    ap.add_argument("--day", default="#FFFFFF")
    ap.add_argument("--night", default="#0D0B0A")
    ap.add_argument("--crf", type=int, default=25, help="lower is sharper and heavier")
    ap.add_argument("--model", default="birefnet-general-lite")
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--work", type=Path, default=ROOT / ".hero-work")
    ap.add_argument("--out", type=Path, default=ROOT / "public" / "video")
    args = ap.parse_args()

    import numpy as np
    from PIL import Image

    args.work.mkdir(parents=True, exist_ok=True)
    args.out.mkdir(parents=True, exist_ok=True)
    frames = extract(args)
    print(f"{len(frames)} frames", flush=True)
    masks = cut_out(frames, args)
    people = [lift(np.asarray(Image.open(f).convert("RGB")), a) for f, a in zip(frames, masks)]

    steps = round(args.loop * FPS)
    order = [round((len(people) - 1) * (1 - math.cos(2 * math.pi * i / steps)) / 2) for i in range(steps)]
    for name, colour in (("day", args.day), ("night", args.night)):
        encode(name, colour, people, order, args)
    return 0


def extract(args) -> list[Path]:
    """Frames of the chosen stretch, cropped."""
    raw = args.work / "frames"
    raw.mkdir(exist_ok=True)
    if not any(raw.iterdir()):
        filters = [f"fps={FPS}"]
        if args.crop:
            x, y, w, h = args.crop
            filters.append(f"crop={w}:{h}:{x}:{y}")
        subprocess.run(
            [args.ffmpeg, "-v", "error", "-ss", str(args.start), "-to", str(args.end), "-i", str(args.clip),
             "-vf", ",".join(filters), str(raw / "%04d.png")],
            check=True,
        )
    return sorted(raw.glob("*.png"))


def cut_out(frames, args):
    """A mask per frame. Every KEY_EVERY-th comes from the model; the rest follow the motion between them."""
    import cv2
    import numpy as np
    from PIL import Image

    keys = sorted({*range(0, len(frames), KEY_EVERY), len(frames) - 1})
    folder = args.work / "masks"
    folder.mkdir(exist_ok=True)
    session = None
    masks = {}
    for i in keys:
        saved = folder / f"{frames[i].stem}.png"
        if not saved.exists():
            from rembg import new_session, remove

            session = session or new_session(args.model)
            mask = remove(Image.open(frames[i]).convert("RGB"), session=session, only_mask=True)
            part = saved.with_suffix(".part")
            mask.save(part, format="PNG")
            part.replace(saved)
            print(f"mask {i + 1}/{len(frames)}", flush=True)
        masks[i] = np.asarray(Image.open(saved).convert("L"), np.float32) / 255

    def follow(target, source, mask):
        a, b = (cv2.cvtColor(cv2.imread(str(frames[n])), cv2.COLOR_BGR2GRAY) for n in (target, source))
        flow = cv2.calcOpticalFlowFarneback(a, b, None, 0.5, 4, 31, 3, 7, 1.5, 0)
        h, w = a.shape
        x, y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
        return cv2.remap(mask, x + flow[..., 0], y + flow[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

    for before, after in zip(keys, keys[1:]):
        for i in range(before + 1, after):
            t = (i - before) / (after - before)
            masks[i] = (1 - t) * follow(i, before, masks[before]) + t * follow(i, after, masks[after])
    ordered = [masks[i] for i in range(len(frames))]
    # A light blend over time stops fine hair from flickering.
    last = len(ordered) - 1
    return [0.25 * ordered[max(0, i - 1)] + 0.5 * m + 0.25 * ordered[min(last, i + 1)] for i, m in enumerate(ordered)]


def lift(frame, alpha):
    """The person's own colour without the old background showing through the hair, plus the mask."""
    import cv2
    import numpy as np

    rgb = frame.astype(np.float32)
    a = alpha[..., None]
    h, w = alpha.shape
    # The old background, guessed behind the person from what is visible around them.
    small = (w // 8, h // 8)
    weight = cv2.resize((alpha < 0.03).astype(np.float32), small, interpolation=cv2.INTER_AREA)
    seen = cv2.resize(rgb, small, interpolation=cv2.INTER_AREA) * weight[..., None]
    back = cv2.GaussianBlur(seen, (0, 0), 14) / (cv2.GaussianBlur(weight, (0, 0), 14)[..., None] + 1e-4)
    back = cv2.resize(back, (w, h))
    clean = np.clip((rgb - (1 - a) * back) / np.maximum(a, 0.2), 0, 255)
    # Near the outline, cool light reflected from the old background is pulled back to neutral.
    solid = cv2.erode((alpha > 0.9).astype(np.uint8), np.ones((9, 9), np.uint8), iterations=6).astype(np.float32)
    edge = (1 - cv2.GaussianBlur(solid, (0, 0), 14))[..., None]
    red = clean[..., :1]
    neutral = np.concatenate([red, np.minimum(clean[..., 1:], red * 0.96)], axis=2)
    clean = clean * (1 - edge) + neutral * edge
    return clean.astype(np.uint8), (alpha * 255).astype(np.uint8)


def round_crown(alphas):
    """Where the clip cropped the top of the head flat, a gentle arch so it reads as hair and not as an edge."""
    import numpy as np

    h, w = alphas[0].shape
    middle, half = [], []
    for alpha in alphas:
        touching = np.flatnonzero(alpha[: h // 60].min(axis=0) > 128)
        half.append((touching[-1] - touching[0]) / 2 if touching.size else 0.0)
        middle.append((touching[-1] + touching[0]) / 2 if touching.size else np.nan)
    known = np.flatnonzero(~np.isnan(middle))
    if not known.size:
        return [1.0] * len(alphas)
    steady = np.hanning(15)
    smooth = lambda v: np.convolve(np.pad(v, 7, mode="edge"), steady / steady.sum(), mode="valid")
    middle = smooth(np.interp(np.arange(len(alphas)), known, np.array(middle)[known]))
    half = smooth(np.array(half))
    y, x = np.arange(h)[:, None], np.arange(w)[None, :]
    arches = []
    for c, r in zip(middle, half):
        depth = 0.24 * r
        edge = depth * np.minimum(((x - c) / max(r, 1)) ** 2, 4) if r > 4 else 0 * x
        arches.append(np.clip((y - edge) / (4 + 0.1 * r), 0, 1))
    return arches


def encode(name, colour, people, order, args):
    import numpy as np
    from PIL import Image

    h, w = people[0][1].shape
    size = (round(w * args.height / h / 2) * 2, args.height // 2 * 2)
    ground = np.array([int(colour[i : i + 2], 16) for i in (1, 3, 5)], np.float32)
    # Fades into the page at the bottom, and just enough at the sides and top to hide the frame.
    y, x = np.linspace(0, 1, h)[:, None], np.linspace(0, 1, w)[None, :]
    ease = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    fade = ease((0.97 - y) / 0.33) * ease(x / 0.06) * ease((1 - x) / 0.06) * ease(y / 0.015 + 0.02)

    crown = round_crown([alpha for _, alpha in people])
    done = {}
    for i in sorted(set(order)):
        rgb, alpha = people[i]
        a = (alpha / 255 * fade * crown[i])[..., None].astype(np.float32)
        done[i] = Image.fromarray((rgb * a + ground * (1 - a)).round().astype(np.uint8)).resize(size, Image.LANCZOS)

    done[order[0]].save(args.out / f"hero-{name}.webp", quality=82, method=6)
    target = args.out / f"hero-{name}.mp4"
    proc = subprocess.Popen(
        [args.ffmpeg, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{size[0]}x{size[1]}", "-r", str(FPS),
         "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int", "-c:v", "libx264", "-preset", "veryslow",
         "-crf", str(args.crf), "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709",
         "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", "-an", str(target)],
        stdin=subprocess.PIPE,
    )
    for i in order:
        proc.stdin.write(done[i].tobytes())
    proc.stdin.close()
    if proc.wait():
        raise SystemExit(f"ffmpeg failed for {name}")
    print(f"{target.name}: {size[0]}x{size[1]}, {target.stat().st_size // 1024} KB", flush=True)


if __name__ == "__main__":
    sys.exit(main())
