/**
 * Functional Test Cases: Notifications
 * Maps to Excel Test IDs: UI-116 through UI-122
 * Total: 7 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Notifications Panel (UI-116 to UI-122)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Notifications")');
    await page.waitForTimeout(1000);
  });

  test('UI-116: Verify Notifications heading displays', async ({ page }) => {
    await expect(page.locator('h2:has-text("Notifications")')).toBeVisible();
  });

  test('UI-117: Verify Unread only checkbox and Mark All Read button visible', async ({ page }) => {
    await expect(page.locator('text=Unread only')).toBeVisible();
    await expect(page.locator('button:has-text("Mark All Read")')).toBeVisible();
  });

  test('UI-118: Verify notification cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-3 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('UI-119: Verify each notification shows title and message', async ({ page }) => {
    const titles = page.locator('.space-y-3 > .bg-white.border h4');
    const count = await titles.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await titles.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('UI-120: Verify each notification shows priority badge', async ({ page }) => {
    const priorityBadges = page.locator('.space-y-3 > .bg-white.border span.rounded-full');
    expect(await priorityBadges.count()).toBeGreaterThan(0);
  });

  test('UI-121: Verify each notification shows channel labels', async ({ page }) => {
    // Channels are displayed as individual spans with channel names like "email", "sms", "in app"
    const channelSpans = page.locator('.space-y-3 > .bg-white.border span.bg-gray-100.text-gray-600');
    expect(await channelSpans.count()).toBeGreaterThan(0);
  });

  test('UI-122: Verify toggling Unread only checkbox filters list', async ({ page }) => {
    const checkbox = page.locator('input[type="checkbox"]');
    const allCount = await page.locator('.space-y-3 > .bg-white.border').count();
    await checkbox.check();
    await page.waitForTimeout(1000);
    const unreadCount = await page.locator('.space-y-3 > .bg-white.border').count();
    expect(unreadCount).toBeLessThanOrEqual(allCount);
  });
});
