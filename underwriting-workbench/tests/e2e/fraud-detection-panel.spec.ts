/**
 * Functional Test Cases: Fraud Detection
 * Maps to Excel Test IDs: UI-093 through UI-100
 * Total: 8 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Fraud Detection Panel (UI-093 to UI-100)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Fraud Detection")');
    await page.waitForTimeout(1500);
  });

  test('UI-093: Verify Fraud Detection heading displays', async ({ page }) => {
    await expect(page.locator('h2:has-text("Fraud Detection")')).toBeVisible();
  });

  test('UI-094: Verify Run Fraud Scan button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Run Fraud Scan")')).toBeVisible();
  });

  test('UI-095: Verify severity KPI cards - Critical, High, Medium, Low', async ({ page }) => {
    await expect(page.locator('p.text-xs:has-text("Critical")').first()).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("High")').first()).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Medium")').first()).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Low")').first()).toBeVisible();
    // KPI values: p.text-3xl.font-bold
    const kpiValues = page.locator('.grid.grid-cols-4 p.text-3xl');
    const count = await kpiValues.count();
    expect(count).toBe(4);
    for (let i = 0; i < count; i++) {
      const text = await kpiValues.nth(i).textContent();
      expect(Number(text)).toBeGreaterThanOrEqual(0);
    }
  });

  test('UI-096: Verify fraud alert cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-4 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-097: Verify each alert shows severity badge', async ({ page }) => {
    const severityBadges = page.locator('.space-y-4 > .bg-white.border span.rounded-full');
    expect(await severityBadges.count()).toBeGreaterThan(0);
  });

  test('UI-098: Verify each alert shows fraud score and indicators', async ({ page }) => {
    // Score is shown via FraudScoreBar as span.text-sm.font-bold with number
    const scores = page.locator('.space-y-4 > .bg-white.border span.text-sm.font-bold');
    expect(await scores.count()).toBeGreaterThan(0);
    // "Fraud Indicators:" label
    const indicators = page.locator('text=Fraud Indicators:');
    expect(await indicators.count()).toBeGreaterThan(0);
  });

  test('UI-099: Verify Investigate button is visible on alerts', async ({ page }) => {
    const investigateButtons = page.locator('button:has-text("Investigate")');
    expect(await investigateButtons.count()).toBeGreaterThan(0);
  });

  test('UI-100: Verify Dismiss button is visible on alerts', async ({ page }) => {
    const dismissButtons = page.locator('button:has-text("Dismiss")');
    expect(await dismissButtons.count()).toBeGreaterThan(0);
  });
});
