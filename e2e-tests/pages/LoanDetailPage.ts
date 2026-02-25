import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoanDetailPage - Page Object for Loan Detail View
 * Handles loan details display and status updates
 */
export class LoanDetailPage extends BasePage {
  // Locators - Loan Information
  readonly loanTitle: Locator;
  readonly loanId: Locator;
  readonly statusBadge: Locator;
  readonly loanAmount: Locator;
  readonly loanTerm: Locator;
  readonly interestRate: Locator;
  readonly monthlyPayment: Locator;
  readonly loanType: Locator;
  readonly applicationDate: Locator;

  // Locators - Applicant Information
  readonly applicantName: Locator;
  readonly applicantEmail: Locator;

  // Locators - Status History
  readonly statusHistory: Locator;
  readonly statusHistoryItems: Locator;

  // Locators - Actions (Loan Officer/Admin)
  readonly startReviewButton: Locator;
  readonly runCreditCheckButton: Locator;
  readonly approveLoanButton: Locator;
  readonly rejectLoanButton: Locator;
  readonly disburseLoanButton: Locator;

  // Locators - Assignment (Admin)
  readonly assignedOfficer: Locator;

  // Locators - Notes
  readonly approvalNotes: Locator;
  readonly rejectionReason: Locator;

  // Locators - Navigation
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    // Loan Information
    this.loanTitle = page.locator('h1').filter({ hasText: /Loan Application|Personal Loan|Home Loan|Auto Loan/ });
    this.loanId = page.getByText(/ID: [a-f0-9-]+/);
    this.statusBadge = page.locator('text=/submitted|under review|credit check|approved|rejected|disbursed/i').first();
    this.loanAmount = page.getByText(/Loan Amount/).locator('..').locator('text=/\\$[\\d,]+/');
    this.loanTerm = page.getByText(/^Term$/).locator('..').locator('text=/\\d+ months/');
    this.interestRate = page.getByText(/Interest Rate/).locator('..').locator('text=/[\\d.]+%/');
    this.monthlyPayment = page.getByText(/Monthly Payment/).locator('..').locator('text=/\\$[\\d,]+/');
    this.loanType = page.getByText(/Loan Type/).locator('..').locator('text=/(personal|home|auto)/i');
    this.applicationDate = page.getByText(/Application Date/).locator('..');

    // Applicant Information
    this.applicantName = page.getByText(/^Name$/).locator('..').locator('p, span').last();
    this.applicantEmail = page.getByText(/^Email$/).locator('..').locator('p, span').last();

    // Status History
    this.statusHistory = page.getByText('Status History').locator('..');
    this.statusHistoryItems = page.locator('[class*="status-history"] > div, .space-y-4 > div').filter({ hasText: /\d{1,2}\/\d{1,2}\/\d{4}/ });

    // Actions
    this.startReviewButton = page.getByRole('button', { name: 'Start Review' });
    this.runCreditCheckButton = page.getByRole('button', { name: 'Run Credit Check' });
    this.approveLoanButton = page.getByRole('button', { name: /Approve/ });
    this.rejectLoanButton = page.getByRole('button', { name: /Reject/ });
    this.disburseLoanButton = page.getByRole('button', { name: /Disburse|Mark as Disbursed/ });

    // Assignment
    this.assignedOfficer = page.getByText('Assigned Officer').locator('..');

    // Notes
    this.approvalNotes = page.getByText('Approval Notes').locator('..');
    this.rejectionReason = page.getByText('Rejection Reason').locator('..');

    // Navigation
    this.backButton = page.locator('button').filter({ has: page.locator('svg') }).first();
  }

  /**
   * Navigate to loan detail page
   */
  async goto(loanId: string): Promise<void> {
    await this.navigate(`/loans/${loanId}`);
    await this.waitForPageLoad();
  }

  /**
   * Verify page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.loanTitle).toBeVisible();
    await expect(this.statusBadge).toBeVisible();
  }

  /**
   * Get current loan status
   */
  async getStatus(): Promise<string> {
    const statusText = await this.statusBadge.textContent();
    return statusText?.toLowerCase().trim() || '';
  }

  /**
   * Verify loan status
   */
  async verifyStatus(expectedStatus: string): Promise<void> {
    await expect(this.statusBadge).toContainText(new RegExp(expectedStatus, 'i'));
  }

  /**
   * Click confirm button in dialog
   */
  private async confirmDialog(): Promise<void> {
    const confirmButton = this.page.getByRole('button', { name: 'Confirm' });
    await confirmButton.waitFor({ state: 'visible', timeout: 5000 });
    await confirmButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Start review (Loan Officer action)
   */
  async startReview(): Promise<void> {
    await this.startReviewButton.click();
    await this.confirmDialog();
  }

  /**
   * Run credit check (Loan Officer action)
   */
  async runCreditCheck(): Promise<void> {
    await this.runCreditCheckButton.click();
    await this.confirmDialog();
  }

  /**
   * Approve loan (Loan Officer action)
   */
  async approveLoan(notes?: string): Promise<void> {
    await this.approveLoanButton.click();
    // Fill notes if provided
    if (notes) {
      const notesInput = this.page.getByPlaceholder(/notes/i);
      if (await notesInput.isVisible()) {
        await notesInput.fill(notes);
      }
    }
    await this.confirmDialog();
  }

  /**
   * Reject loan (Loan Officer action)
   */
  async rejectLoan(reason: string = 'Loan application rejected due to insufficient documentation'): Promise<void> {
    await this.rejectLoanButton.click();
    // Fill required rejection reason
    const reasonInput = this.page.getByPlaceholder(/Explain why the loan is being rejected/i);
    await reasonInput.waitFor({ state: 'visible', timeout: 5000 });
    await reasonInput.fill(reason);
    await this.confirmDialog();
  }

  /**
   * Mark loan as disbursed
   */
  async disburseLoan(): Promise<void> {
    await this.disburseLoanButton.click();
    await this.confirmDialog();
  }

  /**
   * Get loan details
   */
  async getLoanDetails(): Promise<{
    amount: string;
    term: string;
    rate: string;
    monthlyPayment: string;
    type: string;
  }> {
    return {
      amount: (await this.loanAmount.textContent()) || '',
      term: (await this.loanTerm.textContent()) || '',
      rate: (await this.interestRate.textContent()) || '',
      monthlyPayment: (await this.monthlyPayment.textContent()) || '',
      type: (await this.loanType.textContent()) || '',
    };
  }

  /**
   * Get status history count
   */
  async getStatusHistoryCount(): Promise<number> {
    return await this.statusHistoryItems.count();
  }

  /**
   * Verify status history contains entry
   */
  async verifyStatusHistoryContains(status: string): Promise<void> {
    await expect(this.statusHistory).toContainText(new RegExp(status, 'i'));
  }

  /**
   * Go back to loan list
   */
  async goBack(): Promise<void> {
    await this.backButton.click();
    await this.page.waitForURL('**/loans');
  }

  /**
   * Check if action button is visible
   */
  async isActionVisible(action: 'startReview' | 'creditCheck' | 'approve' | 'reject' | 'disburse'): Promise<boolean> {
    switch (action) {
      case 'startReview':
        return await this.startReviewButton.isVisible();
      case 'creditCheck':
        return await this.runCreditCheckButton.isVisible();
      case 'approve':
        return await this.approveLoanButton.isVisible();
      case 'reject':
        return await this.rejectLoanButton.isVisible();
      case 'disburse':
        return await this.disburseLoanButton.isVisible();
    }
  }
}
