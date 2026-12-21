// Page Object: OrangeHRM login page (/auth/login).
// Keeps locators in one place, so a UI change is fixed here, not in every test.
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.getByRole('alert');
    // "Required" hint under a specific field
    this.usernameError = page.locator('.oxd-input-group', { has: this.username }).locator('.oxd-input-field-error-message');
    this.passwordError = page.locator('.oxd-input-group', { has: this.password }).locator('.oxd-input-field-error-message');
  }

  async open() {
    await this.page.goto('/web/index.php/auth/login');
    await expect(this.loginButton).toBeVisible();
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
