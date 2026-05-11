import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { users } from "../fixtures/users";

for (const [key, user] of Object.entries(users)) {
  test(`should validate login for ${key} user`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    if (user.expected === "success") {
      await loginPage.expectSuccess();
    } else {
      await loginPage.expectError();
    }
  });
}