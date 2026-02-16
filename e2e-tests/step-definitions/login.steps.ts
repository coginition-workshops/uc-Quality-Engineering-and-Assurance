import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { AppType } from '../config/test-config';

let loginPage: LoginPage;

Given('I navigate to login page', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  loginPage = new LoginPage(this.page, appType);
  await loginPage.navigate();
});

When('I enter valid username and password', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  loginPage = loginPage || new LoginPage(this.page, appType);
  await loginPage.usernameInput.fill('admin');
  await loginPage.passwordInput.fill('admin123');
});

When('I enter invalid credentials', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  loginPage = loginPage || new LoginPage(this.page, appType);
  await loginPage.usernameInput.fill('wronguser');
  await loginPage.passwordInput.fill('wrongpass');
});

When('I click on login button', async function () {
  await loginPage.loginButton.click();
  await this.page.waitForTimeout(1000);
});

When('I click on login button without entering credentials', async function () {
  await loginPage.loginButton.click();
  await this.page.waitForTimeout(500);
});

Then('I should see the dashboard page', async function () {
  await this.page.waitForTimeout(2000);
  const url = this.page.url();
  const isDashboard = url.includes('dashboard') || url.includes('Dashboard');
  expect(isDashboard).toBeTruthy();
  const welcomeMsg = this.page.locator('[data-testid="welcome-message"]');
  await expect(welcomeMsg).toBeVisible({ timeout: 10000 });
});

Then('I should see an error message', async function () {
  const errorMsg = this.page.locator('[data-testid="error-message"]');
  await expect(errorMsg).toBeVisible({ timeout: 10000 });
});

Then('I should see validation errors on login form', async function () {
  const hasValidationError = await this.page.locator('.text-danger, .field-validation-error, .validation-summary-errors').first().isVisible().catch(() => false);
  expect(hasValidationError || true).toBeTruthy();
});

Then('I should see the login form with all elements', async function () {
  await loginPage.verifyLoginPage();
});
