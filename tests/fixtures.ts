import { test as base, expect } from "@playwright/test";

/**
 * These smoke tests are about links, prefills and form logic — not about video
 * playback. Left unblocked, every worker streams the 2 MB hero plate at once
 * and navigations time out on a contention problem that has nothing to do with
 * what is being asserted. Blocking media makes the suite fast and honest.
 *
 * `waitUntil: "domcontentloaded"` for the same reason: the hero loops a plate,
 * so `load` is not a useful signal on this site, and §19 cares about the
 * content being present in the document rather than about media being done.
 */
export const test = base.extend({
  page: async ({ page }, runTest) => {
    await page.route(/\.(mp4|webm)(\?.*)?$/i, (route) => route.abort());
    await runTest(page);
  },
});

export const GOTO = { waitUntil: "domcontentloaded" as const };
export { expect };
