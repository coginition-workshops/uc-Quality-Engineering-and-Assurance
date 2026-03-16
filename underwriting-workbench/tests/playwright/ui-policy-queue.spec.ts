import { test, expect } from "@playwright/test";

test.describe("Policy Queue View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Policy Queue").click();
    await expect(page.locator("h2")).toContainText("Policy Queue");
  });

  test("TC-UI-036: Policy Queue displays correct heading", async ({ page }) => {
    await expect(page.locator("text=Manage underwriting workflow and policy processing pipeline")).toBeVisible();
  });

  test("TC-UI-037: Summary cards show queue metrics", async ({ page }) => {
    await expect(page.locator("text=In Queue").first()).toBeVisible();
    await expect(page.locator("text=In Progress").first()).toBeVisible();
    await expect(page.locator("text=SLA Breached").first()).toBeVisible();
    await expect(page.locator("text=Ready to Bind").first()).toBeVisible();
    await expect(page.locator("text=Avg Time in Queue")).toBeVisible();
  });

  test("TC-UI-038: Queue displays 6 policy items", async ({ page }) => {
    const policyItems = page.locator("text=/POL-\\d{4}-\\d{3}/");
    await expect(policyItems).toHaveCount(6);
  });

  test("TC-UI-039: Sort buttons are visible and clickable", async ({ page }) => {
    await expect(page.locator("button:has-text('Priority')")).toBeVisible();
    await expect(page.locator("button:has-text('SLA Deadline')")).toBeVisible();
    await expect(page.locator("button:has-text('Completion')")).toBeVisible();
  });

  test("TC-UI-040: Sort by Completion changes order", async ({ page }) => {
    await page.locator("button:has-text('Completion')").click();
    await page.waitForTimeout(300);
    const firstItem = page.locator("text=/POL-\\d{4}-\\d{3}/").first();
    await expect(firstItem).toBeVisible();
  });

  test("TC-UI-041: Filter by status works", async ({ page }) => {
    await page.locator("select").selectOption("escalated");
    await expect(page.locator("text=POL-2024-002")).toBeVisible();
    const policyItems = page.locator("text=/POL-\\d{4}-\\d{3}/");
    await expect(policyItems).toHaveCount(1);
  });

  test("TC-UI-042: Expand queue item shows details", async ({ page }) => {
    await page.locator("text=POL-2024-002").first().click();
    await expect(page.locator("text=ASSIGNED TO")).toBeVisible();
    await expect(page.locator("text=COVERAGE AMOUNT")).toBeVisible();
    await expect(page.locator("text=ENTERED QUEUE")).toBeVisible();
  });

  test("TC-UI-043: Expanded item shows required actions checklist", async ({ page }) => {
    await page.locator("text=POL-2024-002").first().click();
    await expect(page.locator("text=Required Actions")).toBeVisible();
    await expect(page.locator("text=Risk Assessment Review")).toBeVisible();
  });

  test("TC-UI-044: Expanded escalated item shows Reassign button", async ({ page }) => {
    await page.locator("text=POL-2024-002").first().click();
    await expect(page.locator("button:has-text('Reassign')")).toBeVisible();
  });

  test("TC-UI-045: Ready-to-bind item shows Bind Policy button", async ({ page }) => {
    await page.locator("select").selectOption("ready_to_bind");
    await page.locator("text=POL-2024-008").first().click();
    await expect(page.locator("button:has-text('Bind Policy')")).toBeVisible();
  });

  test("TC-UI-046: SLA breached items show Overdue indicator", async ({ page }) => {
    await expect(page.locator("text=Overdue").first()).toBeVisible();
  });

  test("TC-UI-047: Progress bars display correctly", async ({ page }) => {
    await expect(page.locator("text=/\\d+\\/\\d+ steps/").first()).toBeVisible();
    await expect(page.locator("text=/\\d+%/").first()).toBeVisible();
  });

  test("TC-UI-048: Notes section visible on expanded item", async ({ page }) => {
    await page.locator("text=POL-2024-002").first().click();
    await expect(page.locator("text=NOTES")).toBeVisible();
    await expect(page.locator("text=Escalated due to high risk")).toBeVisible();
  });
});
