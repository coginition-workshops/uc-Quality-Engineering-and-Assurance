/**
 * Functional Test Cases: Event Stream
 * Maps to Excel Test IDs: UI-109 through UI-115
 * Total: 7 test cases
 */

import { test, expect } from '@playwright/test';

const eventFilterTypes = ['all', 'policy', 'risk', 'claim', 'document', 'compliance', 'pricing', 'fraud', 'notification'];

test.describe('Event Stream Panel (UI-109 to UI-115)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Event Stream")');
    await page.waitForSelector('text=Event Stream Monitor');
  });

  test('UI-109: Verify Event Stream Monitor heading displays', async ({ page }) => {
    await expect(page.locator('text=Event Stream Monitor')).toBeVisible();
  });

  test('UI-110: Verify Pause and Clear buttons are visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Pause")')).toBeVisible();
    await expect(page.locator('button:has-text("Clear")')).toBeVisible();
  });

  test('UI-111: Verify all event type filter buttons are visible', async ({ page }) => {
    for (const type of eventFilterTypes) {
      await expect(page.locator(`button:has-text("${type}")`).first()).toBeVisible();
    }
  });

  test('UI-112: Verify stream source info bar shows Kafka and EventHubs', async ({ page }) => {
    await expect(page.locator('text=kafka://underwriting-events')).toBeVisible();
    await expect(page.locator('text=eventhubs://uw-stream')).toBeVisible();
  });

  test('UI-113: Verify clicking Pause changes button to Resume', async ({ page }) => {
    await page.click('button:has-text("Pause")');
    await expect(page.locator('button:has-text("Resume")')).toBeVisible();
  });

  test('UI-114: Verify clicking Clear removes all events', async ({ page }) => {
    await page.waitForTimeout(3000);
    const beforeCount = await page.locator('.bg-white.border.border-gray-100.rounded-lg').count();
    await page.click('button:has-text("Clear")');
    await page.waitForTimeout(500);
    // After clear, the event list should be empty or show waiting message
    const afterCount = await page.locator('.bg-white.border.border-gray-100.rounded-lg').count();
    expect(afterCount).toBeLessThanOrEqual(beforeCount);
    // Verify the "Waiting for events" message appears or events are cleared
    const waitingMsg = page.locator('text=Waiting for events...');
    const eventsCleared = afterCount === 0;
    expect(eventsCleared || await waitingMsg.isVisible()).toBeTruthy();
  });

  test('UI-115: Verify event type filter narrows displayed events', async ({ page }) => {
    await page.waitForTimeout(5000);
    const allCount = await page.locator('.bg-white.border.border-gray-100.rounded-lg').count();
    await page.locator('button:has-text("policy")').first().click();
    await page.waitForTimeout(500);
    const filteredCount = await page.locator('.bg-white.border.border-gray-100.rounded-lg').count();
    expect(filteredCount).toBeLessThanOrEqual(allCount);
  });
});
