import { type Page, type Locator } from '@playwright/test';

/**
 * Page Object for the Salesforce Home Page.
 * Mapped from Tosca Module: Salesforce_Home (ID: 2100)
 *
 * Module Attributes:
 *   - AppLauncher   (ID: 2101) → appLauncherButton
 *   - SearchBox     (ID: 2102) → searchBox
 *   - CustomersTab  (ID: 2103) → customersTab
 */
export class SalesforceHomePage {
  readonly page: Page;
  readonly appLauncherButton: Locator;
  readonly searchBox: Locator;
  readonly customersTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appLauncherButton = page.locator('.slds-icon-waffle');
    this.searchBox = page.locator('input[placeholder="Search apps and items..."]');
    this.customersTab = page.getByRole('option', { name: 'Customer Onboarding' });
  }

  /**
   * Navigate to Customer Onboarding via App Launcher.
   * Corresponds to Tosca TestStep: Navigate_To_Onboarding (ID: 1002)
   *
   * Steps:
   *   1. Click App Launcher (Tosca ModuleAttribute ID: 2101, actionMode: Click)
   *   2. Input search term (Tosca ModuleAttribute ID: 2102, actionMode: Input, value: "Customer Onboarding")
   *   3. Click Customers Tab (Tosca ModuleAttribute ID: 2103, actionMode: Click)
   */
  async navigateToCustomerOnboarding(): Promise<void> {
    await this.appLauncherButton.click();
    await this.searchBox.waitFor({ state: 'visible' });
    await this.searchBox.fill('Customer Onboarding');
    await this.customersTab.click();
    await this.page.waitForLoadState('networkidle');
  }
}
