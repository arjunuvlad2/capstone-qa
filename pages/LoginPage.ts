import { Page, Locator } from "@playwright/test";

/**
 * Page Object for the SauceDemo login page.
 * Rule of the course: pages EXPOSE actions and elements; tests ASSERT.
 * There is deliberately NO expect() in here.
 */
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;
    // Resilient locators: stable ids / role, never positional XPath.
    this.username = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.error = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}
