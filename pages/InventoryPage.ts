import { Page, Locator } from "@playwright/test";

/**
 * Page Object for the SauceDemo inventory (products) page.
 * Exposes the elements and actions a test needs; the test does the asserting.
 */
export class InventoryPage {
  readonly page: Page;
  readonly items: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator(".inventory_item");
    this.cartBadge = page.locator(".shopping_cart_badge");
  }

  async addFirstItemToCart() {
    await this.items.first().getByRole("button", { name: "Add to cart" }).click();
  }
}
