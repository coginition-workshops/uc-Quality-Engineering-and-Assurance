import { test, expect } from "@playwright/test";

test.describe("Dashboard View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
  });

  test("TC-UI-001: Dashboard loads with correct heading", async ({ page }) => {
    await expect(page.locator("h2")).toContainText("Dashboard");
    await expect(page.locator("text=Underwriting performance overview")).toBeVisible();
  });

  test("TC-UI-002: Dashboard displays all 8 metric cards", async ({ page }) => {
    await expect(page.locator("text=Total Submissions")).toBeVisible();
    await expect(page.locator("text=Pending Review")).toBeVisible();
    await expect(page.locator("text=Approved").first()).toBeVisible();
    await expect(page.locator("text=Declined").first()).toBeVisible();
    await expect(page.locator("text=Avg Risk Score")).toBeVisible();
    await expect(page.locator("text=Total Premium")).toBeVisible();
    await expect(page.locator("text=Compliance Rate")).toBeVisible();
    await expect(page.locator("text=Avg Processing")).toBeVisible();
  });

  test("TC-UI-003: Dashboard shows charts section", async ({ page }) => {
    await expect(page.locator("text=Submission Status")).toBeVisible();
    await expect(page.locator("text=Premium by Policy Type ($K)")).toBeVisible();
    await expect(page.locator("text=Average Risk Score Trend")).toBeVisible();
  });

  test("TC-UI-004: Dashboard shows Recent Stream Events", async ({ page }) => {
    await expect(page.locator("text=Recent Stream Events")).toBeVisible();
  });

  test("TC-UI-005: Stream status indicator is visible in header", async ({ page }) => {
    await expect(page.locator("text=Stream Active")).toBeVisible();
  });

  test("TC-UI-006: User profile is shown in header", async ({ page }) => {
    await expect(page.locator("text=Sarah Mitchell")).toBeVisible();
  });

  test("TC-UI-007: Search bar is present and functional", async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await expect(searchInput).toBeVisible();
    await searchInput.fill("test query");
    await expect(searchInput).toHaveValue("test query");
  });
});
