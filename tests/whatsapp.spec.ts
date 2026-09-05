import { test, expect, GOTO } from "./fixtures";


/**
 * §10, §22 — every WhatsApp link must open with correct, context-aware
 * prefilled text, and the number must be copyable where the link may be
 * blocked. These are the failures that would cost conversations silently.
 */

const configured = Boolean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

test.describe("WhatsApp CTAs", () => {
  test("the home hero offers a contact route with the right label", async ({ page }) => {
    await page.goto("/", GOTO);
    const cta = page.getByRole("link", { name: /message aimaginist studio on whatsapp|send aimaginist studio a brief/i }).first();
    await expect(cta).toBeVisible();
  });

  test("case study CTAs carry the project name in the prefill", async ({ page }) => {
    await page.goto("/work/kuttappan", GOTO);
    const cta = page
      .getByRole("link", { name: /whatsapp|brief/i })
      .filter({ hasText: /message us|send a brief/i })
      .first();
    const href = await cta.getAttribute("href");
    expect(href).toBeTruthy();

    if (configured) {
      expect(href).toContain("wa.me/");
      const text = decodeURIComponent(new URL(href!).searchParams.get("text") ?? "");
      expect(text).toContain("Kuttappan");
    } else {
      /* Before the number is live, CTAs point at /start rather than a dead
         wa.me link — and must not wear WhatsApp's mark or green. */
      expect(href).toBe("/start");
    }
  });

  test("offer pages carry the offer name in the prefill", async ({ page }) => {
    await page.goto("/services/brand-films", GOTO);

    /* Assert across every WhatsApp link on the page rather than the first one.
       The nav carries its own generic prefill and sits earlier in the DOM, so
       "the first link" is not the thing this requirement is about. */
    const hrefs = await page.locator('a[href*="wa.me"], a[href="/start"]').evaluateAll(
      (nodes) => nodes.map((n) => n.getAttribute("href") ?? ""),
    );
    expect(hrefs.length).toBeGreaterThan(0);

    if (configured) {
      /* /start also appears here as the secondary CTA; only wa.me links carry
         a prefill, so parse those and leave the rest alone. */
      const prefills = hrefs
        .filter((h) => h.startsWith("https://wa.me/"))
        .map((h) => decodeURIComponent(new URL(h).searchParams.get("text") ?? ""));
      expect(prefills.length).toBeGreaterThan(0);
      expect(prefills.some((t) => t.includes("Brand films"))).toBe(true);
    } else {
      expect(hrefs.every((h) => h === "/start")).toBe(true);
    }
  });

  test("no email CTA, mailto, scheduler or contact page exists anywhere", async ({ page }) => {
    for (const path of ["/", "/work", "/services", "/studio", "/journal", "/start"]) {
      await page.goto(path, GOTO);
      /* mailto is permitted only on the legal pages, where a written contact
         address is legally required. */
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
      await expect(page.locator('a[href*="calendly"], a[href*="cal.com"]')).toHaveCount(0);
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    }
    const res = await page.goto("/contact", GOTO);
    /* /contact redirects to /start rather than 404ing. */
    expect(page.url()).toContain("/start");
    expect(res?.status()).toBeLessThan(400);
  });

  test("the legal pages are the only place email appears", async ({ page }) => {
    await page.goto("/legal/privacy", GOTO);
    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  });
});
