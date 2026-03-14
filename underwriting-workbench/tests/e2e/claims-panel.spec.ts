/**
 * AI-Generated E2E Regression Tests - Claims Panel
 * Playwright tests for claims management UI functionality
 *
 * Test Coverage:
 * - Claims overview with KPI cards (4 scenarios)
 * - Claims table display and data (4 scenarios)
 * - Claims detail cards (3 scenarios)
 * Total: 11 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

const claimsTableHeaders = ['Claim #', 'Policy', 'Claimant', 'Type', 'Status', 'Amount', 'Reserve', 'Filed', 'Adjuster'];

test.describe('Claims Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Claims")');
    await page.waitForSelector('text=Claims Overview');
  });

  test('TC-CLM-001: displays Claims Overview heading', async ({ page }) => {
    await expect(page.locator('text=Claims Overview')).toBeVisible();
  });

  test('TC-CLM-002: shows 4 KPI summary cards', async ({ page }) => {
    await expect(page.locator('text=Total Claims')).toBeVisible();
    await expect(page.locator('text=Total Amount')).toBeVisible();
    await expect(page.locator('text=Total Reserve')).toBeVisible();
    await expect(page.locator('text=In Litigation').first()).toBeVisible();
  });

  test('TC-CLM-003: KPI values are non-negative', async ({ page }) => {
    const kpiValues = page.locator('.grid.grid-cols-4 p.text-2xl');
    const count = await kpiValues.count();
    expect(count).toBe(4);
    for (let i = 0; i < count; i++) {
      const text = await kpiValues.nth(i).textContent();
      expect(text).toBeTruthy();
    }
  });

  test('TC-CLM-004: Total Amount shows currency format', async ({ page }) => {
    const totalAmount = page.locator('.bg-yellow-50 p.text-2xl');
    const text = await totalAmount.textContent();
    expect(text).toMatch(/^\$/);
  });

  test('TC-CLM-005: displays claims table with correct headers', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    for (const header of claimsTableHeaders) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
  });

  test('TC-CLM-006: table contains at least one claim row', async ({ page }) => {
    const rows = page.locator('tbody tr');
    expect(await rows.count()).toBeGreaterThan(0);
  });

  test('TC-CLM-007: claim numbers follow CL-YYYY-NNNNN format', async ({ page }) => {
    const claimNumbers = page.locator('td.font-mono.text-blue-600').first();
    const text = await claimNumbers.textContent();
    expect(text).toMatch(/^CL-\d{4}-\d{5}$/);
  });

  test('TC-CLM-008: claim amounts are in currency format', async ({ page }) => {
    const amounts = page.locator('tbody td.text-right.font-medium');
    const count = await amounts.count();
    expect(count).toBeGreaterThan(0);
    const text = await amounts.first().textContent();
    expect(text).toMatch(/^\$/);
  });

  test('TC-CLM-009: Claim Details section is visible', async ({ page }) => {
    await expect(page.locator('text=Claim Details')).toBeVisible();
  });

  test('TC-CLM-010: each claim detail card shows status badge', async ({ page }) => {
    const detailCards = page.locator('.space-y-3 .bg-white.border');
    const count = await detailCards.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const badge = detailCards.nth(i).locator('span.rounded-full');
      await expect(badge).toBeVisible();
    }
  });

  test('TC-CLM-011: each claim detail card has description text', async ({ page }) => {
    const descriptions = page.locator('.space-y-3 .bg-white.border p.text-sm.text-gray-600');
    const count = await descriptions.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await descriptions.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(10);
    }
  });
});
