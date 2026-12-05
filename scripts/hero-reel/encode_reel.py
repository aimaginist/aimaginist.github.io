"""Delivery encodes of the hero reel masters.
python encode_reel.py <master> <out> <codec h264|av1> <crf> [denoise]"""
import json, subprocess, sys
from pathlib import Path
master, out, codec, crf = sys.argv[1:5]
dn = sys.argv[5] if len(sys.argv) > 5 else "hqdn3d=2.5:2.5:7:7"
marks = json.loads((Path(master).parent / "chapters.json").read_text())
kf = ",".join(f"{m['start']:.3f}" for m in marks)
args = ["ffmpeg", "-v", "error", "-y", "-i", master, "-an", "-vf", dn + ",format=yuv420p"]
if codec == "h264":
    args += ["-c:v", "libx264", "-preset", "veryslow", "-crf", crf, "-profile:v", "high",
             "-level", "4.1", "-force_key_frames", kf, "-g", "48", "-bf", "3"]
else:
    args += ["-c:v", "libsvtav1", "-preset", "4", "-crf", crf, "-g", "48",
             "-svtav1-params", "tune=0:film-grain=6:film-grain-denoise=0"]
args += ["-movflags", "+faststart", out]
subprocess.run(args, check=True)
print(f"{out}: {Path(out).stat().st_size/1e6:.2f} MB")
