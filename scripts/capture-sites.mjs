/**
 * Captures hero screenshots of the client sites we built, for use as case
 * study imagery. Run when a client site is redesigned:
 *
 *   node scripts/capture-sites.mjs
 *
 * These are our own delivered work on live public URLs. Nothing is scraped
 * beyond a screenshot of the page as it ships.
 */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const SITES = [
  { slug: "tci", url: "https://tci-ten.vercel.app/" },
  { slug: "pinpoint", url: "https://pinpointmigration.co/" },
  { slug: "colachel-fc", url: "https://mellifluous-jalebi-3ed7d7.netlify.app/" },
];

const OUT = "public/media/work";

const browser = await chromium.launch();
await mkdir(OUT, { recursive: true });

for (const site of SITES) {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1000 },
    deviceScaleFactor: 1,
  });
  await page.goto(site.url, { waitUntil: "networkidle", timeout: 60_000 });
  /* Let entrance animations settle so we do not capture a half-revealed hero. */
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/site-${site.slug}.jpg`, quality: 80, type: "jpeg" });

  const mobile = await browser.newPage({ viewport: { width: 430, height: 860 } });
  await mobile.goto(site.url, { waitUntil: "networkidle", timeout: 60_000 });
  await mobile.waitForTimeout(2500);
  await mobile.screenshot({ path: `${OUT}/site-${site.slug}-mobile.jpg`, quality: 80, type: "jpeg" });

  console.log("captured", site.slug);
  await page.close();
  await mobile.close();
}

await browser.close();
