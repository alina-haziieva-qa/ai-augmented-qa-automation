// Page Object: PIM → Employee List (/pim/viewEmployeeList).
const { expect } = require('@playwright/test');

class EmployeeListPage {
  constructor(page) {
    this.page = page;
    this.employeeIdFilter = page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resultRows = page.locator('.oxd-table-body').getByRole('row');
    this.noRecords = page.getByText('No Records Found').first();
    this.confirmDialog = page.getByRole('dialog');
    this.toast = page.locator('.oxd-toast');
  }

  async open() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await expect(this.searchButton).toBeVisible();
  }

  async searchById(employeeId) {
    await this.employeeIdFilter.fill(employeeId);
    await this.searchButton.click();
  }

  rowWithText(text) {
    return this.resultRows.filter({ hasText: text });
  }

  /** Clicks the trash icon in the row (the icon button has no accessible name). */
  async clickDeleteInRow(row) {
    await row.locator('button:has(i.bi-trash)').click();
  }

  async confirmDelete() {
    await this.confirmDialog.getByRole('button', { name: 'Yes, Delete' }).click();
  }
}

module.exports = { EmployeeListPage };
