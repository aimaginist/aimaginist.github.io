"""Micro-drama reels and the breakdown, encoded for the home page.

Per reel: the full cut with sound (loaded only when tapped), a 6 s silent
preview for the card, and a poster. Usage:

    yt-dlp -o "<ig-dir>/%(id)s.%(ext)s" https://www.instagram.com/reel/<id>/   # once per reel
    python scripts/hero-reel/micro_assets.py <ig-dir>

Two site copies are trimmed on purpose: "Before dawn" ends before its dated
"today · 29 Oct" card, and the breakdown ends before the card with the old
email address. The Last Can and the breakdown come from the studio masters.
"""
import json
import subprocess
import sys
from pathlib import Path
OUT = Path(__file__).resolve().parents[2] / "public" / "media" / "micro"; OUT.mkdir(parents=True, exist_ok=True)
G = sys.argv[1] if len(sys.argv) > 1 else "ig-dl"
# The film masters live outside this repo, at machine-specific paths. They are
# read from paths.local.json next to this script (not committed; copy
# paths.example.json and fill it in).
P = json.loads(Path(__file__).with_name("paths.local.json").read_text(encoding="utf-8"))
# id, source, end (None = full), preview start, poster time
REELS = [
    ("planet-z-prince", f"{G}/DfHpiZGE3QF.mp4", None, 0.0, 0.6),
    ("planet-z-dawn", f"{G}/DfEbMaEl2D0.mp4", 15.33, 7.0, 10.2),
    ("kuttappan-jackfruit", f"{G}/DbYMJACtESY.mp4", None, 2.0, 4.2),
    ("kuttappan-wood", f"{G}/DdJM-HIk47a.mp4", None, 8.0, 10.0),
    ("the-last-can", P["LAST_CAN"], None, 14.0, 16.4),
    ("breakdown", P["BREAKDOWN"], 36.54, None, 5.2),
]
def run(a): subprocess.run(["ffmpeg", "-v", "error", "-y"] + a, check=True)
for rid, src, end, pv, pt in REELS:
    dur = end or float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",src],capture_output=True,text=True).stdout)
    vf = "scale=720:1280:flags=lanczos,setsar=1,hqdn3d=1.5:1.5:4:4,format=yuv420p"
    af = "anull"
    if end:
        vf += f",fade=t=out:st={end-0.4:.2f}:d=0.4"; af = f"afade=t=out:st={end-0.5:.2f}:d=0.5"
    run(["-i", src, "-t", f"{dur:.3f}", "-map", "0:v:0", "-map", "0:a:0?", "-vf", vf, "-af", af,
         "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-maxrate", "1.2M" if rid == "breakdown" else "1.6M", "-bufsize", "3M", "-profile:v", "high", "-g", "48",
         "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(OUT / f"{rid}.mp4")])
    if pv is not None:
        run(["-ss", f"{pv}", "-i", src, "-t", "6", "-an", "-vf", "scale=432:768:flags=lanczos,setsar=1,format=yuv420p,hqdn3d=2:2:6:6",
             "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-g", "48", "-movflags", "+faststart", str(OUT / f"{rid}-preview.mp4")])
    run(["-ss", f"{pt}", "-i", src, "-frames:v", "1", "-vf", "scale=540:960:flags=lanczos", "-q:v", "5", str(OUT / f"{rid}.jpg")])
    print(rid, f"{dur:.2f}s")
for p in sorted(OUT.iterdir()):
    print(f"  {p.name:32s} {p.stat().st_size/1e6:6.2f} MB")
