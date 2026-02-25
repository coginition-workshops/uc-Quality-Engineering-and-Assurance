import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoanListPage - Page Object for Loan Applications List
 * Handles loan list display and filtering
 */
export class LoanListPage extends BasePage {
  // Locators - Page Elements
  readonly pageTitle: Locator;
  readonly searchInput: Locator;
  readonly statusFilter: Locator;
  readonly typeFilter: Locator;
  readonly applicationCount: Locator;

  // Locators - Table
  readonly loansTable: Locator;
  readonly tableRows: Locator;
  readonly noDataMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole('heading', { name: 'Loan Applications' });
    this.searchInput = page.getByPlaceholder(/Search by applicant name or ID/);
    this.statusFilter = page.getByRole('button', { name: /All Statuses|submitted|approved/ });
    this.typeFilter = page.getByRole('button', { name: /All Types|personal|home|auto/ });
    this.applicationCount = page.getByText(/\d+ Application/);
    this.loansTable = page.locator('table');
    this.tableRows = page.locator('table tbody tr');
    this.noDataMessage = page.getByText(/No loan applications/);
  }

  /**
   * Navigate to loan list page
   */
  async goto(): Promise<void> {
    await this.navigate('/loans');
    await this.waitForPageLoad();
  }

  /**
   * Verify page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
  }

  /**
   * Search for loans
   */
  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(500); // Wait for filter to apply
  }

  /**
   * Filter by status
   */
  async filterByStatus(status: string): Promise<void> {
    await this.statusFilter.click();
    await this.page.getByRole('option', { name: new RegExp(status, 'i') }).click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Filter by loan type
   */
  async filterByType(type: string): Promise<void> {
    await this.typeFilter.click();
    await this.page.getByRole('option', { name: new RegExp(type, 'i') }).click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Get number of loans displayed
   */
  async getLoanCount(): Promise<number> {
    return await this.tableRows.count();
  }

  /**
   * Click view button for a specific loan
   */
  async viewLoan(index: number = 0): Promise<void> {
    const viewButton = this.tableRows.nth(index).getByRole('button', { name: 'View' });
    await viewButton.click();
    await this.page.waitForURL(/\/loans\/[a-f0-9-]+/);
  }

  /**
   * Get loan data from table row
   */
  async getLoanData(index: number = 0): Promise<{
    id: string;
    applicant: string;
    type: string;
    amount: string;
    term: string;
    status: string;
    date: string;
  }> {
    const row = this.tableRows.nth(index);
    const cells = row.locator('td');
    
    return {
      id: (await cells.nth(0).textContent()) || '',
      applicant: (await cells.nth(1).textContent()) || '',
      type: (await cells.nth(2).textContent()) || '',
      amount: (await cells.nth(3).textContent()) || '',
      term: (await cells.nth(4).textContent()) || '',
      status: (await cells.nth(5).textContent()) || '',
      date: (await cells.nth(6).textContent()) || '',
    };
  }

  /**
   * Verify loan exists in list
   */
  async verifyLoanExists(applicantName: string): Promise<void> {
    await expect(this.loansTable).toContainText(applicantName);
  }

  /**
   * Verify no loans message
   */
  async verifyNoLoans(): Promise<void> {
    await expect(this.noDataMessage).toBeVisible();
  }
}
