import { test, expect, GOTO } from "./fixtures";


/**
 * §16 — the brief-form happy path. A silently failing brief form is the worst
 * possible failure on this site, so this covers the whole walk: each step, the
 * required-field guards, the localStorage draft, and the consent gate.
 *
 * The final submit needs DATABASE_URL, so it is skipped without one rather
 * than asserting against a failure state that is expected locally.
 */

const hasDb = Boolean(process.env.DATABASE_URL);

test.describe("Send a brief", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/start", GOTO);
    await page.evaluate(() => localStorage.removeItem("aim.brief.v1"));
    await page.reload({ waitUntil: "domcontentloaded" });
  });

  test("step one will not advance without an offer", async ({ page }) => {
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText(/pick at least one/i)).toBeVisible();
  });

  test("walks all five steps and gates on the required answers", async ({ page }) => {
    /* 1 — offer */
    await page.getByRole("button", { name: /Brand films & campaigns/ }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    /* 2 — the story is required, and short answers are rejected */
    await expect(page.getByRole("heading", { name: /what's the story/i })).toBeVisible();
    await page.getByLabel(/who is the brand/i).fill("Too short");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText(/a couple of sentences/i)).toBeVisible();

    await page
      .getByLabel(/who is the brand/i)
      .fill(
        "A Kerala spice brand that has been run by the same family for three generations. They believe the story of where the spice comes from is worth more than the packaging.",
      );
    await page.getByRole("button", { name: "Continue" }).click();

    /* 3 — scope, all optional */
    await expect(page.getByRole("heading", { name: /^scope$/i })).toBeVisible();
    await page.getByRole("button", { name: "Brand film", exact: true }).click();
    await page.getByRole("button", { name: "Malayalam", exact: true }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    /* 4 — timeline and budget, all optional */
    await expect(page.getByRole("heading", { name: /timeline & budget/i })).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();

    /* 5 — WhatsApp number and consent are required */
    await expect(page.getByRole("heading", { name: /^you$/i })).toBeVisible();
    await page.getByRole("button", { name: /send brief/i }).click();
    await expect(page.getByText(/we need a number we can reply on/i)).toBeVisible();

    await page.getByLabel(/whatsapp number/i).fill("+91 98765 43210");
    await page.getByRole("button", { name: /send brief/i }).click();
    await expect(page.getByText(/we need this to hold your details/i)).toBeVisible();

    await page.getByRole("checkbox").check();
  });

  /* Split out so the walk above always runs. Only the write needs a database. */
  test("submits and lands on the confirmation", async ({ page }) => {
    test.skip(!hasDb, "Submitting needs DATABASE_URL");

    await page.getByRole("button", { name: /Brand films & campaigns/ }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await page
      .getByLabel(/who is the brand/i)
      .fill(
        "A Kerala spice brand run by the same family for three generations. They believe where the spice comes from is worth more than the packaging.",
      );
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByLabel(/whatsapp number/i).fill("+91 98765 43210");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /send brief/i }).click();

    await expect(page.getByRole("heading", { name: /we have it/i })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole("link", { name: /continue on whatsapp/i })).toBeVisible();
  });

  test("a draft survives a reload", async ({ page }) => {
    await page.getByRole("button", { name: /Content engines/ }).click();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByLabel(/project name/i).fill("Monsoon launch film");
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByText(/draft restored from this device/i)).toBeVisible();
    await expect(page.getByLabel(/project name/i)).toHaveValue("Monsoon launch film");
  });

  test("/start is noindex", async ({ page }) => {
    await page.goto("/start", GOTO);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");
  });
});
