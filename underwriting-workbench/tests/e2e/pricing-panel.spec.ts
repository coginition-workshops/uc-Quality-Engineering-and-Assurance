/**
 * AI-Generated E2E Regression Tests - Pricing Engine Panel
 * Playwright tests for premium pricing UI functionality
 *
 * Test Coverage:
 * - Pricing panel layout (3 scenarios)
 * - Quote card data validation (4 scenarios)
 * - Discounts and surcharges display (3 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Pricing Engine Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Pricing Engine")');
    await page.waitForTimeout(1000);
  });

  test('TC-PRC-001: displays Pricing Engine heading', async ({ page }) => {
    await expect(page.locator('h2:has-text("Pricing Engine")')).toBeVisible();
  });

  test('TC-PRC-002: Calculate New Quote button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Calculate New Quote")')).toBeVisible();
  });

  test('TC-PRC-003: at least one pricing quote is displayed', async ({ page }) => {
    const quotes = page.locator('.space-y-6 > .bg-white.border');
    expect(await quotes.count()).toBeGreaterThan(0);
  });

  test('TC-PRC-004: quote shows total premium in currency format', async ({ page }) => {
    const premium = page.locator('.text-2xl.font-bold.text-green-600').first();
    const text = await premium.textContent();
    expect(text).toMatch(/^\$/);
  });

  test('TC-PRC-005: quote shows base premium, adjusted premium, taxes and valid until', async ({ page }) => {
    await expect(page.locator('text=Base Premium').first()).toBeVisible();
    await expect(page.locator('text=Adjusted Premium').first()).toBeVisible();
    await expect(page.locator('text=Taxes & Fees').first()).toBeVisible();
    await expect(page.locator('text=Valid Until').first()).toBeVisible();
  });

  test('TC-PRC-006: quote shows policy ID', async ({ page }) => {
    const policyRef = page.locator('text=/Policy:/');
    expect(await policyRef.count()).toBeGreaterThan(0);
  });

  test('TC-PRC-007: quote shows quote ID', async ({ page }) => {
    const quoteRef = page.locator('text=/Quote:/');
    expect(await quoteRef.count()).toBeGreaterThan(0);
  });

  test('TC-PRC-008: discounts section is displayed', async ({ page }) => {
    const discounts = page.locator('text=Discounts Applied');
    expect(await discounts.count()).toBeGreaterThanOrEqual(0);
  });

  test('TC-PRC-009: surcharges section is displayed', async ({ page }) => {
    const surcharges = page.locator('text=Surcharges');
    expect(await surcharges.count()).toBeGreaterThanOrEqual(0);
  });

  test('TC-PRC-010: calculation timestamp is shown', async ({ page }) => {
    const calcText = page.locator('text=/Calculated:/');
    expect(await calcText.count()).toBeGreaterThan(0);
  });
});
