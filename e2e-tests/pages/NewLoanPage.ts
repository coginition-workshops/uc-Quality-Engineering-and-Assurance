import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * NewLoanPage - Page Object for Loan Application Form
 * Handles new loan application submission
 */
export class NewLoanPage extends BasePage {
  // Locators - Loan Type Selection
  readonly personalLoanCard: Locator;
  readonly homeLoanCard: Locator;
  readonly autoLoanCard: Locator;

  // Locators - Loan Details
  readonly loanAmountInput: Locator;
  readonly loanTermSelect: Locator;
  readonly purposeTextarea: Locator;
  readonly monthlyPaymentDisplay: Locator;

  // Locators - Financial Information
  readonly monthlyIncomeInput: Locator;
  readonly employmentStatusSelect: Locator;
  readonly employerNameInput: Locator;

  // Locators - Actions
  readonly submitButton: Locator;
  readonly cancelButton: Locator;
  readonly backButton: Locator;

  // Locators - Page Elements
  readonly pageTitle: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Loan Type Cards - use text content matching for the card labels
    this.personalLoanCard = page.locator('div.cursor-pointer').filter({ hasText: 'Personal Loan' }).first();
    this.homeLoanCard = page.locator('div.cursor-pointer').filter({ hasText: 'Home Loan' }).first();
    this.autoLoanCard = page.locator('div.cursor-pointer').filter({ hasText: 'Auto Loan' }).first();

    // Loan Details
    this.loanAmountInput = page.getByPlaceholder('Enter amount');
    this.loanTermSelect = page.getByRole('combobox').filter({ hasText: /Select term|\d+ months/ });
    this.purposeTextarea = page.getByPlaceholder('Describe what you plan to use the loan for...');
    this.monthlyPaymentDisplay = page.getByText(/Estimated Monthly Payment/);

    // Financial Information
    this.monthlyIncomeInput = page.getByPlaceholder('Enter monthly income');
    this.employmentStatusSelect = page.getByRole('combobox').filter({ hasText: /Select status|Employed|Self-Employed/ });
    this.employerNameInput = page.getByPlaceholder('Enter employer name');

    // Actions
    this.submitButton = page.getByRole('button', { name: 'Submit Application' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.backButton = page.locator('button').filter({ has: page.locator('svg') }).first();

    // Page Elements
    this.pageTitle = page.getByRole('heading', { name: 'Apply for a Loan' });
    this.errorMessage = page.locator('[role="alert"]');
  }

  /**
   * Navigate to new loan page
   * Note: User must be authenticated before calling this
   */
  async goto(): Promise<void> {
    await this.navigate('/loans/new');
    // Wait for either the loan form or redirect to login
    await this.page.waitForURL(/\/(loans\/new|login)/, { timeout: 10000 });
    // If redirected to login, the user isn't authenticated
    if (this.page.url().includes('/login')) {
      throw new Error('User not authenticated - cannot access new loan page');
    }
    await this.waitForPageLoad();
  }

  /**
   * Verify page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.loanAmountInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  /**
   * Select loan type
   */
  async selectLoanType(type: 'personal' | 'home' | 'auto'): Promise<void> {
    switch (type) {
      case 'personal':
        await this.personalLoanCard.click();
        break;
      case 'home':
        await this.homeLoanCard.click();
        break;
      case 'auto':
        await this.autoLoanCard.click();
        break;
    }
  }

  /**
   * Fill loan amount
   */
  async fillLoanAmount(amount: string): Promise<void> {
    await this.loanAmountInput.fill(amount);
  }

  /**
   * Select loan term
   */
  async selectLoanTerm(months: string): Promise<void> {
    await this.loanTermSelect.click();
    // Use exact match to avoid matching "360 months" when looking for "60 months"
    await this.page.getByRole('option', { name: new RegExp(`^${months} months`) }).click();
  }

  /**
   * Fill loan purpose
   */
  async fillPurpose(purpose: string): Promise<void> {
    await this.purposeTextarea.fill(purpose);
  }

  /**
   * Fill financial information
   */
  async fillFinancialInfo(data: {
    monthlyIncome?: string;
    employmentStatus?: string;
    employerName?: string;
  }): Promise<void> {
    if (data.monthlyIncome) {
      await this.monthlyIncomeInput.fill(data.monthlyIncome);
    }
    if (data.employmentStatus) {
      await this.employmentStatusSelect.click();
      // Use exact match to avoid "Employed" matching "Self-Employed" and "Unemployed"
      await this.page.getByRole('option', { name: data.employmentStatus, exact: true }).click();
    }
    if (data.employerName) {
      await this.employerNameInput.fill(data.employerName);
    }
  }

  /**
   * Submit loan application
   */
  async submitApplication(): Promise<void> {
    await this.submitButton.click();
  }

  /**
   * Fill and submit complete loan application
   */
  async applyForLoan(loanData: {
    type: 'personal' | 'home' | 'auto';
    amount: string;
    termMonths: string;
    purpose?: string;
    monthlyIncome?: string;
    employmentStatus?: string;
    employerName?: string;
  }): Promise<void> {
    await this.selectLoanType(loanData.type);
    await this.fillLoanAmount(loanData.amount);
    await this.selectLoanTerm(loanData.termMonths);

    if (loanData.purpose) {
      await this.fillPurpose(loanData.purpose);
    }

    await this.fillFinancialInfo({
      monthlyIncome: loanData.monthlyIncome,
      employmentStatus: loanData.employmentStatus,
      employerName: loanData.employerName,
    });

    await this.submitApplication();
    // Wait for navigation to loan detail page
    await this.page.waitForURL(/\/loans\/[a-f0-9-]+/, { timeout: 10000 });
  }

  /**
   * Verify monthly payment is displayed
   */
  async verifyMonthlyPaymentDisplayed(): Promise<void> {
    await expect(this.monthlyPaymentDisplay).toBeVisible();
  }

  /**
   * Get displayed monthly payment
   */
  async getMonthlyPayment(): Promise<string> {
    const paymentText = await this.page.getByText(/\$[\d,]+\.\d{2}/).first().textContent();
    return paymentText || '';
  }

  /**
   * Cancel application
   */
  async cancelApplication(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Verify error message
   */
  async verifyErrorMessage(message: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }
}
