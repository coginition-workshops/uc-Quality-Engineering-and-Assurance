/**
 * Functional Test Cases: Claims
 * Maps to Excel Test IDs: UI-053 through UI-060
 * Total: 8 test cases
 */

import { test, expect } from '@playwright/test';

const claimsTableHeaders = ['Claim #', 'Policy', 'Claimant', 'Type', 'Status', 'Amount', 'Reserve', 'Filed', 'Adjuster'];

test.describe('Claims Panel (UI-053 to UI-060)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Claims")');
    await page.waitForSelector('text=Claims Overview');
  });

  test('UI-053: Verify Claims Overview heading displays', async ({ page }) => {
    await expect(page.locator('text=Claims Overview')).toBeVisible();
  });

  test('UI-054: Verify 4 KPI summary cards - Total Claims, Amount, Reserve, Litigation', async ({ page }) => {
    await expect(page.locator('p.text-xs:has-text("Total Claims")')).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Total Amount")')).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Total Reserve")')).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("In Litigation")')).toBeVisible();
  });

  test('UI-055: Verify Total Amount shows currency format with $', async ({ page }) => {
    // Total Amount is in bg-amber-50 card, value is p.text-2xl.font-bold.text-amber-700
    const totalAmount = page.locator('.bg-amber-50 p.text-2xl.font-bold');
    const text = await totalAmount.textContent();
    expect(text).toMatch(/^\$/);
  });

  test('UI-056: Verify claims table with all 9 column headers', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    for (const header of claimsTableHeaders) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
  });

  test('UI-057: Verify claim numbers follow CL-YYYY-NNNNN format', async ({ page }) => {
    const claimNumbers = page.locator('td.font-mono.text-blue-600').first();
    const text = await claimNumbers.textContent();
    expect(text).toMatch(/^CL-\d{4}-\d{5}$/);
  });

  test('UI-058: Verify claim amounts are in currency format', async ({ page }) => {
    // Amounts are in td.text-right.font-semibold
    const amounts = page.locator('td.text-right.font-semibold');
    const count = await amounts.count();
    expect(count).toBeGreaterThan(0);
    const text = await amounts.first().textContent();
    expect(text).toMatch(/^\$/);
  });

  test('UI-059: Verify clicking claim row opens Claim Details with status badges', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('h3:has-text("Claim Details")')).toBeVisible();
    // Selected claim detail shows claim number and status badge
    const detailPanel = page.locator('.w-80');
    await expect(detailPanel.locator('span.font-mono.text-blue-600')).toBeVisible();
    await expect(detailPanel.locator('span.rounded-full')).toBeVisible();
  });

  test('UI-060: Verify claim detail panel shows description text > 10 chars', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    const description = page.locator('.w-80 .bg-gray-50 p.text-sm.text-gray-700');
    await expect(description).toBeVisible();
    const text = await description.textContent();
    expect(text!.length).toBeGreaterThan(10);
  });
});
