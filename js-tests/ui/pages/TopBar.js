// Page Object: header shown on every page after login (page title + user menu).
class TopBar {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.oxd-topbar-header-breadcrumb h6');
    this.userMenu = page.locator('.oxd-userdropdown-tab');
  }

  async logout() {
    await this.userMenu.click();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}

module.exports = { TopBar };
