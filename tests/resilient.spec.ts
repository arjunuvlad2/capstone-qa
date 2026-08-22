import { test, expect } from "@playwright/test";

/**
 * CAPSTONE REQUIREMENT 4 — Resilient locators + one self-healed test.
 *
 * The first test uses RESILIENT locators — role/placeholder, how a user perceives the
 * page — so it survives cosmetic refactors. The second is BRITTLE on purpose: it fails,
 * and healing it (with the repair prompt pattern) is the exercise.
 */

test("resilient locators log in without a single brittle selector", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page).toHaveURL(/inventory/);
});

/*
 * SELF-HEAL ME  (@lab — fails on purpose; excluded from `npm test` and the CI gate)
 *
 * The selector below is brittle and stale — a positional path that no longer matches.
 * Heal it with the repair prompt pattern:
 *   1. Run `npm run lab:heal` and read the error.
 *   2. Give Copilot: the error + the intent ("fill the username field") + the current DOM.
 *   3. It should propose the resilient fix:  page.getByPlaceholder("Username")
 *   4. Apply it, re-run, and JUDGE that the healed test still tests the right thing.
 */
test("BRITTLE — heal me @lab", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  // ✗ brittle & wrong on purpose — replace after diagnosing.
  await page.locator("form > div:nth-child(9) input").fill("standard_user");
});
