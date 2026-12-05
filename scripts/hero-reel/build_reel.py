"""Hero reel: five films, one by one. Text-free (the page sets the type).

python build_reel.py <outdir> [crf_desktop] [crf_mobile]
Writes hero-reel.mp4 (1920x1080), hero-reel-m.mp4 (720x1280), both posters,
and chapters.json (start/end per film, shared by both cuts).
"""
import json, subprocess, sys
from pathlib import Path

OUT = Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
CRF_D = sys.argv[2] if len(sys.argv) > 2 else "25"
CRF_M = sys.argv[3] if len(sys.argv) > 3 else "26"
# The film masters live outside this repo, at machine-specific paths. They are
# read from paths.local.json next to this script (not committed; copy
# paths.example.json and fill it in).
P = json.loads(Path(__file__).with_name("paths.local.json").read_text(encoding="utf-8"))
SRC = {k: P[k] for k in ("M", "KV", "A", "PZ", "KR", "KC")}
# (source, in, out, mobile crop centre x as a fraction of width)
DESKTOP = [
    ("mounam", [("M", 72.35, 75.00), ("M", 169.75, 171.10), ("M", 171.15, 173.15)]),
    ("kanave", [("KV", 59.05, 61.80), ("KV", 120.17, 122.97, {"z": 1.2, "ax": 0.0, "ay": 0.4})]),
    ("andhi", [("A", 87.40, 90.40, {"z": 1.25, "ax": 0.0, "ay": 0.5}), ("A", 184.55, 187.55)]),
    ("planetz", [("PZ", 0.10, 2.10), ("PZ", 44.85, 48.35)]),
    ("kuttappan", [("KR", 6.20, 9.20, {"z": 1.22, "ax": 0.0, "ay": 0.0}), ("KC", 9.00, 12.20)]),
]
MOBILE = [
    ("mounam", [("M", 72.35, 75.00, 0.66), ("M", 150.95, 152.30, 0.47), ("M", 171.15, 173.15, 0.42)]),
    ("kanave", [("KV", 59.05, 61.80, 0.56), ("KV", 120.17, 122.97, 0.49)]),
    ("andhi", [("A", 87.40, 90.40, 0.50), ("A", 184.55, 187.55, 0.36)]),
    ("planetz", [("PZ", 0.10, 2.10, 0.50), ("PZ", 14.80, 18.30, 0.64)]),
    ("kuttappan", [("KR", 6.20, 9.20, 0.50), ("KC", 9.00, 12.20, 0.47)]),
]
FADE = 0.3
FPS = 24

def ch_len(shots):
    return sum(b - a for _, a, b, *rest in shots)

for (n1, s1), (n2, s2) in zip(DESKTOP, MOBILE):
    assert n1 == n2 and abs(ch_len(s1) - ch_len(s2)) < 1e-6, (n1, ch_len(s1), ch_len(s2))

def shot_file(k, a, b, w, h, cx, tag, zoom=None):
    """Cut one shot with an input seek (fast, frame-accurate), near-lossless.
    zoom = {"z", "ax", "ay"} reframes a desktop shot (subject away from the headline)."""
    ztag = f"_z{zoom['z']}" if zoom else ""
    f = OUT / "parts" / f"{tag}_{k}_{a:.2f}{ztag}.mp4"
    f.parent.mkdir(exist_ok=True)
    if f.exists():
        return f
    vf = f"fps={FPS},format=yuv420p,"
    if cx is not None:
        vf += f"crop=ih*9/16:ih:'max(0,min(iw-ih*9/16,iw*{cx}-ih*9/32))':0,"
    elif zoom:
        z, ax, ay = zoom["z"], zoom["ax"], zoom["ay"]
        vf += f"crop=iw/{z}:ih/{z}:(iw-iw/{z})*{ax}:(ih-ih/{z})*{ay},"
    vf += f"scale={w}:{h}:flags=lanczos,setsar=1"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", SRC[k],
                    "-t", f"{b - a:.3f}", "-an", "-vf", vf, "-c:v", "libx264", "-preset",
                    "veryfast", "-crf", "8", "-pix_fmt", "yuv420p", str(f)], check=True)
    return f

def build(chapters, w, h, mobile, crf, name):
    tag = "m" if mobile else "d"
    args = ["ffmpeg", "-v", "error", "-y"]
    parts, chap_labels, marks = [], [], []
    n_in = 0
    t = 0.0
    for ci, (cname, shots) in enumerate(chapters):
        labels = []
        for si, shot in enumerate(shots):
            k, a, b = shot[:3]
            cx = shot[3] if mobile else None
            zoom = shot[3] if (not mobile and len(shot) > 3) else None
            args += ["-i", str(shot_file(k, a, b, w, h, cx, tag, zoom))]
            parts.append(f"[{n_in}:v]trim=duration={b - a:.3f},setpts=PTS-STARTPTS[c{ci}s{si}]")
            labels.append(f"[c{ci}s{si}]")
            n_in += 1
        dur = ch_len(shots)
        fades = []
        if ci > 0:
            fades.append(f"fade=t=in:st=0:d={FADE}")
        fades.append(f"fade=t=out:st={dur - FADE:.3f}:d={FADE}")
        parts.append("".join(labels) + f"concat=n={len(labels)}:v=1:a=0," + ",".join(fades) + f"[ch{ci}]")
        chap_labels.append(f"[ch{ci}]")
        marks.append({"id": cname, "start": round(t, 3), "end": round(t + dur, 3)})
        t += dur
    parts.append("".join(chap_labels) + f"concat=n={len(chap_labels)}:v=1:a=0[v]")
    kf = ",".join(f"{m['start']:.3f}" for m in marks)
    out = OUT / name
    args += ["-filter_complex", ";".join(parts), "-map", "[v]", "-an", "-c:v", "libx264",
             "-preset", "veryfast", "-crf", "10",
             "-pix_fmt", "yuv420p", "-force_key_frames", kf, "-g", "48",
             "-movflags", "+faststart", str(out)]
    subprocess.run(args, check=True)
    return marks, out

marks_d, d = build(DESKTOP, 1920, 1080, False, CRF_D, "master-d.mp4")
marks_m, m = build(MOBILE, 720, 1280, True, CRF_M, "master-m.mp4")
assert [x["start"] for x in marks_d] == [x["start"] for x in marks_m]
for vid, poster in ((d, "poster-d.png"), (m, "poster-m.png")):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(vid), "-frames:v", "1",
                    str(OUT / poster)], check=True)
(OUT / "chapters.json").write_text(json.dumps(marks_d, indent=2), encoding="utf-8")
for p in sorted(x for x in OUT.iterdir() if x.is_file()):
    print(f"{p.name:28s} {p.stat().st_size/1e6:6.2f} MB")
print(json.dumps(marks_d))
