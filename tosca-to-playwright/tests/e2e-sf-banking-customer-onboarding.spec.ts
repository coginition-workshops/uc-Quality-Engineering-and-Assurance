import { test, expect } from '@playwright/test';
import {
  LoginPage,
  SalesforceHomePage,
  CustomerOnboardingFormPage,
  CustomerConfirmationPage,
  LogoutPage,
} from '../pages';
import {
  loginCredentials,
  customerData,
  expectedConfirmationMessage,
} from '../test-data/customer-onboarding.data';

/**
 * E2E Test: Salesforce Banking Customer Onboarding
 * Converted from Tosca TestCase: E2E_SF_Banking_Customer_Onboarding (ID: 1000)
 *
 * Test Flow:
 *   Step 1 (ID: 1001) - Login to Salesforce
 *   Step 2 (ID: 1002) - Navigate to Customer Onboarding via App Launcher
 *   Step 3 (ID: 1003) - Enter Customer Details (First Name, Last Name, Email, Phone, Address, DOB)
 *   Step 4 (ID: 1004) - Upload KYC Document
 *   Step 5 (ID: 1005) - Select Account Type & Submit
 *   Step 6 (ID: 1006) - Validate Confirmation (Success Message + Buffer CustomerID)
 *   Step 7 (ID: 1007) - Logout
 */
test.describe('E2E_SF_Banking_Customer_Onboarding', () => {
  let loginPage: LoginPage;
  let salesforceHomePage: SalesforceHomePage;
  let onboardingFormPage: CustomerOnboardingFormPage;
  let confirmationPage: CustomerConfirmationPage;
  let logoutPage: LogoutPage;

  /** Buffered values (equivalent to Tosca Buffers) */
  let bufferedCustomerId: string;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    salesforceHomePage = new SalesforceHomePage(page);
    onboardingFormPage = new CustomerOnboardingFormPage(page);
    confirmationPage = new CustomerConfirmationPage(page);
    logoutPage = new LogoutPage(page);
  });

  test('should complete full customer onboarding flow', async ({ page }) => {
    /**
     * ──────────────────────────────────────────────
     * Step 1: Login
     * Tosca TestStep ID: 1001, Module: Login_Page (2000)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Input Username (ModuleAttribute 2001): provided via SF_USERNAME env var
     *   - Input Password (ModuleAttribute 2002): provided via SF_PASSWORD env var
     *   - Click LoginButton (ModuleAttribute 2003)
     */
    await test.step('Step 1: Login to Salesforce', async () => {
      await loginPage.navigate();
      await loginPage.login(loginCredentials.username, loginCredentials.password);
    });

    /**
     * ──────────────────────────────────────────────
     * Step 2: Navigate to Customer Onboarding
     * Tosca TestStep ID: 1002, Module: Salesforce_Home (2100)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Click AppLauncher (ModuleAttribute 2101)
     *   - Input SearchBox (ModuleAttribute 2102): "Customer Onboarding"
     *   - Click CustomersTab (ModuleAttribute 2103)
     */
    await test.step('Step 2: Navigate to Customer Onboarding', async () => {
      await salesforceHomePage.navigateToCustomerOnboarding();
    });

    /**
     * ──────────────────────────────────────────────
     * Step 3: Enter Customer Details
     * Tosca TestStep ID: 1003, Module: Customer_Onboarding_Form (2200)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Input FirstName (ModuleAttribute 2201): "Michael"
     *   - Input LastName  (ModuleAttribute 2202): "Dawson"
     *   - Input Email     (ModuleAttribute 2203): "michael.dawson@example.com"
     *   - Input Phone     (ModuleAttribute 2204): "9876543210"
     *   - Input Address   (ModuleAttribute 2205): "45 Riverdale Street, Austin, TX"
     *   - Input DOB       (ModuleAttribute 2206): "1990-11-22"
     */
    await test.step('Step 3: Enter Customer Details', async () => {
      await onboardingFormPage.fillCustomerDetails(customerData);
    });

    /**
     * ──────────────────────────────────────────────
     * Step 4: Upload KYC Document
     * Tosca TestStep ID: 1004, Module: Customer_Onboarding_Form (2200)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Input KYC_DocumentUpload (ModuleAttribute 2207): file path
     *   Note: Original Tosca path "C:\TestData\KYC\M_Dawson_ID.png" converted to relative path
     */
    await test.step('Step 4: Upload KYC Document', async () => {
      await onboardingFormPage.uploadKycDocument(customerData.kycDocumentPath);
    });

    /**
     * ──────────────────────────────────────────────
     * Step 5: Select Account Type & Submit
     * Tosca TestStep ID: 1005, Module: Customer_Onboarding_Form (2200)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Select AccountTypeDropdown (ModuleAttribute 2208): "Savings Account"
     *   - Click SubmitButton (ModuleAttribute 2209)
     */
    await test.step('Step 5: Select Account Type and Submit', async () => {
      await onboardingFormPage.selectAccountTypeAndSubmit(customerData.accountType);
    });

    /**
     * ──────────────────────────────────────────────
     * Step 6: Validate Confirmation
     * Tosca TestStep ID: 1006, Module: Customer_Confirmation (2300)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Verify SuccessMessage (ModuleAttribute 2301): "Customer onboarding completed successfully"
     *   - Buffer CustomerID (ModuleAttribute 2302) → bufferName: "CustomerID"
     */
    await test.step('Step 6: Validate Confirmation', async () => {
      await confirmationPage.verifySuccessMessage(expectedConfirmationMessage);

      // Buffer the CustomerID (equivalent to Tosca Buffer action)
      bufferedCustomerId = await confirmationPage.getCustomerId();
      expect(bufferedCustomerId).toBeTruthy();
      console.log(`[Tosca Buffer] CustomerID = ${bufferedCustomerId}`);
    });

    /**
     * ──────────────────────────────────────────────
     * Step 7: Logout
     * Tosca TestStep ID: 1007, Module: Logout_Page (2400)
     * ──────────────────────────────────────────────
     * Actions:
     *   - Click ProfileMenu (ModuleAttribute 2401)
     *   - Click LogoutButton (ModuleAttribute 2402)
     */
    await test.step('Step 7: Logout', async () => {
      await logoutPage.logout();
    });
  });
});
