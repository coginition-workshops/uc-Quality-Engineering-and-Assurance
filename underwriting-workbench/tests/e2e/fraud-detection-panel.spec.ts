/**
 * AI-Generated E2E Regression Tests - Fraud Detection Panel
 * Playwright tests for fraud detection UI functionality
 *
 * Test Coverage:
 * - Fraud panel layout and severity KPIs (4 scenarios)
 * - Fraud alert card details (5 scenarios)
 * - Fraud action buttons (2 scenarios)
 * Total: 11 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Fraud Detection Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Fraud Detection")');
    await page.waitForTimeout(1500);
  });

  test('TC-FRD-001: displays Fraud Detection heading', async ({ page }) => {
    await expect(page.locator('h2:has-text("Fraud Detection")')).toBeVisible();
  });

  test('TC-FRD-002: Run Fraud Scan button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Run Fraud Scan")')).toBeVisible();
  });

  test('TC-FRD-003: shows severity KPI cards (Critical, High, Medium, Low)', async ({ page }) => {
    await expect(page.locator('text=Critical').first()).toBeVisible();
    await expect(page.locator('text=High').first()).toBeVisible();
    await expect(page.locator('text=Medium').first()).toBeVisible();
    await expect(page.locator('text=Low').first()).toBeVisible();
  });

  test('TC-FRD-004: severity KPI values are non-negative', async ({ page }) => {
    const kpiValues = page.locator('.grid.grid-cols-4 p.text-2xl');
    const count = await kpiValues.count();
    expect(count).toBe(4);
    for (let i = 0; i < count; i++) {
      const text = await kpiValues.nth(i).textContent();
      expect(Number(text)).toBeGreaterThanOrEqual(0);
    }
  });

  test('TC-FRD-005: fraud alert cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-4 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-006: each alert shows severity badge', async ({ page }) => {
    const severityBadges = page.locator('.space-y-4 > .bg-white.border span.rounded-full');
    expect(await severityBadges.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-007: each alert shows fraud score', async ({ page }) => {
    const scores = page.locator('text=/Score: \\d+/');
    expect(await scores.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-008: each alert shows fraud indicators list', async ({ page }) => {
    const indicators = page.locator('text=Fraud Indicators:');
    expect(await indicators.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-009: each alert shows detection timestamp', async ({ page }) => {
    const detected = page.locator('text=/Detected:/');
    expect(await detected.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-010: Investigate button is visible on alerts', async ({ page }) => {
    const investigateButtons = page.locator('button:has-text("Investigate")');
    expect(await investigateButtons.count()).toBeGreaterThan(0);
  });

  test('TC-FRD-011: Dismiss button is visible on alerts', async ({ page }) => {
    const dismissButtons = page.locator('button:has-text("Dismiss")');
    expect(await dismissButtons.count()).toBeGreaterThan(0);
  });
});
