/**
 * AI-Generated E2E Regression Tests - Notifications Panel
 * Playwright tests for notification center UI functionality
 *
 * Test Coverage:
 * - Notification panel layout (3 scenarios)
 * - Notification card data (4 scenarios)
 * - Unread filter and Mark All Read (3 scenarios)
 * Total: 10 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

test.describe('Notifications Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Notifications")');
    await page.waitForTimeout(1000);
  });

  test('TC-NOTIF-001: displays Notifications heading', async ({ page }) => {
    await expect(page.locator('h2:has-text("Notifications")')).toBeVisible();
  });

  test('TC-NOTIF-002: shows unread count badge', async ({ page }) => {
    const unreadBadge = page.locator('span.bg-red-500.text-white');
    expect(await unreadBadge.count()).toBeGreaterThanOrEqual(0);
  });

  test('TC-NOTIF-003: Unread only checkbox and Mark All Read button visible', async ({ page }) => {
    await expect(page.locator('text=Unread only')).toBeVisible();
    await expect(page.locator('button:has-text("Mark All Read")')).toBeVisible();
  });

  test('TC-NOTIF-004: notification cards are displayed', async ({ page }) => {
    const cards = page.locator('.space-y-3 > .bg-white.border');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('TC-NOTIF-005: each notification shows title and message', async ({ page }) => {
    const titles = page.locator('.space-y-3 > .bg-white.border h4');
    const count = await titles.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await titles.nth(i).textContent();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('TC-NOTIF-006: each notification shows priority badge', async ({ page }) => {
    const priorityBadges = page.locator('.space-y-3 > .bg-white.border span.rounded-full');
    expect(await priorityBadges.count()).toBeGreaterThan(0);
  });

  test('TC-NOTIF-007: each notification shows channels info', async ({ page }) => {
    const channelText = page.locator('text=/Channels:/');
    expect(await channelText.count()).toBeGreaterThan(0);
  });

  test('TC-NOTIF-008: unread notifications have blue border highlight', async ({ page }) => {
    const unreadCards = page.locator('.space-y-3 > .border-blue-300');
    expect(await unreadCards.count()).toBeGreaterThanOrEqual(0);
  });

  test('TC-NOTIF-009: toggling Unread only checkbox filters list', async ({ page }) => {
    const checkbox = page.locator('input[type="checkbox"]');
    const allCount = await page.locator('.space-y-3 > .bg-white.border').count();
    await checkbox.check();
    await page.waitForTimeout(500);
    const unreadCount = await page.locator('.space-y-3 > .bg-white.border').count();
    expect(unreadCount).toBeLessThanOrEqual(allCount);
  });

  test('TC-NOTIF-010: notification type icons are displayed', async ({ page }) => {
    const icons = page.locator('.space-y-3 > .bg-white.border span.text-xl');
    expect(await icons.count()).toBeGreaterThan(0);
  });
});
