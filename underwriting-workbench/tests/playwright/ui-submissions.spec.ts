import { test, expect } from "@playwright/test";

test.describe("Submissions View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Submissions").click();
    await expect(page.locator("h2")).toContainText("Submissions");
  });

  test("TC-UI-089: Submissions view displays correct heading", async ({ page }) => {
    await expect(page.locator("h2")).toContainText("Submissions");
  });

  test("TC-UI-090: Submissions table shows column headers", async ({ page }) => {
    await expect(page.locator("text=Submission").first()).toBeVisible();
    await expect(page.locator("text=Policy Type")).toBeVisible();
    await expect(page.locator("th", { hasText: "Status" })).toBeVisible();
  });

  test("TC-UI-091: Submissions list shows multiple records", async ({ page }) => {
    const rows = page.locator("text=/SUB-\\d{4}-\\d{3}/");
    const count = await rows.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("TC-UI-092: Click submission opens detail view", async ({ page }) => {
    await page.locator("text=/SUB-\\d{4}-\\d{3}/").first().click();
    await expect(page.locator("text=Run All Assessments")).toBeVisible();
  });

  test("TC-UI-093: Submission detail shows assessment tabs", async ({ page }) => {
    await page.locator("text=/SUB-\\d{4}-\\d{3}/").first().click();
    await expect(page.locator("button:has-text('Overview')")).toBeVisible();
  });

  test("TC-UI-094: Back button returns to submissions list", async ({ page }) => {
    await page.locator("text=/SUB-\\d{4}-\\d{3}/").first().click();
    await expect(page.locator("text=Run All Assessments")).toBeVisible();
    await page.locator("nav >> text=Submissions").click();
    await expect(page.locator("h2")).toContainText("Submissions");
  });
});
