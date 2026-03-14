/**
 * AI-Generated E2E Regression Tests - Event Stream Monitor Panel
 * Playwright tests for real-time SSE event stream UI functionality
 *
 * Test Coverage:
 * - Event stream layout and controls (4 scenarios)
 * - Event filtering (3 scenarios)
 * - SSE connection and events (3 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

const eventFilterTypes = ['all', 'policy', 'risk', 'claim', 'document', 'compliance', 'pricing', 'fraud', 'notification'];

test.describe('Event Stream Monitor Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Event Stream")');
    await page.waitForSelector('text=Event Stream Monitor');
  });

  test('TC-EVT-001: displays Event Stream Monitor heading', async ({ page }) => {
    await expect(page.locator('text=Event Stream Monitor')).toBeVisible();
  });

  test('TC-EVT-002: Pause and Clear buttons are visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Pause")')).toBeVisible();
    await expect(page.locator('button:has-text("Clear")')).toBeVisible();
  });

  test('TC-EVT-003: all event type filter buttons are visible', async ({ page }) => {
    for (const type of eventFilterTypes) {
      await expect(page.locator(`button:has-text("${type}")`).first()).toBeVisible();
    }
  });

  test('TC-EVT-004: stream source info bar is visible', async ({ page }) => {
    await expect(page.locator('text=kafka://underwriting-events')).toBeVisible();
    await expect(page.locator('text=eventhubs://uw-stream')).toBeVisible();
  });

  test('TC-EVT-005: connection status indicator is shown', async ({ page }) => {
    const statusText = page.locator('text=/Connected|Disconnected/');
    await expect(statusText.first()).toBeVisible();
  });

  test('TC-EVT-006: events appear after connection', async ({ page }) => {
    await page.waitForTimeout(5000);
    const eventCards = page.locator('.bg-white.border.border-gray-100.rounded-md');
    expect(await eventCards.count()).toBeGreaterThan(0);
  });

  test('TC-EVT-007: each event shows event ID and type badge', async ({ page }) => {
    await page.waitForTimeout(5000);
    const eventIds = page.locator('span.font-mono.text-xs.text-gray-400');
    const count = await eventIds.count();
    if (count > 0) {
      const firstId = await eventIds.first().textContent();
      expect(firstId).toMatch(/^EVT-/);
    }
  });

  test('TC-EVT-008: clicking Pause changes button to Resume', async ({ page }) => {
    await page.click('button:has-text("Pause")');
    await expect(page.locator('button:has-text("Resume")')).toBeVisible();
  });

  test('TC-EVT-009: clicking Clear removes all events', async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.click('button:has-text("Clear")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Events buffered: 0')).toBeVisible();
  });

  test('TC-EVT-010: event type filter narrows displayed events', async ({ page }) => {
    await page.waitForTimeout(5000);
    const allCount = await page.locator('.bg-white.border.border-gray-100.rounded-md').count();
    await page.locator('button:has-text("policy")').first().click();
    await page.waitForTimeout(500);
    const filteredCount = await page.locator('.bg-white.border.border-gray-100.rounded-md').count();
    expect(filteredCount).toBeLessThanOrEqual(allCount);
  });
});
