import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * RegisterPage - Page Object for User Registration
 * Handles new user account creation
 */
export class RegisterPage extends BasePage {
  // Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly createAccountButton: Locator;
  readonly signInLink: Locator;
  readonly errorMessage: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.phoneInput = page.getByRole('textbox', { name: 'Phone' });
    this.addressInput = page.getByRole('textbox', { name: 'Address' });
    this.passwordInput = page.locator('input[name="password"]');
    this.confirmPasswordInput = page.locator('input[name="confirmPassword"]');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    this.errorMessage = page.locator('[role="alert"]');
    this.pageTitle = page.locator('div').filter({ hasText: /^Create Account$/ }).first();
  }

  /**
   * Navigate to registration page
   */
  async goto(): Promise<void> {
    await this.navigate('/register');
    await this.waitForPageLoad();
  }

  /**
   * Verify registration page is displayed
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.createAccountButton).toBeVisible();
  }

  /**
   * Fill registration form with user data
   */
  async fillRegistrationForm(userData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    password: string;
    confirmPassword: string;
  }): Promise<void> {
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.emailInput.fill(userData.email);
    
    if (userData.phone) {
      await this.phoneInput.fill(userData.phone);
    }
    
    if (userData.address) {
      await this.addressInput.fill(userData.address);
    }
    
    await this.passwordInput.fill(userData.password);
    await this.confirmPasswordInput.fill(userData.confirmPassword);
  }

  /**
   * Click create account button
   */
  async clickCreateAccount(): Promise<void> {
    await this.createAccountButton.click();
  }

  /**
   * Perform complete registration
   */
  async register(userData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    password: string;
    confirmPassword: string;
  }): Promise<void> {
    await this.fillRegistrationForm(userData);
    await this.clickCreateAccount();
    // Wait for navigation or error
    await this.page.waitForURL(/\/(dashboard|register)/, { timeout: 10000 });
  }

  /**
   * Register with random test user
   */
  async registerTestUser(): Promise<{ email: string; password: string }> {
    const timestamp = Date.now();
    const email = `testuser${timestamp}@example.com`;
    const password = 'testpass123';
    
    await this.register({
      firstName: 'Test',
      lastName: 'User',
      email,
      password,
      confirmPassword: password,
    });
    
    // Ensure we're on the dashboard after registration
    await this.page.waitForURL('**/dashboard', { timeout: 10000 });
    // Wait for the page to fully load
    await this.page.waitForLoadState('networkidle');
    
    return { email, password };
  }

  /**
   * Verify error message is displayed
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Verify registration success (redirected to dashboard)
   */
  async verifyRegistrationSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/.*dashboard/);
  }

  /**
   * Navigate to login page
   */
  async goToLogin(): Promise<void> {
    await this.signInLink.click();
    await this.page.waitForURL('**/login');
  }
}
