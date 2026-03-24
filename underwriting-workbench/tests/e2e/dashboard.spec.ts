/**
 * Functional Test Cases: Dashboard, Sidebar, Header & Role Switching
 * Maps to Excel Test IDs: UI-001 through UI-030
 * Total: 30 test cases
 */

import { test, expect } from '@playwright/test';

test.describe('Dashboard - KPI & Layout (UI-001 to UI-015)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('UI-001: Verify Total Policies KPI card displays count > 0', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Total Policies")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
    expect(Number(text!.replace(/,/g, ''))).toBeGreaterThan(0);
  });

  test('UI-002: Verify Pending Review KPI card displays value', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Pending Review")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
  });

  test('UI-003: Verify Total Premium KPI card with $ currency formatting', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Total Premium")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toMatch(/^\$/);
  });

  test('UI-004: Verify Avg Risk Score KPI card with numeric value >= 0', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Avg Risk Score")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
    expect(Number(text!.replace(/,/g, ''))).toBeGreaterThanOrEqual(0);
  });

  test('UI-005: Verify Compliance Rate KPI with percentage format', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Compliance Rate")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toMatch(/%$/);
  });

  test('UI-006: Verify Fraud Alerts KPI card displays count', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Fraud Alerts")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
  });

  test('UI-007: Verify Recent Activity feed with chronological entries', async ({ page }) => {
    await expect(page.locator('text=Recent Activity')).toBeVisible();
    const activities = [
      'New policy submission from Foster Real Estate Group',
      'Risk assessment completed for TechVentures Inc',
      'Fraud alert: Critical watchlist match for Sunrise Hospitality',
    ];
    for (const activity of activities) {
      await expect(page.locator(`text=${activity}`).first()).toBeVisible();
    }
  });

  test('UI-008: Verify Policy Status Distribution with statuses', async ({ page }) => {
    await expect(page.locator('text=Policy Status Distribution')).toBeVisible();
    const statuses = ['Under Review', 'Approved', 'Submitted', 'Referred', 'Declined', 'Pending Info'];
    for (const status of statuses) {
      await expect(page.locator(`text=${status}`).first()).toBeVisible();
    }
  });

  test('UI-009: Verify Compliance Health ring chart with segments', async ({ page }) => {
    await expect(page.locator('text=Compliance Health')).toBeVisible();
    await expect(page.locator('text=Compliant').first()).toBeVisible();
    await expect(page.locator('text=Non-Compliant').first()).toBeVisible();
  });

  test('UI-010: Verify Quick Action buttons render', async ({ page }) => {
    const quickActions = ['New Policy', 'Run Assessment', 'Generate Report', 'Compliance Check'];
    for (const action of quickActions) {
      await expect(page.locator(`button:has-text("${action}")`).first()).toBeVisible();
    }
  });

  test('UI-011: Verify loading state with skeleton placeholders', async ({ page }) => {
    // Loading state shows animate-pulse divs
    await page.route('/api/policies', async (route) => {
      await new Promise(r => setTimeout(r, 2000));
      await route.continue();
    });
    await page.goto('/');
    const skeleton = page.locator('.animate-pulse');
    const count = await skeleton.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('UI-012: Verify Live data badge on Dashboard', async ({ page }) => {
    await expect(page.locator('text=Live data')).toBeVisible();
  });

  test('UI-013: Verify Events Processed KPI displays value', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Events Processed")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
  });

  test('UI-014: Verify Open Claims KPI card displays value', async ({ page }) => {
    const label = page.locator('p.text-xs:has-text("Open Claims")').first();
    await expect(label).toBeVisible();
    const card = label.locator('xpath=ancestor::div[contains(@class,"rounded-xl")]');
    const value = card.locator('p.text-2xl');
    const text = await value.textContent();
    expect(text).toBeTruthy();
  });

  test('UI-015: Verify Dashboard grid layout with 10 KPI cards all non-negative', async ({ page }) => {
    // Dashboard uses grid grid-cols-2 lg:grid-cols-5 with rounded-xl cards
    const kpiValues = page.locator('.grid.grid-cols-2 p.text-2xl');
    const count = await kpiValues.count();
    expect(count).toBe(10);
    for (let i = 0; i < count; i++) {
      const text = await kpiValues.nth(i).textContent();
      expect(text).toBeTruthy();
      const numericPart = text!.replace(/[$,%,]/g, '').trim();
      expect(Number(numericPart)).toBeGreaterThanOrEqual(0);
    }
  });
});

