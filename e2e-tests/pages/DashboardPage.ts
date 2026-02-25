import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage - Page Object for Dashboard
 * Handles dashboard interactions for all user roles
 */
export class DashboardPage extends BasePage {
  // Locators - Navigation
  readonly dashboardLink: Locator;
  readonly loanApplicationsLink: Locator;
  readonly userManagementLink: Locator;
  readonly reportsLink: Locator;
  readonly logoutButton: Locator;

  // Locators - Dashboard Content
  readonly welcomeHeading: Locator;
  readonly totalApplicationsCard: Locator;
  readonly pendingReviewCard: Locator;
  readonly totalLoanAmountCard: Locator;
  readonly approvedAmountCard: Locator;
  readonly recentApplicationsTable: Locator;
  readonly applyForLoanButton: Locator;
  readonly viewAllButton: Locator;

  // Locators - User Info
  readonly userNameDisplay: Locator;
  readonly userRoleDisplay: Locator;

  constructor(page: Page) {
    super(page);
    // Navigation
    this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
    this.loanApplicationsLink = page.getByRole('link', { name: 'Loan Applications' });
    this.userManagementLink = page.getByRole('link', { name: 'User Management' });
    this.reportsLink = page.getByRole('link', { name: 'Reports' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });

    // Dashboard Content
    this.welcomeHeading = page.locator('h1').filter({ hasText: 'Welcome' });
    this.totalApplicationsCard = page.getByText('Total Applications');
    this.pendingReviewCard = page.getByText('Pending Review');
    this.totalLoanAmountCard = page.getByText('Total Loan Amount');
    this.approvedAmountCard = page.getByText('Approved Amount');
    this.recentApplicationsTable = page.locator('table');
    this.applyForLoanButton = page.getByRole('button', { name: 'Apply for Loan' }).first();
    this.viewAllButton = page.getByRole('button', { name: 'View All' });

    // User Info
    this.userNameDisplay = page.locator('aside').locator('text=/\\w+\\s*\\w*/');
    this.userRoleDisplay = page.locator('aside').locator('text=/(admin|loan officer|applicant)/i');
  }

  /**
   * Navigate to dashboard
   */
  async goto(): Promise<void> {
    await this.navigate('/dashboard');
    await this.waitForPageLoad();
  }

  /**
   * Verify dashboard page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.welcomeHeading).toBeVisible();
    await expect(this.dashboardLink).toBeVisible();
  }

  /**
   * Verify admin dashboard elements
   */
  async verifyAdminDashboard(): Promise<void> {
    await expect(this.userManagementLink).toBeVisible();
    await expect(this.reportsLink).toBeVisible();
    await expect(this.totalApplicationsCard).toBeVisible();
  }

  /**
   * Verify loan officer dashboard elements
   */
  async verifyOfficerDashboard(): Promise<void> {
    await expect(this.userManagementLink).not.toBeVisible();
    await expect(this.reportsLink).toBeVisible();
    await expect(this.totalApplicationsCard).toBeVisible();
  }

  /**
   * Verify applicant dashboard elements
   */
  async verifyApplicantDashboard(): Promise<void> {
    await expect(this.userManagementLink).not.toBeVisible();
    await expect(this.reportsLink).not.toBeVisible();
    await expect(this.applyForLoanButton).toBeVisible();
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeHeading);
  }

  /**
   * Click apply for loan button
   */
  async clickApplyForLoan(): Promise<void> {
    await this.applyForLoanButton.click();
    await this.page.waitForURL('**/loans/new');
  }

  /**
   * Navigate to loan applications
   */
  async goToLoanApplications(): Promise<void> {
    await this.loanApplicationsLink.click();
    await this.page.waitForURL('**/loans');
  }

  /**
   * Navigate to user management (admin only)
   */
  async goToUserManagement(): Promise<void> {
    await this.userManagementLink.click();
    await this.page.waitForURL('**/users');
  }

  /**
   * Navigate to reports
   */
  async goToReports(): Promise<void> {
    await this.reportsLink.click();
    await this.page.waitForURL('**/reports');
  }

  /**
   * Logout from application
   */
  async logout(): Promise<void> {
    // Wait for the logout button to be visible before clicking
    await this.logoutButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.logoutButton.click();
    await this.page.waitForURL('**/login', { timeout: 10000 });
  }

  /**
   * Get statistics from dashboard cards
   */
  async getStatistics(): Promise<{
    totalApplications: string;
    pendingReview: string;
    totalLoanAmount: string;
    approvedAmount: string;
  }> {
    const totalApps = await this.totalApplicationsCard.locator('..').locator('text=/\\d+/').first().textContent();
    const pending = await this.pendingReviewCard.locator('..').locator('text=/\\d+/').first().textContent();
    const totalAmount = await this.totalLoanAmountCard.locator('..').locator('text=/\\$[\\d,]+/').first().textContent();
    const approved = await this.approvedAmountCard.locator('..').locator('text=/\\$[\\d,]+/').first().textContent();

    return {
      totalApplications: totalApps || '0',
      pendingReview: pending || '0',
      totalLoanAmount: totalAmount || '$0',
      approvedAmount: approved || '$0',
    };
  }

  /**
   * Check if recent applications table has data
   */
  async hasRecentApplications(): Promise<boolean> {
    const rows = await this.recentApplicationsTable.locator('tbody tr').count();
    return rows > 0;
  }
}
