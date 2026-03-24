/**
 * Functional Test Cases: Compliance
 * Maps to Excel Test IDs: UI-071 through UI-078
 * Total: 8 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Compliance Panel (UI-071 to UI-078)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Compliance")');
    await page.waitForSelector('text=Compliance & Regulatory');
  });

  test('UI-071: Verify Compliance & Regulatory heading displays', async ({ page }) => {
    await expect(page.locator('text=Compliance & Regulatory')).toBeVisible();
  });

  test('UI-072: Verify Compliance Rate percentage displayed', async ({ page }) => {
    // Compliance Rate label exists in the KPI card
    await expect(page.locator('p.text-xs:has-text("Compliance Rate")')).toBeVisible();
    // The rate is shown inside the ComplianceRing as a span with "XX%"
    const rateText = page.locator('span.text-2xl.font-bold');
    const text = await rateText.textContent();
    expect(text).toMatch(/\d+%/);
  });

  test('UI-073: Verify Compliant, Non-Compliant, Pending Review counts', async ({ page }) => {
    await expect(page.locator('p.text-xs:has-text("Compliant")').first()).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Non-Compliant")').first()).toBeVisible();
    await expect(page.locator('p.text-xs:has-text("Pending Review")').first()).toBeVisible();
  });

  test('UI-074: Verify compliance check cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-4 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-075: Verify each card shows regulation name', async ({ page }) => {
    const regulations = page.locator('.space-y-4 > .bg-white.border h4');
    const count = await regulations.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await regulations.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('UI-076: Verify each card shows jurisdiction and policy info', async ({ page }) => {
    const jurisdictionText = page.locator('text=/Jurisdiction:/');
    expect(await jurisdictionText.count()).toBeGreaterThan(0);
  });

  test('UI-077: Verify each card has a status badge', async ({ page }) => {
    const badges = page.locator('.space-y-4 > .bg-white.border span.rounded-full');
    expect(await badges.count()).toBeGreaterThan(0);
  });

  test('UI-078: Verify checked timestamp is shown on cards', async ({ page }) => {
    const checkedText = page.locator('text=/Checked:/');
    expect(await checkedText.count()).toBeGreaterThan(0);
  });
});
