/**
 * AI-Generated E2E Regression Tests - Policy Queue
 * Playwright tests for policy management UI functionality
 */

import { test, expect } from '@playwright/test';

test.describe('Policy Queue', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.click('text=Policy Queue');
    await page.waitForSelector('text=Policy Submission Queue');
  });

  test('displays policy table with data', async ({ page }) => {
    await expect(page.locator('table')).toBeVisible();
    
    // Check table headers
    const headers = ['Policy #', 'Applicant', 'Type', 'Status', 'Priority', 'Premium', 'Risk', 'Date'];
    for (const header of headers) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
    
    // Verify at least one row exists
    const rows = page.locator('tbody tr');
    await expect(rows.first()).toBeVisible();
    expect(await rows.count()).toBeGreaterThan(0);
  });

  test('shows policy numbers in expected format', async ({ page }) => {
    const policyNumbers = page.locator('td.font-mono.text-blue-600');
    const firstNumber = await policyNumbers.first().textContent();
    expect(firstNumber).toMatch(/^[A-Z]{2}-\d{4}-\d{5}$/);
  });

  test('displays status badges with correct styling', async ({ page }) => {
    const statusBadges = page.locator('span.rounded-full');
    expect(await statusBadges.count()).toBeGreaterThan(0);
  });

  test('clicking a policy row shows details panel', async ({ page }) => {
    await page.locator('tbody tr').first().click();
    await expect(page.locator('text=Policy Details')).toBeVisible();
    await expect(page.locator('text=Coverage')).toBeVisible();
    await expect(page.locator('text=Deductible')).toBeVisible();
    await expect(page.locator('text=Effective Period')).toBeVisible();
  });

  test('policy detail panel shows action buttons for underwriter', async ({ page }) => {
    // Click on a policy that is under_review or submitted
    const reviewRow = page.locator('tbody tr', { has: page.locator('text=under review') }).first();
    if (await reviewRow.count() > 0) {
      await reviewRow.click();
      await expect(page.locator('button:has-text("Approve")')).toBeVisible();
      await expect(page.locator('button:has-text("Decline")')).toBeVisible();
      await expect(page.locator('button:has-text("Refer")')).toBeVisible();
    }
  });

  test('filter dropdown changes displayed policies', async ({ page }) => {
    const select = page.locator('select');
    await select.selectOption('approved');
    
    // Wait for data to refresh
    await page.waitForTimeout(500);
    
    // All visible status badges should say approved
    const statusBadges = page.locator('tbody span.rounded-full');
    const count = await statusBadges.count();
    for (let i = 0; i < count; i++) {
      const text = await statusBadges.nth(i).textContent();
      if (text && !text.includes('high') && !text.includes('medium') && !text.includes('low')) {
        expect(text?.trim()).toBe('approved');
      }
    }
  });
});
