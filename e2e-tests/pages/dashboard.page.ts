import { Page, expect } from '@playwright/test';
import { TestConfig, AppType } from '../config/test-config';

export class DashboardPage {
  constructor(private page: Page, private appType: AppType) {}

  private get baseUrl() {
    return TestConfig[this.appType].baseUrl;
  }

  get dashboardUrl() {
    return this.appType === 'dotnet'
      ? `${this.baseUrl}/Dashboard`
      : `${this.baseUrl}/dashboard`;
  }

  get welcomeMessage() {
    return this.page.locator('[data-testid="welcome-message"]');
  }

  get totalEmployees() {
    return this.page.locator('[data-testid="total-employees"]');
  }

  get totalDepartments() {
    return this.page.locator('[data-testid="total-departments"]');
  }

  get logoutButton() {
    return this.page.locator('[data-testid="logout-btn"]');
  }

  get navDashboard() {
    return this.page.locator('[data-testid="nav-dashboard"]');
  }

  get navEmployees() {
    return this.page.locator('[data-testid="nav-employees"]');
  }

  get viewEmployeesBtn() {
    return this.page.locator('[data-testid="view-employees-btn"]');
  }

  get addEmployeeBtn() {
    return this.page.locator('[data-testid="add-employee-btn"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.dashboardUrl, { waitUntil: 'networkidle' });
  }

  async verifyDashboard(): Promise<void> {
    await expect(this.welcomeMessage).toBeVisible();
    await expect(this.totalEmployees).toBeVisible();
    await expect(this.totalDepartments).toBeVisible();
  }

  async verifyWelcomeMessage(username: string): Promise<void> {
    await expect(this.welcomeMessage).toContainText(username);
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  async navigateToEmployees(): Promise<void> {
    await this.navEmployees.click();
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ path: `screenshots/${name}-${this.appType}.png`, fullPage: true });
  }
}
