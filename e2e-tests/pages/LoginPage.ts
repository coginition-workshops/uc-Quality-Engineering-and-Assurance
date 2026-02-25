import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage - Page Object for Login functionality
 * Handles user authentication and login form interactions
 */
export class LoginPage extends BasePage {
  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly registerLink: Locator;
  readonly errorMessage: Locator;
  readonly welcomeText: Locator;
  readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByPlaceholder('Enter your email');
    this.passwordInput = page.getByPlaceholder('Enter your password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.registerLink = page.getByRole('link', { name: 'Register here' });
    this.errorMessage = page.locator('[role="alert"]');
    this.welcomeText = page.getByText('Welcome Back');
    this.loadingSpinner = page.locator('.animate-spin');
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/login');
    await this.waitForPageLoad();
  }

  /**
   * Verify login page is displayed
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.welcomeText).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }

  /**
   * Fill login form with credentials
   */
  async fillLoginForm(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /**
   * Click sign in button
   */
  async clickSignIn(): Promise<void> {
    await this.signInButton.click();
  }

  /**
   * Perform complete login action
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillLoginForm(email, password);
    await this.clickSignIn();
    // Wait for navigation or error
    await this.page.waitForURL(/\/(dashboard|login)/, { timeout: 10000 });
  }

  /**
   * Login with admin credentials
   */
  async loginAsAdmin(): Promise<void> {
    await this.login('admin@loanapp.com', 'admin123');
  }

  /**
   * Login with loan officer credentials
   */
  async loginAsOfficer(): Promise<void> {
    await this.login('officer@loanapp.com', 'officer123');
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Navigate to registration page
   */
  async goToRegister(): Promise<void> {
    await this.registerLink.click();
    await this.page.waitForURL('**/register');
  }

  /**
   * Check if login was successful (redirected to dashboard)
   */
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/.*dashboard/);
  }

  /**
   * Verify demo account info is displayed
   */
  async verifyDemoAccountsVisible(): Promise<void> {
    await expect(this.page.getByText('Demo Accounts:')).toBeVisible();
    await expect(this.page.getByText('admin@loanapp.com')).toBeVisible();
    await expect(this.page.getByText('officer@loanapp.com')).toBeVisible();
  }
}
