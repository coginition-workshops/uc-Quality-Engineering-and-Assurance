import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { AppType } from '../config/test-config';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;

Given('I am logged in as admin', async function () {
  const appType = (process.env.APP_TYPE as AppType) || 'angular';
  loginPage = new LoginPage(this.page, appType);
  dashboardPage = new DashboardPage(this.page, appType);
  this.loginPage = loginPage;
  this.dashboardPage = dashboardPage;
  this.appType = appType;

  await loginPage.navigate();
  await loginPage.loginWithValidCredentials();
  await this.page.waitForTimeout(2000);
});

When('I am on the dashboard page', async function () {
  const url = this.page.url();
  if (!url.includes('dashboard') && !url.includes('Dashboard')) {
    await dashboardPage.navigate();
  }
});

Then('I should see a welcome message with my username', async function () {
  const welcomeMsg = this.page.locator('[data-testid="welcome-message"]');
  await expect(welcomeMsg).toBeVisible({ timeout: 10000 });
  const text = await welcomeMsg.textContent();
  expect(text?.toLowerCase()).toContain('admin');
});

Then('I should see total employees count', async function () {
  const totalEmployees = this.page.locator('[data-testid="total-employees"]');
  await expect(totalEmployees).toBeVisible({ timeout: 10000 });
});

Then('I should see total departments count', async function () {
  const totalDepts = this.page.locator('[data-testid="total-departments"]');
  await expect(totalDepts).toBeVisible({ timeout: 10000 });
});

When('I click on view employees button', async function () {
  const viewBtn = this.page.locator('[data-testid="view-employees-btn"]');
  await viewBtn.click();
  await this.page.waitForTimeout(2000);
});

Then('I should see the employee list page', async function () {
  const url = this.page.url();
  const isEmployeePage = url.includes('employee') || url.includes('Employee');
  expect(isEmployeePage).toBeTruthy();
});

When('I click on logout button', async function () {
  const logoutBtn = this.page.locator('[data-testid="logout-btn"]');
  await logoutBtn.click();
  await this.page.waitForTimeout(2000);
});

Then('I should be redirected to login page', async function () {
  await this.page.waitForURL(/login|Login|Account/i, { timeout: 10000 }).catch(() => {});
  const url = this.page.url();
  const loginTitle = this.page.locator('[data-testid="login-title"]');
  const isLoginVisible = await loginTitle.isVisible().catch(() => false);
  const isLoginPage = url.toLowerCase().includes('login') || url.includes('Account') || isLoginVisible;
  expect(isLoginPage).toBeTruthy();
});
