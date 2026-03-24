/**
 * Functional Test Cases: Documents
 * Maps to Excel Test IDs: UI-061 through UI-070
 * Total: 10 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Documents Panel (UI-061 to UI-070)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Documents")');
    await page.waitForSelector('text=Document Management');
  });

  test('UI-061: Verify Document Management heading displays', async ({ page }) => {
    await expect(page.locator('text=Document Management')).toBeVisible();
  });

  test('UI-062: Verify Upload Document button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Upload Document")')).toBeVisible();
  });

  test('UI-063: Verify category filter buttons are visible', async ({ page }) => {
    // Categories: All, application, endorsement, loss run, financial, inspection, correspondence, legal
    await expect(page.locator('button:has-text("All")').first()).toBeVisible();
    await expect(page.locator('button:has-text("application")').first()).toBeVisible();
    await expect(page.locator('button:has-text("legal")').first()).toBeVisible();
  });

  test('UI-064: Verify document cards are displayed', async ({ page }) => {
    const cards = page.locator('.grid .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-065: Verify clicking category filter updates displayed documents', async ({ page }) => {
    await page.locator('button:has-text("application")').first().click();
    await page.waitForTimeout(1000);
    const filteredCount = await page.locator('.grid .bg-white.border').count();
    await page.locator('button:has-text("All")').first().click();
    await page.waitForTimeout(1000);
    const allCount = await page.locator('.grid .bg-white.border').count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('UI-066: Verify active category filter is highlighted blue', async ({ page }) => {
    const allBtn = page.locator('button:has-text("All")').first();
    await expect(allBtn).toHaveClass(/bg-blue-600/);
  });

  test('UI-067: Verify each document card shows file name', async ({ page }) => {
    const names = page.locator('.grid .bg-white.border h4');
    const count = await names.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await names.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('UI-068: Verify documents show AI classification label', async ({ page }) => {
    // AI classification shows as "AI: <category>" in span.text-xs.font-semibold.text-indigo-700
    const aiLabels = page.locator('span.text-xs.font-semibold.text-indigo-700');
    expect(await aiLabels.count()).toBeGreaterThan(0);
    const text = await aiLabels.first().textContent();
    expect(text).toMatch(/^AI:/);
  });

  test('UI-069: Verify documents show confidence percentage', async ({ page }) => {
    // Confidence shown as "XX%" in span.text-xs.font-medium.text-indigo-600
    const confidenceText = page.locator('span.text-xs.font-medium.text-indigo-600');
    expect(await confidenceText.count()).toBeGreaterThan(0);
    const text = await confidenceText.first().textContent();
    expect(text).toMatch(/\d+%/);
  });

  test('UI-070: Verify documents show upload info with uploader name', async ({ page }) => {
    const uploadInfo = page.locator('text=/Uploaded by/');
    expect(await uploadInfo.count()).toBeGreaterThan(0);
  });
});
