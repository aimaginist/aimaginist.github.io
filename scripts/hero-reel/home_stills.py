"""Stills for the home page: the film cards and the "same face" strip."""
import json, subprocess, tempfile
from pathlib import Path
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / "public" / "media" / "home"; OUT.mkdir(parents=True, exist_ok=True)
# The film masters live outside this repo, at machine-specific paths. They are
# read from paths.local.json next to this script (not committed; copy
# paths.example.json and fill it in).
P = json.loads(Path(__file__).with_name("paths.local.json").read_text(encoding="utf-8"))
M, KV, A, PZ, KR = (P[k] for k in ("M", "KV", "A", "PZ", "KR"))
tmp = Path(tempfile.mkdtemp())

def frame(video, t):
    p = tmp / f"{abs(hash((video, t)))}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1",
                    "-vf", "scale=1920:1080:flags=lanczos", str(p)], check=True)
    return Image.open(p).convert("RGB")

def crop(im, aspect, cx, cy=0.5, zoom=1.0):
    W, H = im.size
    h = H / zoom; w = h * aspect
    if w > W: w = W; h = w / aspect
    x = min(max(0, W * cx - w / 2), W - w); y = min(max(0, H * cy - h / 2), H - h)
    return im.crop((round(x), round(y), round(x + w), round(y + h)))

def save(im, name, width):
    h = round(width * im.size[1] / im.size[0])
    im.resize((width, h), Image.LANCZOS).save(OUT / name, quality=80, optimize=True, progressive=True)
    print(f"{name:28s} {width}x{h} {(OUT / name).stat().st_size/1e3:.0f} KB")

# Film cards
save(crop(frame(M, 70.2), 21/9, 0.5, 0.42), "film-mounam.jpg", 1920)
save(crop(frame(KV, 118.6), 4/3, 0.5), "film-kanave.jpg", 1200)
save(crop(frame(A, 186.0), 4/3, 0.40), "film-andhi.jpg", 1200)
save(crop(frame(PZ, 15.6), 4/3, 0.58), "film-planetz.jpg", 1200)
save(crop(frame(KR, 8.6), 4/3, 0.5), "film-kuttappan.jpg", 1200)

# The same face, six scenes (Mounam)
for i, (t, cx, cy, z) in enumerate([(69.6, 0.24, 0.40, 1.25), (74.2, 0.70, 0.42, 1.2), (150.2, 0.42, 0.45, 1.15),
                                    (151.6, 0.47, 0.45, 1.1), (169.2, 0.34, 0.42, 1.2), (174.0, 0.19, 0.30, 1.75)], 1):
    save(crop(frame(M, t), 4/5, cx, cy, z), f"face-{i}.jpg", 560)
