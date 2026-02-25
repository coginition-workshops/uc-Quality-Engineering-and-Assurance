import { test, expect } from '@playwright/test';
import { LoginPage, RegisterPage, DashboardPage, NewLoanPage, LoanDetailPage, LoanListPage } from '../pages';
import { generateTestUser, generateLoanData, clearBrowserState } from '../utils/test-helpers';

/**
 * Loan Application Test Suite
 * Tests for loan application submission and viewing
 */

test.describe('Loan Application - Applicant Flow', () => {
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let dashboardPage: DashboardPage;
  let newLoanPage: NewLoanPage;
  let loanDetailPage: LoanDetailPage;
  let loanListPage: LoanListPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    dashboardPage = new DashboardPage(page);
    newLoanPage = new NewLoanPage(page);
    loanDetailPage = new LoanDetailPage(page);
    loanListPage = new LoanListPage(page);
    await clearBrowserState(page);
  });

  test('should navigate to new loan page from dashboard', async ({ page }) => {
    // Register new user
    await registerPage.goto();
    await registerPage.registerTestUser();
    await dashboardPage.verifyApplicantDashboard();
    
    // Navigate to new loan page
    await dashboardPage.clickApplyForLoan();
    await expect(page).toHaveURL(/.*loans\/new/);
    await newLoanPage.verifyPageLoaded();
  });

  test('should display loan application form correctly', async () => {
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
    await newLoanPage.verifyPageLoaded();
  });

  test('should submit personal loan application successfully', async ({ page }) => {
    // Register new user
    await registerPage.goto();
    await registerPage.registerTestUser();
    
    // Apply for personal loan
    await newLoanPage.goto();
    const loanData = generateLoanData('personal');
    await newLoanPage.applyForLoan(loanData);
    
    // Verify redirected to loan detail page
    await expect(page).toHaveURL(/.*loans\/[a-f0-9-]+/);
    await loanDetailPage.verifyPageLoaded();
    await loanDetailPage.verifyStatus('submitted');
  });

  test('should submit home loan application successfully', async ({ page }) => {
    await registerPage.goto();
    await registerPage.registerTestUser();
    
    await newLoanPage.goto();
    const loanData = generateLoanData('home');
    await newLoanPage.applyForLoan(loanData);
    
    await expect(page).toHaveURL(/.*loans\/[a-f0-9-]+/);
    await loanDetailPage.verifyStatus('submitted');
  });

  test('should submit auto loan application successfully', async ({ page }) => {
    await registerPage.goto();
    await registerPage.registerTestUser();
    
    await newLoanPage.goto();
    const loanData = generateLoanData('auto');
    await newLoanPage.applyForLoan(loanData);
    
    await expect(page).toHaveURL(/.*loans\/[a-f0-9-]+/);
    await loanDetailPage.verifyStatus('submitted');
  });

  test('should calculate and display monthly payment', async () => {
    await registerPage.goto();
    await registerPage.registerTestUser();
    
    await newLoanPage.goto();
    await newLoanPage.selectLoanType('personal');
    await newLoanPage.fillLoanAmount('10000');
    await newLoanPage.selectLoanTerm('12');
    
    await newLoanPage.verifyMonthlyPaymentDisplayed();
  });

  test('should view submitted loan in loan list', async () => {
    // Register and submit loan
    await registerPage.goto();
    const { email, password } = await registerPage.registerTestUser();
    
    await newLoanPage.goto();
    const loanData = generateLoanData('personal');
    await newLoanPage.applyForLoan(loanData);
    
    // Go to loan list
    await loanListPage.goto();
    await loanListPage.verifyPageLoaded();
    
    const loanCount = await loanListPage.getLoanCount();
    expect(loanCount).toBeGreaterThan(0);
  });

  test('should view loan details from list', async ({ page }) => {
    await registerPage.goto();
    await registerPage.registerTestUser();
    
    // Submit a loan
    await newLoanPage.goto();
    const loanData = generateLoanData('personal');
    await newLoanPage.applyForLoan(loanData);
    
    // Go to list and view details
    await loanListPage.goto();
    await loanListPage.viewLoan(0);
    
    await expect(page).toHaveURL(/.*loans\/[a-f0-9-]+/);
    await loanDetailPage.verifyPageLoaded();
  });
});

test.describe('Loan Application - Validation', () => {
  let registerPage: RegisterPage;
  let newLoanPage: NewLoanPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    newLoanPage = new NewLoanPage(page);
    await clearBrowserState(page);
    
    // Register and navigate to new loan page
    await registerPage.goto();
    await registerPage.registerTestUser();
    await newLoanPage.goto();
  });

  test('should require loan amount', async ({ page }) => {
    await newLoanPage.selectLoanType('personal');
    await newLoanPage.selectLoanTerm('12');
    await newLoanPage.submitApplication();
    
    // Should stay on the page due to validation
    await expect(page).toHaveURL(/.*loans\/new/);
  });

  test('should require loan term selection', async ({ page }) => {
    await newLoanPage.selectLoanType('personal');
    await newLoanPage.fillLoanAmount('10000');
    // Don't select term
    await newLoanPage.submitApplication();
    
    // Form should have validation
    await expect(page).toHaveURL(/.*loans\/new/);
  });
});

test.describe('Loan Application - Different Loan Types', () => {
  let registerPage: RegisterPage;
  let newLoanPage: NewLoanPage;
  let loanDetailPage: LoanDetailPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    newLoanPage = new NewLoanPage(page);
    loanDetailPage = new LoanDetailPage(page);
    await clearBrowserState(page);
    
    await registerPage.goto();
    await registerPage.registerTestUser();
  });

  test('should apply correct interest rate for personal loan (12.5%)', async () => {
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('personal'));
    
    const details = await loanDetailPage.getLoanDetails();
    expect(details.rate).toContain('12.5');
  });

  test('should apply correct interest rate for home loan (7.5%)', async () => {
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('home'));
    
    const details = await loanDetailPage.getLoanDetails();
    expect(details.rate).toContain('7.5');
  });

  test('should apply correct interest rate for auto loan (9.0%)', async () => {
    await newLoanPage.goto();
    await newLoanPage.applyForLoan(generateLoanData('auto'));
    
    const details = await loanDetailPage.getLoanDetails();
    expect(details.rate).toContain('9');
  });
});
