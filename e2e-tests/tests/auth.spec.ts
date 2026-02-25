import { test, expect } from '@playwright/test';
import { LoginPage, RegisterPage, DashboardPage } from '../pages';
import { generateTestUser, DEMO_ACCOUNTS, clearBrowserState } from '../utils/test-helpers';

/**
 * Authentication Test Suite
 * Tests for login and registration functionality
 */

test.describe('Authentication - Login', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await clearBrowserState(page);
    await loginPage.goto();
  });

  test('should display login page correctly', async () => {
    await loginPage.verifyPageLoaded();
    await loginPage.verifyDemoAccountsVisible();
  });

  test('should login successfully as admin', async () => {
    await loginPage.loginAsAdmin();
    await loginPage.verifyLoginSuccess();
    await dashboardPage.verifyAdminDashboard();
  });

  test('should login successfully as loan officer', async () => {
    await loginPage.loginAsOfficer();
    await loginPage.verifyLoginSuccess();
    await dashboardPage.verifyOfficerDashboard();
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login('invalid@email.com', 'wrongpassword');
    await loginPage.verifyErrorMessage('Invalid');
  });

  test('should show error for empty email', async ({ page }) => {
    await loginPage.fillLoginForm('', 'password123');
    await loginPage.clickSignIn();
    // Form validation should prevent submission
    await expect(page).toHaveURL(/.*login/);
  });

  test('should navigate to registration page', async ({ page }) => {
    await loginPage.goToRegister();
    await expect(page).toHaveURL(/.*register/);
  });

  test('should redirect authenticated user to dashboard', async ({ page }) => {
    // Login first
    await loginPage.loginAsAdmin();
    await loginPage.verifyLoginSuccess();
    
    // Try to access login page again
    await page.goto('http://localhost:5173/login');
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

test.describe('Authentication - Registration', () => {
  let registerPage: RegisterPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    dashboardPage = new DashboardPage(page);
    await clearBrowserState(page);
    await registerPage.goto();
  });

  test('should display registration page correctly', async () => {
    await registerPage.verifyPageLoaded();
  });

  test('should register new user successfully', async () => {
    const testUser = generateTestUser();
    await registerPage.register(testUser);
    await registerPage.verifyRegistrationSuccess();
    await dashboardPage.verifyApplicantDashboard();
  });

  test('should show error for mismatched passwords', async ({ page }) => {
    const testUser = generateTestUser();
    testUser.confirmPassword = 'differentpassword';
    
    await registerPage.fillRegistrationForm(testUser);
    await registerPage.clickCreateAccount();
    
    // Should stay on register page
    await expect(page).toHaveURL(/.*register/);
  });

  test('should show error for duplicate email', async () => {
    // Try to register with existing admin email
    await registerPage.register({
      firstName: 'Test',
      lastName: 'User',
      email: DEMO_ACCOUNTS.admin.email,
      password: 'testpass123',
      confirmPassword: 'testpass123',
    });
    
    await registerPage.verifyErrorMessage('already exists');
  });

  test('should navigate to login page', async ({ page }) => {
    await registerPage.goToLogin();
    await expect(page).toHaveURL(/.*login/);
  });
});

test.describe('Authentication - Logout', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await clearBrowserState(page);
  });

  test('should logout successfully', async ({ page }) => {
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await dashboardPage.verifyPageLoaded();
    
    await dashboardPage.logout();
    await expect(page).toHaveURL(/.*login/);
  });

  test('should clear session after logout', async ({ page }) => {
    await loginPage.goto();
    await loginPage.loginAsAdmin();
    await dashboardPage.verifyPageLoaded();
    
    await dashboardPage.logout();
    
    // Try to access protected page
    await page.goto('http://localhost:5173/dashboard');
    await expect(page).toHaveURL(/.*login/);
  });
});
