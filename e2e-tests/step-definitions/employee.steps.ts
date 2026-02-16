import { Given, When, Then } from '@cucumber/cucumber';
import { expect, Dialog } from '@playwright/test';
import { EmployeePage } from '../pages/employee.page';
import { AppType } from '../config/test-config';

let employeePage: EmployeePage;
let initialCount: number;

Given('I navigate to the employee list page', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  employeePage = new EmployeePage(this.page, appType);
  this.employeePage = employeePage;
  await employeePage.navigateToList();
  await this.page.waitForTimeout(1000);
});

Given('I navigate to the add employee page', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  employeePage = new EmployeePage(this.page, appType);
  this.employeePage = employeePage;
  await employeePage.navigateToCreate();
  await this.page.waitForTimeout(1000);
});


Then('I should see the employee table with records', async function () {
  const table = this.page.locator('[data-testid="employee-table"]');
  await expect(table).toBeVisible({ timeout: 10000 });
  const rows = this.page.locator('[data-testid="employee-row"]');
  const count = await rows.count();
  expect(count).toBeGreaterThan(0);
});

When('I fill in the employee form with valid data', async function () {
  await employeePage.fillEmployeeForm({
    name: 'Test Employee',
    email: 'test.employee@company.com',
    department: 'QA',
    designation: 'Test Engineer',
    phone: '555-9999',
  });
});

When('I submit the employee form', async function () {
  await employeePage.submitForm();
  await this.page.waitForTimeout(2000);
});

Then('I should see the new employee in the list', async function () {
  await this.page.waitForTimeout(1000);
  const url = this.page.url();
  const isListPage = url.includes('employee') || url.includes('Employee');
  expect(isListPage).toBeTruthy();
  const employeeNames = this.page.locator('[data-testid="employee-name"]');
  const count = await employeeNames.count();
  let found = false;
  for (let i = 0; i < count; i++) {
    const text = await employeeNames.nth(i).textContent();
    if (text?.includes('Test Employee')) {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
});

When('I click edit on the first employee', async function () {
  const editBtns = this.page.locator('[data-testid="edit-btn"]');
  await editBtns.first().click();
  await this.page.waitForTimeout(1000);
});

When('I update the employee name', async function () {
  const nameInput = this.page.locator('[data-testid="name-input"]');
  await nameInput.clear();
  await nameInput.fill('Updated Employee');
});

Then('I should see the updated employee in the list', async function () {
  await this.page.waitForTimeout(1000);
  const employeeNames = this.page.locator('[data-testid="employee-name"]');
  const count = await employeeNames.count();
  let found = false;
  for (let i = 0; i < count; i++) {
    const text = await employeeNames.nth(i).textContent();
    if (text?.includes('Updated Employee')) {
      found = true;
      break;
    }
  }
  expect(found).toBeTruthy();
});

When('I delete the first employee', async function () {
  const rows = this.page.locator('[data-testid="employee-row"]');
  initialCount = await rows.count();
  this.page.on('dialog', async (dialog: Dialog) => {
    await dialog.accept();
  });
  const deleteBtns = this.page.locator('[data-testid="delete-btn"]');
  await deleteBtns.first().click();
  await this.page.waitForTimeout(2000);
});

Then('the employee count should decrease by one', async function () {
  const rows = this.page.locator('[data-testid="employee-row"]');
  const newCount = await rows.count();
  expect(newCount).toBe(initialCount - 1);
});

When('I submit the employee form without filling required fields', async function () {
  await employeePage.submitForm();
  await this.page.waitForTimeout(500);
});

Then('I should see form validation errors', async function () {
  const validationErrors = this.page.locator('.text-danger, .field-validation-error, [data-testid$="-error"]');
  const count = await validationErrors.count();
  expect(count).toBeGreaterThan(0);
});
