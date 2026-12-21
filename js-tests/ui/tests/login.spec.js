// OrangeHRM: authentication. Checklist: docs/test-design/checklist.md (UI-LOGIN-*)
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { TopBar } = require('../pages/TopBar');
const env = require('../../env');

test.describe('Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('[UI-LOGIN-01] valid credentials open the Dashboard', async ({ page }) => {
    await loginPage.login(env.orange.user, env.orange.password);

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(new TopBar(page).pageTitle).toHaveText('Dashboard');
  });

  test('[UI-LOGIN-02] wrong password shows "Invalid credentials"', async ({ page }) => {
    await loginPage.login(env.orange.user, 'wrong-password');

    await expect(loginPage.errorAlert).toContainText('Invalid credentials');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('[UI-LOGIN-03] empty form shows "Required" for both fields', async ({ page }) => {
    await loginPage.loginButton.click();

    await expect(loginPage.usernameError).toHaveText('Required');
    await expect(loginPage.passwordError).toHaveText('Required');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('[UI-LOGIN-04] logout returns to the login page', async ({ page }) => {
    await loginPage.login(env.orange.user, env.orange.password);
    await expect(page).toHaveURL(/\/dashboard\/index/);

    await new TopBar(page).logout();

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});

test('[UI-LOGIN-05] protected page without a session redirects to login', async ({ page }) => {
  await page.goto('/web/index.php/pim/viewEmployeeList');

  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(new LoginPage(page).loginButton).toBeVisible();
});
