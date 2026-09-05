/**
 * Screenshot pages of the running site, for visual review.
 *
 *   node scripts/shot.mjs                       # the standard review set
 *   node scripts/shot.mjs <url> <out.jpg> [h]   # one page, viewport height h
 *
 * A plate hero can only really be judged with the headline sitting on it, so
 * this exists to look at real renders rather than at the layout in isolation.
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const BASE = process.env.SHOT_BASE ?? "http://localhost:3000";
const OUT = process.env.SHOT_OUT ?? "review";

const SET = [
  { path: "/", name: "01-home-hero", full: false },
  { path: "/", name: "02-home", full: true },
  { path: "/work", name: "03-work", full: true },
  { path: "/work/kuttappan", name: "04-kuttappan", full: true },
  { path: "/work/colachel-anthem", name: "05-colachel-anthem", full: true },
  { path: "/work/websites", name: "06-websites", full: true },
  { path: "/services", name: "07-services", full: true },
  { path: "/services/digital-experiences", name: "08-digital-experiences", full: true },
  { path: "/studio", name: "09-studio", full: true },
  { path: "/journal", name: "10-journal", full: true },
  { path: "/journal/character-consistency-ai-animation", name: "11-journal-post", full: true },
  { path: "/start", name: "12-start", full: false },
  { path: "/", name: "13-home-mobile", full: true, mobile: true },
];

const browser = await chromium.launch();

async function shoot(url, out, { full = false, mobile = false, height = 900 } = {}) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height },
    deviceScaleFactor: 1,
    /* A full-page capture expands the viewport, which makes ScrollTrigger
       recompute and re-hide reveals it had already played. Reduced motion
       makes Reveal skip the tween, so the shot shows the real end state
       rather than a page full of gaps that no visitor would ever see. */
    reducedMotion: full ? "reduce" : "no-preference",
  });
  await page.goto(url, { waitUntil: "networkidle", timeout: 90_000 });
  /* Let the hero intro and any scroll reveals finish before capturing. */
  await page.waitForTimeout(1200);
  if (full) await page.waitForTimeout(900);
  await page.screenshot({ path: out, fullPage: full, quality: 78, type: "jpeg" });
  await page.close();
}

const [, , url, out, h] = process.argv;

if (url && out) {
  await shoot(url, out, { height: Number(h) || 900 });
  console.log("captured", out);
} else {
  await mkdir(OUT, { recursive: true });
  for (const s of SET) {
    const file = `${OUT}/${s.name}.jpg`;
    await shoot(BASE + s.path, file, s);
    console.log("captured", file);
  }
}

await browser.close();
