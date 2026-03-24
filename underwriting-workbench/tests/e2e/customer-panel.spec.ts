/**
 * Functional Test Cases: Customer 360
 * Maps to Excel Test IDs: UI-101 through UI-108
 * Total: 8 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Customer 360 Panel (UI-101 to UI-108)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Customer 360")');
    await page.waitForSelector('h2:has-text("Customer 360")');
    await page.waitForTimeout(1500);
  });

  test('UI-101: Verify Customer 360 heading displays', async ({ page }) => {
    await expect(page.locator('h2:has-text("Customer 360")')).toBeVisible();
  });

  test('UI-102: Verify search input is visible with placeholder', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search customers"]');
    await expect(searchInput).toBeVisible();
  });

  test('UI-103: Verify customer cards are displayed', async ({ page }) => {
    const cards = page.locator('button.text-left');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-104: Verify search filters customer list by name Mitchell', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search customers"]');
    await searchInput.fill('Mitchell');
    await page.waitForTimeout(2000);
    const cards = page.locator('.grid button.text-left');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    const firstName = await cards.first().locator('h4').textContent();
    expect(firstName?.toLowerCase()).toContain('mitchell');
  });

  test('UI-105: Verify clearing search shows all customers', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search customers"]');
    await searchInput.fill('Mitchell');
    await page.waitForTimeout(1000);
    const filteredCount = await page.locator('button.text-left').count();
    await searchInput.clear();
    await page.waitForTimeout(1000);
    const allCount = await page.locator('button.text-left').count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('UI-106: Verify invalid search shows no results', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search customers"]');
    await searchInput.fill('ZZZZNONEXISTENT99999');
    await page.waitForTimeout(2000);
    const cards = page.locator('.grid button.text-left');
    expect(await cards.count()).toBe(0);
  });

  test('UI-107: Verify clicking customer card shows profile panel', async ({ page }) => {
    await page.locator('.grid button.text-left').first().click();
    await expect(page.locator('text=Customer Profile')).toBeVisible({timeout: 10000});
    // Profile panel shows Email, Phone, Address
    await expect(page.locator('text=Email').first()).toBeVisible();
    await expect(page.locator('text=Phone').first()).toBeVisible();
    await expect(page.locator('text=Address').first()).toBeVisible();
  });

  test('UI-108: Verify profile panel shows Portfolio Summary with stats', async ({ page }) => {
    await page.locator('.grid button.text-left').first().click();
    await expect(page.locator('text=Portfolio Summary')).toBeVisible({timeout: 10000});
    await expect(page.locator('text=Policies').first()).toBeVisible();
    await expect(page.locator('text=Premium').first()).toBeVisible();
    await expect(page.locator('text=Claims').first()).toBeVisible();
    await expect(page.locator('text=Credit Score').first()).toBeVisible();
  });
});
