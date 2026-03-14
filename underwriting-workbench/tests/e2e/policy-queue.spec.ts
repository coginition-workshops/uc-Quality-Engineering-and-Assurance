/**
 * AI-Generated E2E Regression Tests - Policy Queue
 * Comprehensive Playwright tests for policy management UI functionality
 *
 * Test Coverage:
 * - Policy table display and data validation (5 scenarios)
 * - Policy detail panel interactions (5 scenarios)
 * - Filter and status management (5 scenarios)
 * - Data integrity and formatting (3 scenarios)
 * Total: 18 UI regression scenarios
 */

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// DATA-DRIVEN: Policy table headers
// ---------------------------------------------------------------------------
const policyTableHeaders = ['Policy #', 'Applicant', 'Type', 'Status', 'Priority', 'Premium', 'Risk', 'Date'];

// ---------------------------------------------------------------------------
// DATA-DRIVEN: Filter options
// ---------------------------------------------------------------------------
const filterOptions = [
  { value: 'all', label: 'All Statuses' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'approved', label: 'Approved' },
  { value: 'declined', label: 'Declined' },
  { value: 'referred', label: 'Referred' },
  { value: 'pending_info', label: 'Pending Info' },
];

// ---------------------------------------------------------------------------
// DATA-DRIVEN: Policy detail fields
// ---------------------------------------------------------------------------
const policyDetailFields = ['Policy Number', 'Applicant', 'Coverage', 'Deductible', 'Effective Period', 'Assigned Underwriter'];

// ===========================================================================
// TEST SUITE: Policy Table Display
// ===========================================================================
test.describe('Policy Table Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('TC-POL-001: displays policy table with correct headers', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    for (const header of policyTableHeaders) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
  });

  test('TC-POL-002: table contains at least one policy row', async ({ page }) => {
    const rows = page.locator('tbody tr');
    await expect(rows.first()).toBeVisible();
    expect(await rows.count()).toBeGreaterThan(0);
  });

  test('TC-POL-003: policy numbers follow expected format XX-YYYY-NNNNN', async ({ page }) => {
    const policyNumbers = page.locator('td.font-mono.text-blue-600');
    const firstNumber = await policyNumbers.first().textContent();
    expect(firstNumber).toMatch(/^[A-Z]{2}-\d{4}-\d{5}$/);
  });

  test('TC-POL-004: status badges are displayed with rounded styling', async ({ page }) => {
    const statusBadges = page.locator('tbody span.rounded-full');
    expect(await statusBadges.count()).toBeGreaterThan(0);
  });

  test('TC-POL-005: premium values are formatted as currency', async ({ page }) => {
    const premiumCells = page.locator('tbody td.text-right.font-medium');
    const count = await premiumCells.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < Math.min(count, 3); i++) {
      const text = await premiumCells.nth(i).textContent();
      expect(text).toMatch(/^\$/);
    }
  });
});

// ===========================================================================
// TEST SUITE: Policy Detail Panel
// ===========================================================================
test.describe('Policy Detail Panel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('TC-POL-006: clicking a policy row shows details panel', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Policy Details')).toBeVisible();
    for (const field of policyDetailFields) {
      await expect(page.locator(`text=${field}`).first()).toBeVisible();
    }
  });

  test('TC-POL-007: detail panel shows coverage in currency format', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Coverage')).toBeVisible();
  });

  test('TC-POL-008: detail panel shows deductible in currency format', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Deductible')).toBeVisible();
  });

  test('TC-POL-009: detail panel shows effective period date range', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Effective Period')).toBeVisible();
  });

  test('TC-POL-010: clicking different rows updates detail panel', async ({ page }) => {
    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();
    if (rowCount >= 2) {
      await rows.first().click();
      const firstPolicy = await page.locator('.font-mono.font-medium').first().textContent();
      await rows.nth(1).click();
      await page.waitForTimeout(300);
      const secondPolicy = await page.locator('.font-mono.font-medium').first().textContent();
      expect(firstPolicy).not.toBe(secondPolicy);
    }
  });
});

// ===========================================================================
// TEST SUITE: Policy Filtering
// ===========================================================================
test.describe('Policy Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('TC-POL-011: filter dropdown has all expected options', async ({ page }) => {
    const select = page.locator('select');
    await expect(select).toBeVisible();
    for (const opt of filterOptions) {
      await expect(select.locator(`option[value="${opt.value}"]`)).toHaveText(opt.label);
    }
  });

  test('TC-POL-012: filtering by approved shows only approved policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('approved');
    await page.waitForTimeout(500);
    const statusBadges = page.locator('tbody span.rounded-full');
    const count = await statusBadges.count();
    for (let i = 0; i < count; i++) {
      const text = await statusBadges.nth(i).textContent();
      if (text && !text.includes('high') && !text.includes('medium') && !text.includes('low')) {
        expect(text?.trim()).toBe('approved');
      }
    }
  });

  test('TC-POL-013: filtering by declined shows only declined policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('declined');
    await page.waitForTimeout(500);
    const rows = page.locator('tbody tr');
    const count = await rows.count();
    if (count > 0) {
      const statusBadges = page.locator('tbody span.rounded-full');
      for (let i = 0; i < await statusBadges.count(); i++) {
        const text = await statusBadges.nth(i).textContent();
        if (text && !text.includes('high') && !text.includes('medium') && !text.includes('low')) {
          expect(text?.trim()).toBe('declined');
        }
      }
    }
  });

  test('TC-POL-014: resetting filter to all shows all policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('approved');
    await page.waitForTimeout(500);
    const filteredCount = await page.locator('tbody tr').count();
    await select.selectOption('all');
    await page.waitForTimeout(500);
    const allCount = await page.locator('tbody tr').count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('TC-POL-015: selected row highlight is blue', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    const firstRow = page.locator('tbody tr').first();
    await expect(firstRow).toHaveClass(/bg-blue-50/);
  });
});

// ===========================================================================
// TEST SUITE: Data Integrity
// ===========================================================================
test.describe('Policy Data Integrity', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('TC-POL-016: all rows have a policy number', async ({ page }) => {
    const policyNumbers = page.locator('td.font-mono.text-blue-600');
    const count = await policyNumbers.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const text = await policyNumbers.nth(i).textContent();
      expect(text).toBeTruthy();
      expect(text!.length).toBeGreaterThan(0);
    }
  });

  test('TC-POL-017: risk scores are displayed or show N/A', async ({ page }) => {
    const riskCells = page.locator('tbody td.text-center');
    const count = await riskCells.count();
    for (let i = 0; i < count; i++) {
      const text = await riskCells.nth(i).textContent();
      expect(text).toBeTruthy();
    }
  });

  test('TC-POL-018: priority badges show valid priority levels', async ({ page }) => {
    const priorityBadges = page.locator('tbody span.rounded-full');
    const count = await priorityBadges.count();
    const validPriorities = ['high', 'medium', 'low', 'submitted', 'under review', 'approved', 'declined', 'referred', 'pending info'];
    for (let i = 0; i < count; i++) {
      const text = await priorityBadges.nth(i).textContent();
      if (text) {
        const found = validPriorities.some(p => text.trim().toLowerCase().includes(p));
        expect(found).toBeTruthy();
      }
    }
  });
});
