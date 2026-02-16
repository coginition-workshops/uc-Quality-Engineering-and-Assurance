import { Page, expect, Dialog } from '@playwright/test';
import { TestConfig, AppType } from '../config/test-config';

export class EmployeePage {
  constructor(private page: Page, private appType: AppType) {}

  private get baseUrl() {
    return TestConfig[this.appType].baseUrl;
  }

  get employeeListUrl() {
    return this.appType === 'dotnet'
      ? `${this.baseUrl}/Employee/Index`
      : `${this.baseUrl}/employees`;
  }

  get employeeCreateUrl() {
    return this.appType === 'dotnet'
      ? `${this.baseUrl}/Employee/Create`
      : `${this.baseUrl}/employees/add`;
  }

  get listTitle() {
    return this.page.locator('[data-testid="employee-list-title"]');
  }

  get addEmployeeBtn() {
    return this.page.locator('[data-testid="add-employee-btn"]');
  }

  get employeeTable() {
    return this.page.locator('[data-testid="employee-table"]');
  }

  get employeeRows() {
    return this.page.locator('[data-testid="employee-row"]');
  }

  get employeeCount() {
    return this.page.locator('[data-testid="employee-count"]');
  }

  get emptyState() {
    return this.page.locator('[data-testid="empty-state"]');
  }

  get formTitle() {
    return this.page.locator('[data-testid="form-title"]');
  }

  get nameInput() {
    return this.page.locator('[data-testid="name-input"]');
  }

  get emailInput() {
    return this.page.locator('[data-testid="email-input"]');
  }

  get departmentInput() {
    return this.page.locator('[data-testid="department-input"]');
  }

  get designationInput() {
    return this.page.locator('[data-testid="designation-input"]');
  }

  get phoneInput() {
    return this.page.locator('[data-testid="phone-input"]');
  }

  get submitBtn() {
    return this.page.locator('[data-testid="submit-btn"]');
  }

  get cancelBtn() {
    return this.page.locator('[data-testid="cancel-btn"]');
  }

  get editButtons() {
    return this.page.locator('[data-testid="edit-btn"]');
  }

  get deleteButtons() {
    return this.page.locator('[data-testid="delete-btn"]');
  }

  get nameError() {
    return this.page.locator('[data-testid="name-error"]');
  }

  get emailError() {
    return this.page.locator('[data-testid="email-error"]');
  }

  async navigateToList(): Promise<void> {
    await this.page.goto(this.employeeListUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await this.page.waitForTimeout(1000);
  }

  async navigateToCreate(): Promise<void> {
    await this.page.goto(this.employeeCreateUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await this.page.waitForTimeout(1000);
  }

  async verifyEmployeeList(): Promise<void> {
    await expect(this.listTitle).toBeVisible();
    await expect(this.employeeTable).toBeVisible();
  }

  async fillEmployeeForm(data: {
    name: string;
    email: string;
    department: string;
    designation: string;
    phone: string;
  }): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.departmentInput.fill(data.department);
    await this.designationInput.fill(data.designation);
    await this.phoneInput.fill(data.phone);
  }

  async submitForm(): Promise<void> {
    await this.submitBtn.click();
  }

  async getEmployeeCount(): Promise<number> {
    return await this.employeeRows.count();
  }

  async editFirstEmployee(): Promise<void> {
    await this.editButtons.first().click();
  }

  async deleteFirstEmployee(): Promise<void> {
    this.page.on('dialog', async (dialog: Dialog) => {
      await dialog.accept();
    });
    await this.deleteButtons.first().click();
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ path: `screenshots/${name}-${this.appType}.png`, fullPage: true });
  }
}
