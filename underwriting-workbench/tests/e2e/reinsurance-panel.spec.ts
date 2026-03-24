/**
 * Functional Test Cases: Reinsurance
 * Maps to Excel Test IDs: UI-087 through UI-092
 * Total: 6 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Reinsurance Panel (UI-087 to UI-092)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Reinsurance")');
    await page.waitForSelector('text=Reinsurance Treaties');
  });

  test('UI-087: Verify Reinsurance Treaties heading displays', async ({ page }) => {
    await expect(page.locator('text=Reinsurance Treaties')).toBeVisible();
  });

  test('UI-088: Verify Request Placement button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Request Placement")')).toBeVisible();
  });

  test('UI-089: Verify Active Treaties, Total Retention, and Pending KPIs', async ({ page }) => {
    await expect(page.locator('p.text-xs:has-text("Active Treaties")')).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Total Retention")')).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Pending")').first()).toBeVisible();
    // 3 KPI cards exist in grid-cols-3
    const kpiCards = page.locator('.grid.grid-cols-3 .rounded-xl');
    const count = await kpiCards.count();
    expect(count).toBe(3);
  });

  test('UI-090: Verify treaty cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-4 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-091: Verify each treaty shows reinsurer name and details', async ({ page }) => {
    const names = page.locator('.space-y-4 > .bg-white.border h4');
    expect(await names.count()).toBeGreaterThan(0);
    await expect(page.locator('text=Retention Limit').first()).toBeVisible();
    await expect(page.locator('text=Cession %').first()).toBeVisible();
  });

  test('UI-092: Verify treaty cards show status and type badges', async ({ page }) => {
    const badges = page.locator('.space-y-4 > .bg-white.border span.rounded-full');
    expect(await badges.count()).toBeGreaterThan(0);
  });
});
