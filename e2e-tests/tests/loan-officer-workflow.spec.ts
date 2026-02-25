import { test, expect } from '@playwright/test';
import { LoginPage, RegisterPage, DashboardPage, NewLoanPage, LoanDetailPage, LoanListPage } from '../pages';
import { generateLoanData, clearBrowserState, DEMO_ACCOUNTS, LOAN_STATUSES } from '../utils/test-helpers';

/**
 * Loan Officer Workflow Test Suite
 * Tests for loan review, approval, and rejection workflows
 * Note: These tests run serially to ensure database state consistency
 */

// Run tests serially to avoid database conflicts
test.describe.configure({ mode: 'serial' });

test.describe('Loan Officer - View and Review Loans', () => {
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let dashboardPage: DashboardPage;
  let newLoanPage: NewLoanPage;
  let loanDetailPage: LoanDetailPage;
  let loanListPage: LoanListPage;
  let createdLoanId: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    dashboardPage = new DashboardPage(page);
    newLoanPage = new NewLoanPage(page);
    loanDetailPage = new LoanDetailPage(page);
    loanListPage = new LoanListPage(page);
    await clearBrowserState(page);
  });

  test('should see all loan applications as loan officer', async ({ page }) => {
    // First, create a loan as applicant
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    // Store the loan ID for later tests
    createdLoanId = page.url().split('/').pop() || '';
    
    await dashboardPage.logout();

    // Login as loan officer
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    
    // Wait for dashboard to load
    await dashboardPage.verifyPageLoaded();
    
    // Check loan list
    await loanListPage.goto();
    await loanListPage.verifyPageLoaded();
    
    // Wait for table to load
    await page.waitForTimeout(1000);
    const count = await loanListPage.getLoanCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should view loan details and see action buttons', async ({ page }) => {
    // Create a loan as applicant
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    // Get the loan URL
    const loanUrl = page.url();
    const loanId = loanUrl.split('/').pop();
    
    await dashboardPage.logout();

    // Login as loan officer
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyPageLoaded();
    
    // View the loan
    await loanDetailPage.goto(loanId!);
    await loanDetailPage.verifyPageLoaded();
    
    // Verify action buttons are visible
    const startReviewVisible = await loanDetailPage.isActionVisible('startReview');
    expect(startReviewVisible).toBe(true);
  });
});

test.describe('Loan Officer - Approval Workflow', () => {
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let dashboardPage: DashboardPage;
  let newLoanPage: NewLoanPage;
  let loanDetailPage: LoanDetailPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    dashboardPage = new DashboardPage(page);
    newLoanPage = new NewLoanPage(page);
    loanDetailPage = new LoanDetailPage(page);
    await clearBrowserState(page);
  });

  test('should complete full approval workflow: submitted -> under_review -> credit_check -> approved', async ({ page }) => {
    // Create a loan as applicant
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    const loanUrl = page.url();
    const loanId = loanUrl.split('/').pop();
    
    // Verify initial status
    await loanDetailPage.verifyStatus('submitted');
    
    await dashboardPage.logout();

    // Login as loan officer
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyPageLoaded();
    await loanDetailPage.goto(loanId!);
    await loanDetailPage.verifyPageLoaded();

    // Step 1: Start Review
    await loanDetailPage.startReview();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('under review');

    // Step 2: Run Credit Check
    await loanDetailPage.runCreditCheck();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('credit check');

    // Step 3: Approve Loan
    await loanDetailPage.approveLoan();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('approved');
  });

  test('should disburse approved loan', async ({ page }) => {
    // Create and approve a loan
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    const loanUrl = page.url();
    const loanId = loanUrl.split('/').pop();
    
    await dashboardPage.logout();

    // Login as officer and process loan
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyPageLoaded();
    await loanDetailPage.goto(loanId!);
    await loanDetailPage.verifyPageLoaded();

    // Process through workflow
    await loanDetailPage.startReview();
    await page.waitForTimeout(500);
    await loanDetailPage.runCreditCheck();
    await page.waitForTimeout(500);
    await loanDetailPage.approveLoan();
    await page.waitForTimeout(500);

    // Disburse
    await loanDetailPage.disburseLoan();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('disbursed');
  });
});

test.describe('Loan Officer - Rejection Workflow', () => {
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let dashboardPage: DashboardPage;
  let newLoanPage: NewLoanPage;
  let loanDetailPage: LoanDetailPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    dashboardPage = new DashboardPage(page);
    newLoanPage = new NewLoanPage(page);
    loanDetailPage = new LoanDetailPage(page);
    await clearBrowserState(page);
  });

  test('should reject loan application', async ({ page }) => {
    // Create a loan as applicant
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    const loanUrl = page.url();
    const loanId = loanUrl.split('/').pop();
    
    await dashboardPage.logout();

    // Login as loan officer
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyPageLoaded();
    await loanDetailPage.goto(loanId!);
    await loanDetailPage.verifyPageLoaded();

    // Reject the loan
    await loanDetailPage.rejectLoan();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('rejected');
  });

  test('should reject loan after review', async ({ page }) => {
    // Create a loan
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    const loanUrl = page.url();
    const loanId = loanUrl.split('/').pop();
    
    await dashboardPage.logout();

    // Login as officer
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyPageLoaded();
    await loanDetailPage.goto(loanId!);
    await loanDetailPage.verifyPageLoaded();

    // Start review then reject
    await loanDetailPage.startReview();
    await page.waitForTimeout(500);
    await loanDetailPage.rejectLoan();
    await page.waitForTimeout(500);
    await loanDetailPage.verifyStatus('rejected');
  });
});

test.describe('Loan Officer - Dashboard Statistics', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await clearBrowserState(page);
  });

  test('should display loan statistics on dashboard', async ({ page }) => {
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.verifyOfficerDashboard();
    
    // Verify statistics cards are visible
    await expect(page.getByText('Total Applications')).toBeVisible();
    await expect(page.getByText('Pending Review')).toBeVisible();
    await expect(page.getByText('Total Loan Amount')).toBeVisible();
    await expect(page.getByText('Approved Amount')).toBeVisible();
  });

  test('should access reports page', async ({ page }) => {
    await loginPage.goto();
    await loginPage.loginAsOfficer();
    await dashboardPage.goToReports();
    
    await expect(page).toHaveURL(/.*reports/);
  });
});
