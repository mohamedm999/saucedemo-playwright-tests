import { Page, expect } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto("https://www.saucedemo.com/v1/");
  }

  async login(username: string, password: string) {
    await this.page.fill("#user-name", username);
    await this.page.fill("#password", password);
    await this.page.click("#login-button");
  }

  async expectSuccess() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  async expectError() {
    await expect(this.page.locator("[data-test='error']")).toBeVisible();
  }
}