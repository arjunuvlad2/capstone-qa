import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import logins from "../test-data/logins.json";

/**
 * CAPSTONE REQUIREMENT 3 — Data-driven testing.
 * One test's logic runs over many rows from test-data/logins.json. Each row becomes
 * its OWN reported test (not a loop hidden inside one test), so a failure names the case.
 */
for (const row of logins) {
  test(`login: ${row.user} → ${row.outcome}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(row.user, row.password);

    if (row.outcome === "success") {
      await expect(page).toHaveURL(/inventory/);
    } else {
      // toContainText tolerates SauceDemo's "Epic sadface:" prefix.
      await expect(login.error).toContainText(row.contains);
    }
  });
}
