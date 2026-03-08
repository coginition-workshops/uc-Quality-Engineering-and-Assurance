import { type Page, type Locator } from '@playwright/test';
import path from 'path';
import type { CustomerData } from '../test-data/customer-onboarding.data';

/**
 * Page Object for the Customer Onboarding Form.
 * Mapped from Tosca Module: Customer_Onboarding_Form (ID: 2200)
 *
 * Module Attributes:
 *   - FirstName            (ID: 2201) → firstNameInput
 *   - LastName             (ID: 2202) → lastNameInput
 *   - Email                (ID: 2203) → emailInput
 *   - Phone                (ID: 2204) → phoneInput
 *   - Address              (ID: 2205) → addressInput
 *   - DOB                  (ID: 2206) → dobInput
 *   - KYC_DocumentUpload   (ID: 2207) → kycUploadInput
 *   - AccountTypeDropdown  (ID: 2208) → accountTypeDropdown
 *   - SubmitButton         (ID: 2209) → submitButton
 */
export class CustomerOnboardingFormPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly dobInput: Locator;
  readonly kycUploadInput: Locator;
  readonly accountTypeDropdown: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByLabel('First Name');
    this.lastNameInput = page.getByLabel('Last Name');
    this.emailInput = page.getByLabel('Email');
    this.phoneInput = page.getByLabel('Phone');
    this.addressInput = page.getByLabel('Address');
    this.dobInput = page.getByLabel('Date of Birth');
    this.kycUploadInput = page.locator('input[type="file"]');
    this.accountTypeDropdown = page.getByLabel('Account Type');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
  }

  /**
   * Fill in all customer details on the onboarding form.
   * Corresponds to Tosca TestStep: Enter_Customer_Details (ID: 1003)
   *
   * @param data - Customer data object containing all form field values
   *
   * Tosca Mapping:
   *   - FirstName (ID: 2201, actionMode: Input, value: "Michael")
   *   - LastName  (ID: 2202, actionMode: Input, value: "Dawson")
   *   - Email     (ID: 2203, actionMode: Input, value: "michael.dawson@example.com")
   *   - Phone     (ID: 2204, actionMode: Input, value: "9876543210")
   *   - Address   (ID: 2205, actionMode: Input, value: "45 Riverdale Street, Austin, TX")
   *   - DOB       (ID: 2206, actionMode: Input, value: "1990-11-22")
   */
  async fillCustomerDetails(data: CustomerData): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
    await this.addressInput.fill(data.address);
    await this.dobInput.fill(data.dateOfBirth);
  }

  /**
   * Upload KYC document.
   * Corresponds to Tosca TestStep: Upload_KYC (ID: 1004)
   *
   * @param filePath - Relative path to the KYC document file
   *
   * Tosca Mapping:
   *   - KYC_DocumentUpload (ID: 2207, actionMode: Input, value: "C:\TestData\KYC\M_Dawson_ID.png")
   *   Note: Original Tosca path was Windows-based. Playwright uses relative paths from project root.
   */
  async uploadKycDocument(filePath: string): Promise<void> {
    const absolutePath = path.resolve(filePath);
    await this.kycUploadInput.setInputFiles(absolutePath);
  }

  /**
   * Select account type from dropdown and submit the form.
   * Corresponds to Tosca TestStep: Submit_Onboarding (ID: 1005)
   *
   * @param accountType - The account type to select (e.g., "Savings Account")
   *
   * Tosca Mapping:
   *   - AccountTypeDropdown (ID: 2208, actionMode: Select, value: "Savings Account")
   *   - SubmitButton        (ID: 2209, actionMode: Click)
   */
  async selectAccountTypeAndSubmit(accountType: string): Promise<void> {
    await this.accountTypeDropdown.selectOption({ label: accountType });
    await this.submitButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
