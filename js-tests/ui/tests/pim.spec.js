// OrangeHRM: PIM (employee management). Checklist: docs/test-design/checklist.md (UI-PIM-*)
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AddEmployeePage } = require('../pages/AddEmployeePage');
const { EmployeeListPage } = require('../pages/EmployeeListPage');
const env = require('../../env');

/** Unique test data, so parallel runs and other users of the demo site don't collide. */
function uniqueEmployee() {
  const stamp = `${Date.now()}`.slice(-7) + Math.floor(Math.random() * 10); // 8 digits, fits the Id field
  return { firstName: 'Autotest', lastName: `Pim${stamp}`, employeeId: stamp };
}

test.describe('PIM: employees', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(env.orange.user, env.orange.password);
    await expect(page).toHaveURL(/\/dashboard\/index/);
  });

  test('[UI-PIM-01] Add Employee without names shows "Required"', async ({ page }) => {
    const addPage = new AddEmployeePage(page);
    await addPage.open();

    await addPage.saveButton.click();

    await expect(addPage.requiredErrors).toHaveCount(2); // First Name + Last Name
    await expect(page).toHaveURL(/\/pim\/addEmployee/);
  });

  test('[UI-PIM-02] created employee can be found by Id and deleted', async ({ page }) => {
    const employee = uniqueEmployee();
    const addPage = new AddEmployeePage(page);
    const listPage = new EmployeeListPage(page);

    await test.step('create employee', async () => {
      await addPage.open();
      await addPage.create(employee);
    });

    await test.step('find employee by Id', async () => {
      await listPage.open();
      await listPage.searchById(employee.employeeId);
      const row = listPage.rowWithText(employee.lastName);
      await expect(row).toHaveCount(1);
      await expect(row).toContainText(employee.firstName);
    });

    await test.step('delete employee', async () => {
      await listPage.clickDeleteInRow(listPage.rowWithText(employee.lastName));
      await expect(listPage.confirmDialog).toContainText('Are you Sure?');
      await listPage.confirmDelete();
      await expect(listPage.toast).toContainText('Successfully Deleted');
    });

    await test.step('employee is no longer found', async () => {
      await listPage.searchById(employee.employeeId);
      await expect(listPage.noRecords).toBeVisible();
    });
  });
});
