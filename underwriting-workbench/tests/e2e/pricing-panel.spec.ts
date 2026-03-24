/**
 * Functional Test Cases: Pricing Engine
 * Maps to Excel Test IDs: UI-079 through UI-086
 * Total: 8 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Pricing Engine Panel (UI-079 to UI-086)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Pricing Engine")');
    await page.waitForTimeout(1000);
  });

  test('UI-079: Verify Pricing Engine heading displays', async ({ page }) => {
    await expect(page.locator('h2:has-text("Pricing Engine")')).toBeVisible();
  });

  test('UI-080: Verify Calculate New Quote button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Calculate New Quote")')).toBeVisible();
  });

  test('UI-081: Verify at least one pricing quote is displayed', async ({ page }) => {
    const quotes = page.locator('.space-y-6 > .bg-white.border');
    expect(await quotes.count()).toBeGreaterThan(0);
  });

  test('UI-082: Verify quote shows total premium in $ currency format', async ({ page }) => {
    // Total premium: p.text-3xl.font-bold.text-green-600
    const premium = page.locator('p.text-3xl.font-bold.text-green-600').first();
    const text = await premium.textContent();
    expect(text).toMatch(/^\$/);
  });

  test('UI-083: Verify quote shows Base Premium, Adjusted Premium, Taxes and Valid Until', async ({ page }) => {
    await expect(page.locator('text=Base Premium').first()).toBeVisible();
    await expect(page.locator('text=Adjusted Premium').first()).toBeVisible();
    await expect(page.locator('text=Taxes & Fees').first()).toBeVisible();
    await expect(page.locator('text=Valid Until').first()).toBeVisible();
  });

  test('UI-084: Verify quote shows Policy ID reference', async ({ page }) => {
    const policyRef = page.locator('text=/Policy:/');
    expect(await policyRef.count()).toBeGreaterThan(0);
  });

  test('UI-085: Verify quote shows Quote ID reference', async ({ page }) => {
    const quoteRef = page.locator('text=/Quote:/');
    expect(await quoteRef.count()).toBeGreaterThan(0);
  });

  test('UI-086: Verify calculation timestamp is shown', async ({ page }) => {
    const calcText = page.locator('text=/Calculated:/');
    expect(await calcText.count()).toBeGreaterThan(0);
  });
});
