import { defineConfig, devices } from "@playwright/test";

/**
 * Capstone Playwright configuration.
 * - retries only in CI (a network blip against a live demo site shouldn't fail a local run)
 * - HTML report so every run — local or CI — produces the same artifact
 * - trace on first retry so you can debug a flake after the fact
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  expect: { timeout: 7_000 },
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
