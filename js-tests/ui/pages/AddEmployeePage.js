// Page Object: PIM → Add Employee (/pim/addEmployee).
const { expect } = require('@playwright/test');

class AddEmployeePage {
  constructor(page) {
    this.page = page;
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    // Employee Id has no accessible name: find it through its field group
    this.employeeId = page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.requiredErrors = page.locator('.oxd-input-field-error-message', { hasText: 'Required' });
  }

  async open() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await expect(this.firstName).toBeVisible();
  }

  /** Fills the form and saves. Returns after the employee's details page has opened. */
  async create({ firstName, lastName, employeeId }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.employeeId.fill(employeeId);
    await this.saveButton.click();
    await this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
  }
}

module.exports = { AddEmployeePage };
