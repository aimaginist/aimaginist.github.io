# Hero reel and home-page stills

Built 5 December 2026 on the studio PC. The film masters are not in this repo.
Copy `paths.example.json` to `paths.local.json` and fill in where each master
is on your machine; the local file is git-ignored.

1. `python build_reel.py <outdir>` cuts the ten shots, then writes near-lossless
   masters `master-d.mp4` (1920×1080) and `master-m.mp4` (720×1280), the posters
   and `chapters.json`. Shot in/out points and crops are in `DESKTOP` and `MOBILE`.
2. Delivery encodes (what is in `public/media/`):
   - `encode_reel.py master-d.mp4 hero-reel.av1.mp4 av1 46 "hqdn3d=4:3.5:10:9"`
   - `encode_reel.py master-d.mp4 hero-reel.mp4 h264 30 "hqdn3d=4:3.5:10:9,scale=1600:900:flags=lanczos"`
   - `encode_reel.py master-m.mp4 hero-reel-m.av1.mp4 av1 45 "hqdn3d=4:3.5:10:9"`
   - `encode_reel.py master-m.mp4 hero-reel-m.mp4 h264 31 "hqdn3d=4:3.5:10:9"`
3. If chapter times change, update `start`/`end` in `src/lib/reel.ts` to match
   `chapters.json`.
4. `python home_stills.py` writes the film cards and the six "same face" frames
   to `public/media/home/`.
5. `python micro_assets.py <ig-dir>` writes the Micro-dramas reels and the
   breakdown to `public/media/micro/` (full cut, 6 s preview, poster). The list
   and the two trims are at the top of the script; the card text is in
   `src/lib/micro.ts`.

Check every new shot for a "Grok" watermark before it goes in.
