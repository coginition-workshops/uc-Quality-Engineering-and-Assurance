/**
 * AI-Generated E2E Regression Tests - Dashboard & Navigation
 * Playwright tests for the Underwriting Workbench single-pane UI
 */

import { test, expect } from '@playwright/test';

test.describe('Dashboard - Single Pane Experience', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('loads the dashboard with all key elements', async ({ page }) => {
    // Verify sidebar
    await expect(page.locator('text=UW Workbench')).toBeVisible();
    await expect(page.locator('text=Underwriting Platform')).toBeVisible();

    // Verify header
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
    await expect(page.locator('text=Event Stream: Connected')).toBeVisible();

    // Verify dashboard overview loads
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
  });

  test('displays all navigation items in sidebar', async ({ page }) => {
    const navItems = [
      'Dashboard', 'Policy Queue', 'Risk Assessment', 'Claims',
      'Documents', 'Compliance', 'Pricing Engine', 'Reinsurance',
      'Fraud Detection', 'Customer 360', 'Event Stream', 'Notifications',
    ];

    for (const item of navItems) {
      await expect(page.locator(`text=${item}`).first()).toBeVisible();
    }
  });

  test('shows dashboard stat cards', async ({ page }) => {
    await page.waitForSelector('text=Total Policies');
    
    const statLabels = [
      'Total Policies', 'Pending Review', 'Approved Today',
      'Declined Today', 'Total Premium', 'Avg Risk Score',
      'Open Claims', 'Compliance Rate', 'Fraud Alerts', 'Events Processed',
    ];

    for (const label of statLabels) {
      await expect(page.locator(`text=${label}`).first()).toBeVisible();
    }
  });

  test('shows recent activity section', async ({ page }) => {
    await expect(page.locator('text=Recent Activity')).toBeVisible();
    await expect(page.locator('text=Policy Status Distribution')).toBeVisible();
  });
});

test.describe('Navigation - Panel Switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('navigates to Policy Queue panel', async ({ page }) => {
    await page.click('text=Policy Queue');
    await expect(page.locator('text=Policy Submission Queue')).toBeVisible();
    await expect(page.locator('table')).toBeVisible();
  });

  test('navigates to Risk Assessment panel', async ({ page }) => {
    await page.click('text=Risk Assessment');
    await expect(page.locator('text=AI Risk Assessment Engine')).toBeVisible();
    await expect(page.locator('text=Run New Assessment')).toBeVisible();
  });

  test('navigates to Claims panel', async ({ page }) => {
    await page.click('text=Claims');
    await expect(page.locator('text=Claims Overview')).toBeVisible();
    await expect(page.locator('text=Total Claims')).toBeVisible();
  });

  test('navigates to Documents panel', async ({ page }) => {
    await page.click('text=Documents');
    await expect(page.locator('text=Document Management')).toBeVisible();
    await expect(page.locator('text=Upload Document')).toBeVisible();
  });

  test('navigates to Compliance panel', async ({ page }) => {
    await page.click('text=Compliance');
    await expect(page.locator('text=Compliance & Regulatory')).toBeVisible();
    await expect(page.locator('text=Overall Compliance Rate')).toBeVisible();
  });

  test('navigates to Pricing Engine panel', async ({ page }) => {
    await page.click('text=Pricing Engine');
    await expect(page.locator('h2:has-text("Pricing Engine")')).toBeVisible();
    await expect(page.locator('text=Calculate New Quote')).toBeVisible();
  });

  test('navigates to Reinsurance panel', async ({ page }) => {
    await page.click('text=Reinsurance');
    await expect(page.locator('text=Reinsurance Treaties')).toBeVisible();
    await expect(page.locator('text=Request Placement')).toBeVisible();
  });

  test('navigates to Fraud Detection panel', async ({ page }) => {
    await page.click('text=Fraud Detection');
    await expect(page.locator('h2:has-text("Fraud Detection")')).toBeVisible();
    await expect(page.locator('text=Run Fraud Scan')).toBeVisible();
  });

  test('navigates to Customer 360 panel', async ({ page }) => {
    await page.click('text=Customer 360');
    await expect(page.locator('h2:has-text("Customer 360")')).toBeVisible();
    await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
  });

  test('navigates to Event Stream panel', async ({ page }) => {
    await page.click('text=Event Stream');
    await expect(page.locator('text=Event Stream Monitor')).toBeVisible();
    await expect(page.locator('text=Pause')).toBeVisible();
  });

  test('navigates to Notifications panel', async ({ page }) => {
    await page.click('text=Notifications');
    await expect(page.locator('h2:has-text("Notifications")')).toBeVisible();
  });
});

test.describe('Role Switching', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('defaults to Underwriter role', async ({ page }) => {
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
  });

  test('switches to Assistant role', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
  });

  test('switches back to Underwriter role', async ({ page }) => {
    await page.click('button:has-text("Assistant")');
    await expect(page.locator('text=Alex Rivera')).toBeVisible();
    
    await page.click('button:has-text("Underwriter")');
    await expect(page.locator('text=Sarah Chen')).toBeVisible();
  });
});
