import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

/**
 * CAPSTONE REQUIREMENT 1 — UI tests with the Page Object Model.
 * The test reads like a user story; all the locators live in the page objects.
 * One test is tagged @smoke — it is fast, high-value, and gates every pull request.
 */

test("@smoke a standard user can log in and see the products", async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login("standard_user", "secret_sauce");

  await expect(page).toHaveURL(/inventory/);
  const inventory = new InventoryPage(page);
  await expect(inventory.items.first()).toBeVisible();
});

test("adding an item updates the cart badge to 1", async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login("standard_user", "secret_sauce");

  const inventory = new InventoryPage(page);
  await inventory.addFirstItemToCart();

  // Assert the OUTCOME, not just that a click happened.
  await expect(inventory.cartBadge).toHaveText("1");
});
