/**
 * AI-Generated E2E Regression Tests - Documents Panel
 * Playwright tests for document management UI functionality
 *
 * Test Coverage:
 * - Document panel layout and controls (4 scenarios)
 * - Document category filtering (3 scenarios)
 * - Document cards with AI classification (3 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

const documentCategories = ['all', 'application', 'endorsement', 'loss run', 'financial', 'inspection', 'correspondence', 'legal'];

test.describe('Documents Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Documents")');
    await page.waitForSelector('text=Document Management');
  });

  test('TC-DOC-001: displays Document Management heading', async ({ page }) => {
    await expect(page.locator('text=Document Management')).toBeVisible();
  });

  test('TC-DOC-002: Upload Document button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Upload Document")')).toBeVisible();
  });

  test('TC-DOC-003: all category filter buttons are visible', async ({ page }) => {
    for (const cat of documentCategories) {
      const label = cat === 'all' ? 'All' : cat;
      await expect(page.locator(`button:has-text("${label}")`).first()).toBeVisible();
    }
  });

  test('TC-DOC-004: document cards are displayed', async ({ page }) => {
    const cards = page.locator('.grid .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('TC-DOC-005: clicking category filter updates documents', async ({ page }) => {
    await page.locator('button:has-text("application")').first().click();
    await page.waitForTimeout(500);
    const allCards = page.locator('.grid .bg-white.border');
    const filteredCount = await allCards.count();
    await page.locator('button:has-text("All")').first().click();
    await page.waitForTimeout(500);
    const allCount = await allCards.count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('TC-DOC-006: active category filter is highlighted blue', async ({ page }) => {
    const allBtn = page.locator('button:has-text("All")').first();
    await expect(allBtn).toHaveClass(/bg-blue-600/);
  });

  test('TC-DOC-007: each document card shows file name', async ({ page }) => {
    const names = page.locator('.grid .bg-white.border h4');
    const count = await names.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await names.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('TC-DOC-008: documents show AI classification badge', async ({ page }) => {
    const aiBadges = page.locator('text=AI Classification');
    expect(await aiBadges.count()).toBeGreaterThan(0);
  });

  test('TC-DOC-009: documents show confidence percentage', async ({ page }) => {
    const confidenceText = page.locator('text=/\\d+% confidence/');
    expect(await confidenceText.count()).toBeGreaterThan(0);
  });

  test('TC-DOC-010: documents show upload info', async ({ page }) => {
    const uploadInfo = page.locator('text=/Uploaded by/');
    expect(await uploadInfo.count()).toBeGreaterThan(0);
  });
});
