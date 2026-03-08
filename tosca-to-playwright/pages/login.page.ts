import { type Page, type Locator } from '@playwright/test';

/**
 * Page Object for the Salesforce Login Page.
 * Mapped from Tosca Module: Login_Page (ID: 2000)
 *
 * Module Attributes:
 *   - Username  (ID: 2001) → usernameInput
 *   - Password  (ID: 2002) → passwordInput
 *   - LoginButton (ID: 2003) → loginButton
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#Login');
  }

  /**
   * Navigate to Salesforce login page.
   */
  async navigate(): Promise<void> {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Perform login with given credentials.
   * Corresponds to Tosca TestStep: Login (ID: 1001)
   *
   * @param username - Salesforce username (Tosca ModuleAttribute ID: 2001, actionMode: Input)
   * @param password - Salesforce password (Tosca ModuleAttribute ID: 2002, actionMode: Input)
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
