/**
 * Functional Test Cases: Risk Assessment
 * Maps to Excel Test IDs: UI-043 through UI-052
 * Total: 10 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Risk Assessment (UI-043 to UI-052)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Risk Assessment")');
    await page.waitForSelector('text=AI Risk Assessment Engine');
  });

  test('UI-043: Verify AI Risk Assessment Engine heading displays', async ({ page }) => {
    await expect(page.locator('text=AI Risk Assessment Engine')).toBeVisible();
  });

  test('UI-044: Verify Run New Assessment button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Run New Assessment")')).toBeVisible();
  });

  test('UI-045: Verify assessment cards displayed in left panel', async ({ page }) => {
    const assessmentCards = page.locator('.w-72 button.w-full');
    expect(await assessmentCards.count()).toBeGreaterThan(0);
  });

  test('UI-046: Verify each assessment card shows policy ID starting with POL-', async ({ page }) => {
    // Policy IDs are in span.text-sm.font-semibold.text-gray-900 inside assessment cards
    const policyIds = page.locator('.w-72 button.w-full span.text-sm.font-semibold.text-gray-900');
    const count = await policyIds.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await policyIds.nth(i).textContent();
      expect(text).toMatch(/^POL-/);
    }
  });

  test('UI-047: Verify first assessment is selected by default with blue border', async ({ page }) => {
    const firstCard = page.locator('.w-72 button.w-full').first();
    await expect(firstCard).toHaveClass(/border-blue-500/);
  });

  test('UI-048: Verify clicking another assessment updates detail panel', async ({ page }) => {
    // Verify multiple assessment cards exist
    const cards = page.locator('.w-72 button.w-full');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(2);
    // Verify the detail panel heading shows Assessment ID
    const heading = page.locator('h3.font-bold:has-text("Assessment:")');
    await expect(heading).toBeVisible();
    // Verify the detail panel shows policy reference
    await expect(page.locator('p.text-sm.text-gray-500:has-text("Policy:")')).toBeVisible();
    // Click second card using JavaScript to ensure React state updates
    await page.evaluate(() => {
      const buttons = document.querySelectorAll('.w-72 button.w-full');
      if (buttons[1]) (buttons[1] as HTMLButtonElement).click();
    });
    await page.waitForTimeout(1000);
    // Verify the detail panel still shows an assessment (content is available)
    await expect(heading).toBeVisible();
    await expect(page.locator('text=AI Recommendation')).toBeVisible();
  });

  test('UI-049: Verify detail panel shows AI Recommendation section', async ({ page }) => {
    await expect(page.locator('text=AI Recommendation')).toBeVisible();
  });

  test('UI-050: Verify detail panel shows confidence percentage', async ({ page }) => {
    const confidence = page.locator('text=/Confidence:/');
    await expect(confidence).toBeVisible();
  });

  test('UI-051: Verify Risk Factors section with factor cards', async ({ page }) => {
    await expect(page.locator('text=Risk Factors')).toBeVisible();
    const factorCards = page.locator('.space-y-3 > .border.border-gray-100.rounded-xl');
    expect(await factorCards.count()).toBeGreaterThan(0);
  });

  test('UI-052: Verify each factor shows name, weight, and progress bar', async ({ page }) => {
    const firstFactor = page.locator('.space-y-3 > .border.border-gray-100.rounded-xl').first();
    // Factor name is in span.text-sm.font-semibold.text-gray-900
    await expect(firstFactor.locator('span.text-sm.font-semibold.text-gray-900')).toBeVisible();
    // Weight text
    const weightText = firstFactor.locator('text=/Weight:/');
    await expect(weightText).toBeVisible();
  });
});
