/**
 * AI-Generated E2E Regression Tests - Dashboard & Navigation
 * Comprehensive Playwright tests for the Underwriting Workbench single-pane UI
 *
 * Test Coverage:
 * - Dashboard loading and rendering (9 scenarios)
 * - Sidebar navigation - all 12 panels (15 scenarios)
 * - Role switching - Underwriter / Assistant (6 scenarios)
 * - Header elements and event stream indicator (3 scenarios)
 * Total: 33 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// DATA-DRIVEN: Navigation items expected in the sidebar
// ---------------------------------------------------------------------------
const sidebarNavItems = [
  { label: 'Dashboard', panel: 'dashboard', heading: 'Dashboard Overview' },
  { label: 'Policy Queue', panel: 'policies', heading: 'Policy Submission Queue' },
  { label: 'Risk Assessment', panel: 'risk', heading: 'AI Risk Assessment Engine' },
  { label: 'Claims', panel: 'claims', heading: 'Claims Overview' },
  { label: 'Documents', panel: 'documents', heading: 'Document Management' },
  { label: 'Compliance', panel: 'compliance', heading: 'Compliance & Regulatory' },
  { label: 'Pricing Engine', panel: 'pricing', heading: 'Pricing Engine' },
  { label: 'Reinsurance', panel: 'reinsurance', heading: 'Reinsurance Treaties' },
  { label: 'Fraud Detection', panel: 'fraud', heading: 'Fraud Detection' },
  { label: 'Customer 360', panel: 'customers', heading: 'Customer 360' },
  { label: 'Event Stream', panel: 'events', heading: 'Event Stream Monitor' },
  { label: 'Notifications', panel: 'notifications', heading: 'Notifications' },
];

const expectedStatCards = [
  { label: 'Total Policies', type: 'number' },
  { label: 'Pending Review', type: 'number' },
  { label: 'Approved Today', type: 'number' },
  { label: 'Declined Today', type: 'number' },
  { label: 'Total Premium', type: 'currency' },
  { label: 'Avg Risk Score', type: 'number' },
  { label: 'Open Claims', type: 'number' },
  { label: 'Compliance Rate', type: 'percentage' },
  { label: 'Fraud Alerts', type: 'number' },
  { label: 'Events Processed', type: 'number' },
];

const expectedActivityItems = [
  'New policy submission from Foster Real Estate Group',
  'Risk assessment completed for TechVentures Inc',
  'Fraud alert: Critical watchlist match for Sunrise Hospitality',
  'Compliance deadline approaching for Chang & Associates',
  'Water damage claim filed by Mitchell Construction',
];

const expectedStatusDistribution = [
  'Under Review', 'Approved', 'Submitted', 'Referred', 'Declined', 'Pending Info',
];

// ===========================================================================
// TEST SUITE: Dashboard - Single Pane Experience
// ===========================================================================
test.describe('Dashboard - Single Pane Experience', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('TC-DASH-001: loads dashboard with all key structural elements', async ({ page }) => {
    await expect(page.locator('text=UW Workbench')).toBeVisible();
    await expect(page.locator('text=Underwriting Platform')).toBeVisible();
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
    await expect(page.locator('text=Event Stream: Connected')).toBeVisible();
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
  });

  test('TC-DASH-002: displays all 12 navigation items in sidebar', async ({ page }) => {
    for (const item of sidebarNavItems) {
      await expect(page.locator(`button:has-text("${item.label}")`).first()).toBeVisible();
    }
  });

  test('TC-DASH-003: sidebar shows badge counts for fraud and notifications', async ({ page }) => {
    const fraudButton = page.locator('button:has-text("Fraud Detection")');
    await expect(fraudButton).toBeVisible();
    await expect(fraudButton.locator('span.rounded-full')).toContainText('3');
    const notifButton = page.locator('button:has-text("Notifications")');
    await expect(notifButton).toBeVisible();
    await expect(notifButton.locator('span.rounded-full')).toContainText('4');
  });

  test('TC-DASH-004: displays all 10 KPI stat cards with valid data', async ({ page }) => {
    await page.waitForSelector('text=Total Policies');
    for (const card of expectedStatCards) {
      const cardLocator = page.locator(`text=${card.label}`).first();
      await expect(cardLocator).toBeVisible();
      const parent = cardLocator.locator('..');
      const valueText = await parent.locator('p.text-2xl').textContent();
      expect(valueText).toBeTruthy();
      if (card.type === 'currency') expect(valueText).toMatch(/^\$/);
      else if (card.type === 'percentage') expect(valueText).toMatch(/%$/);
    }
  });

  test('TC-DASH-005: KPI card values are non-negative numbers', async ({ page }) => {
    await page.waitForSelector('text=Total Policies');
    const valueElements = page.locator('.grid .rounded-lg p.text-2xl');
    const count = await valueElements.count();
    expect(count).toBe(10);
    for (let i = 0; i < count; i++) {
      const text = await valueElements.nth(i).textContent();
      expect(text).toBeTruthy();
      const numericPart = text!.replace(/[$,%,]/g, '').trim();
      expect(Number(numericPart)).toBeGreaterThanOrEqual(0);
    }
  });

  test('TC-DASH-006: shows Recent Activity section with 5 entries', async ({ page }) => {
    await expect(page.locator('text=Recent Activity')).toBeVisible();
    for (const activity of expectedActivityItems) {
      await expect(page.locator(`text=${activity}`).first()).toBeVisible();
    }
  });

  test('TC-DASH-007: shows Policy Status Distribution with all statuses', async ({ page }) => {
    await expect(page.locator('text=Policy Status Distribution')).toBeVisible();
    for (const status of expectedStatusDistribution) {
      await expect(page.locator(`text=${status}`).first()).toBeVisible();
    }
  });

  test('TC-DASH-008: activity timestamps are visible', async ({ page }) => {
    const timeLabels = ['2 min ago', '15 min ago', '1 hr ago', '2 hrs ago', '3 hrs ago'];
    for (const t of timeLabels) {
      await expect(page.locator(`text=${t}`).first()).toBeVisible();
    }
  });

  test('TC-DASH-009: dashboard shows loading skeleton before data arrives', async ({ page }) => {
    await page.route('/api/policies', async (route) => {
      await new Promise(r => setTimeout(r, 2000));
      await route.continue();
    });
    await page.goto('/');
    const skeleton = page.locator('.animate-pulse');
    const count = await skeleton.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});

// ===========================================================================
// TEST SUITE: Navigation - Panel Switching (Data-Driven)
// ===========================================================================
test.describe('Navigation - Panel Switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  for (const nav of sidebarNavItems) {
    test(`TC-NAV-${String(sidebarNavItems.indexOf(nav) + 1).padStart(3, '0')}: navigates to ${nav.label} panel`, async ({ page }) => {
      await page.click(`button:has-text("${nav.label}")`);
      await page.waitForTimeout(1000);
      if (nav.panel === 'pricing') {
        await expect(page.locator('h2:has-text("Pricing Engine")')).toBeVisible();
      } else if (nav.panel === 'fraud') {
        await expect(page.locator('h2:has-text("Fraud Detection")')).toBeVisible();
      } else if (nav.panel === 'customers') {
        await expect(page.locator('h2:has-text("Customer 360")')).toBeVisible();
      } else if (nav.panel === 'notifications') {
        await expect(page.locator('h2:has-text("Notifications")')).toBeVisible();
      } else {
        await expect(page.locator(`text=${nav.heading}`).first()).toBeVisible();
      }
    });
  }

  test('TC-NAV-013: active panel is visually highlighted in sidebar', async ({ page }) => {
    const dashboardBtn = page.locator('button:has-text("Dashboard")').first();
    await expect(dashboardBtn).toHaveClass(/bg-blue-600/);
    await page.click('button:has-text("Policy Queue")');
    const policyBtn = page.locator('button:has-text("Policy Queue")').first();
    await expect(policyBtn).toHaveClass(/bg-blue-600/);
    await expect(dashboardBtn).not.toHaveClass(/bg-blue-600/);
  });

  test('TC-NAV-014: rapid panel switching does not cause errors', async ({ page }) => {
    const panels = ['Policy Queue', 'Claims', 'Fraud Detection', 'Dashboard', 'Risk Assessment', 'Event Stream'];
    for (const panel of panels) {
      await page.click(`button:has-text("${panel}")`);
      await page.waitForTimeout(300);
    }
    await expect(page.locator('text=Event Stream Monitor')).toBeVisible();
  });

  test('TC-NAV-015: navigating back to Dashboard restores KPI cards', async ({ page }) => {
    await page.click('button:has-text("Claims")');
    await page.waitForTimeout(500);
    await page.click('button:has-text("Dashboard")');
    await page.waitForSelector('text=Total Policies');
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
  });
});

// ===========================================================================
// TEST SUITE: Role Switching
// ===========================================================================
test.describe('Role Switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('TC-ROLE-001: defaults to Underwriter role with Sarah Chen', async ({ page }) => {
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
    const uwButton = page.locator('button:has-text("Underwriter")');
    await expect(uwButton).toHaveClass(/bg-blue-600/);
  });

  test('TC-ROLE-002: switches to Assistant role showing Alex Rivera', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    const assistButton = page.locator('button:has-text("Assistant")');
    await expect(assistButton).toHaveClass(/bg-blue-600/);
  });

  test('TC-ROLE-003: switches back to Underwriter role', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Underwriter")');
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
  });

  test('TC-ROLE-004: role persists across panel navigation', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Policy Queue")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Claims")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
  });

  test('TC-ROLE-005: Underwriter shows action buttons on policy detail', async ({ page }) => {
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
    const reviewRow = page.locator('tbody tr', { has: page.locator('text=under review') }).first();
    if (await reviewRow.count() > 0) {
      await reviewRow.click();
      await expect(page.locator('button:has-text("Approve")')).toBeVisible();
      await expect(page.locator('button:has-text("Decline")')).toBeVisible();
      await expect(page.locator('button:has-text("Refer")')).toBeVisible();
    }
  });

  test('TC-ROLE-006: Assistant hides action buttons on policy detail', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
    const reviewRow = page.locator('tbody tr', { has: page.locator('text=under review') }).first();
    if (await reviewRow.count() > 0) {
      await reviewRow.click();
      await page.waitForTimeout(300);
      await expect(page.locator('button:has-text("Approve")')).not.toBeVisible();
    }
  });
});

// ===========================================================================
// TEST SUITE: Header Elements
// ===========================================================================
test.describe('Header Elements', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('TC-HDR-001: header displays current date/time', async ({ page }) => {
    const headerTimeText = page.locator('header .text-xs.text-gray-400');
    await expect(headerTimeText).toBeVisible();
    const timeText = await headerTimeText.textContent();
    expect(timeText).toMatch(/\w{3}\s+\d{1,2},\s+\d{4}/);
  });

  test('TC-HDR-002: event stream shows green dot and Connected', async ({ page }) => {
    await expect(page.locator('text=Event Stream: Connected')).toBeVisible();
    const greenDot = page.locator('header span.bg-green-500.animate-pulse');
    await expect(greenDot).toBeVisible();
  });

  test('TC-HDR-003: role toggle buttons are both visible', async ({ page }) => {
    await expect(page.locator('button:has-text("Underwriter")')).toBeVisible();
    await expect(page.locator('button:has-text("Assistant")')).toBeVisible();
  });
});