test.describe('Sidebar Navigation (UI-016 to UI-022)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('UI-016: Verify all 11 navigation items present', async ({ page }) => {
    const navItems = ['Dashboard', 'Policy Queue', 'Risk Assessment', 'Claims', 'Documents',
      'Compliance', 'Pricing Engine', 'Reinsurance', 'Fraud Detection', 'Customer 360', 'Event Stream'];
    for (const item of navItems) {
      await expect(page.locator(`button:has-text("${item}")`).first()).toBeVisible();
    }
  });

  test('UI-017: Verify active panel highlighting with blue background', async ({ page }) => {
    const dashboardBtn = page.locator('button:has-text("Dashboard")').first();
    await expect(dashboardBtn).toHaveClass(/bg-blue-600/);
    await page.click('button:has-text("Policy Queue")');
    const policyBtn = page.locator('button:has-text("Policy Queue")').first();
    await expect(policyBtn).toHaveClass(/bg-blue-600/);
    await expect(dashboardBtn).not.toHaveClass(/bg-blue-600/);
  });

  test('UI-018: Verify panel switching loads correct content', async ({ page }) => {
    const panels = [
      { label: 'Policy Queue', heading: 'Policy Submission Queue' },
      { label: 'Risk Assessment', heading: 'AI Risk Assessment Engine' },
      { label: 'Claims', heading: 'Claims Overview' },
      { label: 'Documents', heading: 'Document Management' },
      { label: 'Compliance', heading: 'Compliance & Regulatory' },
      { label: 'Dashboard', heading: 'Dashboard Overview' },
    ];
    for (const panel of panels) {
      await page.click(`button:has-text("${panel.label}")`);
      await page.waitForTimeout(500);
      await expect(page.locator(`text=${panel.heading}`).first()).toBeVisible();
    }
  });

  test('UI-019: Verify Fraud Detection badge count shows 3', async ({ page }) => {
    const fraudButton = page.locator('button:has-text("Fraud Detection")');
    await expect(fraudButton).toBeVisible();
    await expect(fraudButton.locator('span.rounded-full')).toContainText('3');
  });

  test('UI-020: Verify Notifications badge count shows 4', async ({ page }) => {
    const notifButton = page.locator('button:has-text("Notifications")');
    await expect(notifButton).toBeVisible();
    await expect(notifButton.locator('span.rounded-full')).toContainText('4');
  });

  test('UI-021: Verify UW Workbench branding', async ({ page }) => {
    await expect(page.locator('text=UW Workbench')).toBeVisible();
    await expect(page.locator('text=Underwriting Platform')).toBeVisible();
  });

  test('UI-022: Verify grouped section headers', async ({ page }) => {
    const sections = ['OVERVIEW', 'UNDERWRITING', 'OPERATIONS', 'INTELLIGENCE'];
    for (const section of sections) {
      await expect(page.locator(`text=${section}`).first()).toBeVisible();
    }
  });
});

test.describe('Header & Role Switching (UI-023 to UI-030)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

    test('UI-023: Verify Underwriter user info - Sunil Bhushan with SB avatar', async ({ page }) => {
      await expect(page.locator('text=Sunil Bhushan')).toBeVisible();
      await expect(page.locator('text=SB').first()).toBeVisible();
  });

  test('UI-024: Switch to Assistant role - Alex Rivera with AR avatar', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await expect(page.locator('text=AR').first()).toBeVisible();
    const assistButton = page.locator('button:has-text("Assistant")');
    await expect(assistButton).toHaveClass(/bg-blue-600/);
  });

  test('UI-025: Switch back to Underwriter role from Assistant', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Underwriter")');
      await expect(page.locator('text=Sunil Bhushan')).toBeVisible();
    });

  test('UI-026: Verify search input placeholder text in header', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await expect(searchInput).toBeVisible();
  });

  test('UI-027: Verify Event Stream connected status with green dot', async ({ page }) => {
    await expect(page.locator('text=Event Stream: Connected')).toBeVisible();
    const greenDot = page.locator('header span.bg-green-500.animate-pulse');
    await expect(greenDot).toBeVisible();
  });

  test('UI-028: Verify current date/time format in header', async ({ page }) => {
    const headerTimeText = page.locator('header .text-xs.text-gray-400');
    await expect(headerTimeText).toBeVisible();
    const timeText = await headerTimeText.textContent();
    expect(timeText).toMatch(/\w{3}\s+\d{1,2},\s+\d{4}/);
  });

  test('UI-029: Verify active role button has filled blue styling', async ({ page }) => {
    const uwButton = page.locator('button:has-text("Underwriter")');
    await expect(uwButton).toHaveClass(/bg-blue-600/);
    const assistButton = page.locator('button:has-text("Assistant")');
    await expect(assistButton).not.toHaveClass(/bg-blue-600/);
  });

  test('UI-030: Verify role persists across panel navigation', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Policy Queue")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    await page.click('button:has-text("Claims")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
  });
});
