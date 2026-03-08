import { type Page, type Locator } from '@playwright/test';

/**
 * Page Object for the Logout functionality.
 * Mapped from Tosca Module: Logout_Page (ID: 2400)
 *
 * Module Attributes:
 *   - ProfileMenu  (ID: 2401) → profileMenu
 *   - LogoutButton (ID: 2402) → logoutButton
 */
export class LogoutPage {
  readonly page: Page;
  readonly profileMenu: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileMenu = page.locator('.profileTrigger, button[data-aura-class="uiImage"]')
      .first();
    this.logoutButton = page.getByRole('menuitem', { name: 'Log Out' });
  }

  /**
   * Perform logout from Salesforce.
   * Corresponds to Tosca TestStep: Logout (ID: 1007)
   *
   * Steps:
   *   1. Click Profile Menu (Tosca ModuleAttribute ID: 2401, actionMode: Click)
   *   2. Click Logout Button (Tosca ModuleAttribute ID: 2402, actionMode: Click)
   */
  async logout(): Promise<void> {
    await this.profileMenu.click();
    await this.logoutButton.waitFor({ state: 'visible' });
    await this.logoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
