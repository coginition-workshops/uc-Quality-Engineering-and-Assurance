import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object for the Customer Confirmation Page.
 * Mapped from Tosca Module: Customer_Confirmation (ID: 2300)
 *
 * Module Attributes:
 *   - SuccessMessage (ID: 2301) → successMessage
 *   - CustomerID     (ID: 2302) → customerIdText
 */
export class CustomerConfirmationPage {
  readonly page: Page;
  readonly successMessage: Locator;
  readonly customerIdText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = page.locator('.slds-notify__content, .toastMessage, [data-key="success"]')
      .first();
    this.customerIdText = page.locator('[data-field="CustomerID"], .customer-id, #customerId')
      .first();
  }

  /**
   * Verify the confirmation success message matches the expected text.
   * Corresponds to Tosca TestStep: Validate_Confirmation (ID: 1006)
   *
   * Tosca Mapping:
   *   - SuccessMessage (ID: 2301, actionMode: Verify, value: "Customer onboarding completed successfully")
   *
   * @param expectedMessage - The expected confirmation message text
   */
  async verifySuccessMessage(expectedMessage: string): Promise<void> {
    await expect(this.successMessage).toBeVisible({ timeout: 15_000 });
    await expect(this.successMessage).toContainText(expectedMessage);
  }

  /**
   * Capture the generated Customer ID.
   * Corresponds to Tosca TestStep: Validate_Confirmation (ID: 1006)
   *
   * Tosca Mapping:
   *   - CustomerID (ID: 2302, actionMode: Buffer, bufferName: "CustomerID")
   *   In Tosca, this value is buffered for reuse in subsequent test steps.
   *   In Playwright, we return it for assertion or logging.
   *
   * @returns The Customer ID string
   */
  async getCustomerId(): Promise<string> {
    await expect(this.customerIdText).toBeVisible({ timeout: 10_000 });
    const customerId = await this.customerIdText.textContent();
    return customerId?.trim() ?? '';
  }
}
