import { defineConfig, devices } from "@playwright/test";

/**
 * §16 — smoke tests for the brief-form happy path and for every WhatsApp link
 * resolving with the correct prefill. Those are the two things whose silent
 * failure would cost real revenue.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  /* Deliberately serial. A single Next server plus a media-forward site makes
     parallel workers contend, and the failures that produces are noise about
     the machine rather than signal about the site. A suite that cries wolf
     gets ignored, which is worse than a suite that takes forty seconds. */
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 1,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "npm run build && npm run start",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
      },
});
