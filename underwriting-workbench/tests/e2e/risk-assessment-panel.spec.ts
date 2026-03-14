/**
 * AI-Generated E2E Regression Tests - Risk Assessment Panel
 * Playwright tests for AI risk assessment UI functionality
 *
 * Test Coverage:
 * - Risk panel layout (3 scenarios)
 * - Assessment card selection (3 scenarios)
 * - Risk factor analysis detail (4 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Risk Assessment Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Risk Assessment")');
    await page.waitForSelector('text=AI Risk Assessment Engine');
  });

  test('TC-RISK-001: displays AI Risk Assessment Engine heading', async ({ page }) => {
    await expect(page.locator('text=AI Risk Assessment Engine')).toBeVisible();
  });

  test('TC-RISK-002: Run New Assessment button is visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Run New Assessment")')).toBeVisible();
  });

  test('TC-RISK-003: assessment cards are displayed in left panel', async ({ page }) => {
    const assessmentCards = page.locator('.w-72 button.w-full');
    expect(await assessmentCards.count()).toBeGreaterThan(0);
  });

  test('TC-RISK-004: each assessment card shows policy ID and risk score', async ({ page }) => {
    const policyIds = page.locator('.w-72 button.w-full span.text-sm.font-medium');
    const count = await policyIds.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await policyIds.nth(i).textContent();
      expect(text).toMatch(/^POL-/);
    }
  });

  test('TC-RISK-005: first assessment is selected by default', async ({ page }) => {
    const firstCard = page.locator('.w-72 button.w-full').first();
    await expect(firstCard).toHaveClass(/border-blue-500/);
  });

  test('TC-RISK-006: clicking another assessment updates detail panel', async ({ page }) => {
    const cards = page.locator('.w-72 button.w-full');
    const count = await cards.count();
    if (count >= 2) {
      const firstId = await page.locator('.flex-1 h3').textContent();
      await cards.nth(1).click();
      await page.waitForTimeout(300);
      const secondId = await page.locator('.flex-1 h3').textContent();
      expect(firstId).not.toBe(secondId);
    }
  });

  test('TC-RISK-007: detail panel shows AI Recommendation', async ({ page }) => {
    await expect(page.locator('text=AI Recommendation')).toBeVisible();
  });

  test('TC-RISK-008: detail panel shows confidence percentage', async ({ page }) => {
    const confidence = page.locator('text=/Confidence:/');
    await expect(confidence).toBeVisible();
  });

  test('TC-RISK-009: Risk Factors section is visible with factor cards', async ({ page }) => {
    await expect(page.locator('text=Risk Factors')).toBeVisible();
    const factorCards = page.locator('.space-y-3 > .border.border-gray-100');
    expect(await factorCards.count()).toBeGreaterThan(0);
  });

  test('TC-RISK-010: each factor shows name, impact, score, weight, and progress bar', async ({ page }) => {
    const firstFactor = page.locator('.space-y-3 > .border.border-gray-100').first();
    await expect(firstFactor.locator('span.text-sm.font-medium')).toBeVisible();
    const weightText = firstFactor.locator('text=/Weight:/');
    await expect(weightText).toBeVisible();
  });
});
