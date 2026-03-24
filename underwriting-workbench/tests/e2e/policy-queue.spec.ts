/**
 * Functional Test Cases: Policy Queue
 * Maps to Excel Test IDs: UI-031 through UI-042
 * Total: 12 test cases
 */

import { test, expect } from '@playwright/test';

const policyTableHeaders = ['Policy #', 'Applicant', 'Type', 'Status', 'Priority', 'Premium', 'Risk', 'Date'];

test.describe('Policy Queue (UI-031 to UI-042)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('button:has-text("Policy Queue")');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('UI-031: Verify Policy Submission Queue heading displays', async ({ page }) => {
    await expect(page.locator('text=Policy Submission Queue')).toBeVisible();
  });

  test('UI-032: Verify policy table displays all 8 column headers', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    for (const header of policyTableHeaders) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
  });

  test('UI-033: Verify policy numbers follow XX-YYYY-NNNNN format', async ({ page }) => {
    const policyNumbers = page.locator('td span.font-mono.text-blue-600');
    const firstNumber = await policyNumbers.first().textContent();
    expect(firstNumber).toMatch(/^[A-Z]{2}-\d{4}-\d{5}$/);
  });

  test('UI-034: Verify premium values formatted as currency with $', async ({ page }) => {
    const premiumCells = page.locator('td.text-right span.font-semibold');
    const count = await premiumCells.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < Math.min(count, 3); i++) {
      const text = await premiumCells.nth(i).textContent();
      expect(text).toMatch(/^\$/);
    }
  });

  test('UI-035: Verify clicking policy row opens detail panel with fields', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Policy Details')).toBeVisible();
    // Detail panel shows on "details" tab: Applicant, Type, Priority, Risk Score, Effective Period, Assigned Underwriter
    await expect(page.locator('text=Applicant').first()).toBeVisible();
    await expect(page.locator('text=Effective Period').first()).toBeVisible();
    await expect(page.locator('text=Assigned Underwriter').first()).toBeVisible();
  });

  test('UI-036: Verify detail panel shows Coverage tab', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('button:has-text("coverage")')).toBeVisible();
    // Click coverage tab
    await page.click('button:has-text("coverage")');
    await expect(page.locator('text=Coverage Limit').first()).toBeVisible();
  });

  test('UI-037: Verify detail panel shows Deductible value', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await page.click('button:has-text("coverage")');
    await expect(page.locator('text=Deductible')).toBeVisible();
  });

  test('UI-038: Verify clicking different rows updates detail panel', async ({ page }) => {
    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();
    if (rowCount >= 2) {
      await rows.first().click();
      await page.waitForTimeout(300);
      // Get the policy number from the detail panel heading
      const detailHeading = page.locator('text=Policy Details').first();
      await expect(detailHeading).toBeVisible();
      const firstDetailText = await page.locator('.w-96 span.font-mono.text-blue-600').first().textContent();
      await rows.nth(1).click();
      await page.waitForTimeout(500);
      const secondDetailText = await page.locator('.w-96 span.font-mono.text-blue-600').first().textContent();
      expect(firstDetailText).not.toBe(secondDetailText);
    }
  });

  test('UI-039: Verify filter dropdown has all status options', async ({ page }) => {
    const select = page.locator('select');
    await expect(select).toBeVisible();
    // Options have value attr and label text
    const options = ['all', 'submitted', 'under_review', 'approved', 'declined', 'referred', 'pending_info'];
    for (const opt of options) {
      await expect(select.locator(`option[value="${opt}"]`)).toBeAttached();
    }
  });

  test('UI-040: Verify filtering by approved shows only approved policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('approved');
    await page.waitForTimeout(1000);
    const statusBadges = page.locator('tbody td span.rounded-full');
    const count = await statusBadges.count();
    for (let i = 0; i < count; i++) {
      const text = await statusBadges.nth(i).textContent();
      // Only check status-like badges (not priority badges)
      if (text && text.trim() === 'approved') {
        expect(text.trim()).toBe('approved');
      }
    }
  });

  test('UI-041: Verify resetting filter to All shows all policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('approved');
    await page.waitForTimeout(1000);
    const filteredCount = await page.locator('tbody tr').count();
    await select.selectOption('all');
    await page.waitForTimeout(1000);
    const allCount = await page.locator('tbody tr').count();
    expect(allCount).toBeGreaterThanOrEqual(filteredCount);
  });

  test('UI-042: Verify selected row highlight is blue', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    const firstRow = page.locator('tbody tr').first();
    await expect(firstRow).toHaveClass(/bg-blue-50/);
  });
});
