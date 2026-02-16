import { Page, expect } from '@playwright/test';
import { TestConfig, AppType } from '../config/test-config';

export class LoginPage {
  constructor(private page: Page, private appType: AppType) {}

  private get baseUrl() {
    return TestConfig[this.appType].baseUrl;
  }

  get loginUrl() {
    return this.appType === 'dotnet'
      ? `${this.baseUrl}/Account/Login`
      : `${this.baseUrl}/login`;
  }

  get usernameInput() {
    return this.page.locator('[data-testid="username-input"]');
  }

  get passwordInput() {
    return this.page.locator('[data-testid="password-input"]');
  }

  get loginButton() {
    return this.page.locator('[data-testid="login-button"]');
  }

  get errorMessage() {
    return this.page.locator('[data-testid="error-message"]');
  }

  get loginTitle() {
    return this.page.locator('[data-testid="login-title"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto(this.loginUrl, { waitUntil: 'networkidle' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithValidCredentials(): Promise<void> {
    const { username, password } = TestConfig.credentials.valid;
    await this.login(username, password);
  }

  async loginWithInvalidCredentials(): Promise<void> {
    const { username, password } = TestConfig.credentials.invalid;
    await this.login(username, password);
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.loginTitle).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async verifyErrorMessage(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ path: `screenshots/${name}-${this.appType}.png`, fullPage: true });
  }
}
