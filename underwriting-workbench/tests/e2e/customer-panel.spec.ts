/**
 * AI-Generated E2E Regression Tests - Customer 360 Panel
 * Playwright tests for customer management UI functionality
 *
 * Test Coverage:
 * - Customer panel layout (3 scenarios)
 * - Customer search functionality (3 scenarios)
 * - Customer profile detail panel (4 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Customer 360 Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Customer 360")');
    await page.waitForTimeout(1000);
  });

  test('TC-CUST-001: displays Customer 360 heading', async ({ page }) => {
    await expect(page.locator('h2:has-text("Customer 360")')).toBeVisible();
  });

  test('TC-CUST-002: search input is visible with placeholder text', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await expect(searchInput).toBeVisible();
  });

  test('TC-CUST-003: customer cards are displayed', async ({ page }) => {
    const cards = page.locator('.grid button.text-left');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('TC-CUST-004: search filters customer list', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('Mitchell');
    await page.waitForTimeout(500);
    const cards = page.locator('.grid button.text-left');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    const firstName = await cards.first().locator('h4').textContent();
    expect(firstName?.toLowerCase()).toContain('mitchell');
  });

  test('TC-CUST-005: clearing search shows all customers', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('Mitchell');
    await page.waitForTimeout(500);
    const filteredCount = await page.locator('.grid button.text-left').count();
    await searchInput.clear();
    await page.waitForTimeout(500);
    const allCount = await page.locator('.grid button.text-left').count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('TC-CUST-006: invalid search shows no results or reduced list', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('ZZZZNONEXISTENT99999');
    await page.waitForTimeout(500);
    const cards = page.locator('.grid button.text-left');
    expect(await cards.count()).toBe(0);
  });

  test('TC-CUST-007: clicking customer card shows profile panel', async ({ page }) => {
    await page.locator('.grid button.text-left').first().click();
    await expect(page.locator('text=Customer Profile')).toBeVisible();
  });

  test('TC-CUST-008: profile panel shows name, company, email, phone, address', async ({ page }) => {
    await page.locator('.grid button.text-left').first().click();
    await expect(page.locator('text=Customer Profile')).toBeVisible();
    const profileLabels = ['Name', 'Company', 'Email', 'Phone', 'Address'];
    for (const label of profileLabels) {
      await expect(page.locator(`.w-80 >> text=${label}`).first()).toBeVisible();
    }
  });

  test('TC-CUST-009: profile panel shows Portfolio Summary with stats', async ({ page }) => {
    await page.locator('.grid button.text-left').first().click();
    await expect(page.locator('text=Portfolio Summary')).toBeVisible();
    await expect(page.locator('.w-80 >> text=Policies').first()).toBeVisible();
    await expect(page.locator('.w-80 >> text=Premium').first()).toBeVisible();
    await expect(page.locator('.w-80 >> text=Claims').first()).toBeVisible();
    await expect(page.locator('.w-80 >> text=Credit Score').first()).toBeVisible();
  });

  test('TC-CUST-010: customer card shows segment badge', async ({ page }) => {
    const segments = page.locator('.grid button.text-left span.rounded-full');
    expect(await segments.count()).toBeGreaterThan(0);
  });
});
