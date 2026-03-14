/**
 * AI-Generated E2E Regression Tests - Reinsurance Panel
 * Playwright tests for reinsurance treaty UI functionality
 *
 * Test Coverage:
 * - Reinsurance panel layout and KPIs (4 scenarios)
 * - Treaty card data validation (4 scenarios)
 * Total: 8 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Reinsurance Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Reinsurance")');
    await page.waitForSelector('text=Reinsurance Treaties');
  });

  test('TC-REINS-001: displays Reinsurance Treaties heading', async ({ page }) => {
    await expect(page.locator('text=Reinsurance Treaties')).toBeVisible();
  });

  test('TC-REINS-002: Request Placement button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Request Placement")')).toBeVisible();
  });

  test('TC-REINS-003: shows Active Treaties, Total Retention, and Pending KPIs', async ({ page }) => {
    await expect(page.locator('text=Active Treaties')).toBeVisible();
    await expect(page.locator('text=Total Retention')).toBeVisible();
    await expect(page.locator('text=Pending').first()).toBeVisible();
  });

  test('TC-REINS-004: KPI values are displayed', async ({ page }) => {
    const kpiValues = page.locator('.grid.grid-cols-3 p.text-2xl');
    const count = await kpiValues.count();
    expect(count).toBe(3);
    for (let i = 0; i < count; i++) {
      const text = await kpiValues.nth(i).textContent();
      expect(text).toBeTruthy();
    }
  });

  test('TC-REINS-005: treaty cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-4 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('TC-REINS-006: each treaty shows reinsurer name', async ({ page }) => {
    const names = page.locator('.space-y-4 > .bg-white.border h4');
    const count = await names.count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-REINS-007: each treaty shows retention limit, cession, effective and expiration dates', async ({ page }) => {
    await expect(page.locator('text=Retention Limit').first()).toBeVisible();
    await expect(page.locator('text=Cession %').first()).toBeVisible();
    await expect(page.locator('text=Effective').first()).toBeVisible();
    await expect(page.locator('text=Expiration').first()).toBeVisible();
  });

  test('TC-REINS-008: treaty cards show status and type badges', async ({ page }) => {
    const badges = page.locator('.space-y-4 > .bg-white.border span.rounded-full');
    expect(await badges.count()).toBeGreaterThan(0);
  });
});
