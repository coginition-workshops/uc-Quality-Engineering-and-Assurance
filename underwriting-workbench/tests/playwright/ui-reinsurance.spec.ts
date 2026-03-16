import { test, expect } from "@playwright/test";

test.describe("Reinsurance Management View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Reinsurance").click();
    await expect(page.locator("h2")).toContainText("Reinsurance Management");
  });

  test("TC-UI-061: Reinsurance displays heading and description", async ({ page }) => {
    await expect(page.locator("text=Treaty management, capacity tracking, and cession analysis")).toBeVisible();
  });

  test("TC-UI-062: Summary cards show reinsurance metrics", async ({ page }) => {
    await expect(page.locator("text=Active Treaties")).toBeVisible();
    await expect(page.locator("text=Total Capacity")).toBeVisible();
    await expect(page.locator("text=Ceded Premium")).toBeVisible();
    await expect(page.locator("text=Pending Renewals")).toBeVisible();
  });

  test("TC-UI-063: Capacity utilization chart is visible", async ({ page }) => {
    await expect(page.locator("text=Capacity Utilization ($M)")).toBeVisible();
  });

  test("TC-UI-064: Treaty type distribution pie chart is visible", async ({ page }) => {
    await expect(page.locator("text=Treaty Type Distribution")).toBeVisible();
  });

  test("TC-UI-065: Overall capacity utilization bar is visible", async ({ page }) => {
    await expect(page.locator("text=Overall Capacity Utilization")).toBeVisible();
  });

  test("TC-UI-066: Treaty portfolio table displays all columns", async ({ page }) => {
    await expect(page.locator("text=Treaty Portfolio")).toBeVisible();
    const headers = ["Treaty", "Type", "Reinsurer", "Status", "Limit", "Ceded %", "Premium", "Capacity", "Expiration"];
    for (const header of headers) {
      await expect(page.locator(`th:has-text("${header}")`)).toBeVisible();
    }
  });

  test("TC-UI-067: Treaty portfolio shows 6 treaties", async ({ page }) => {
    const rows = page.locator("tbody tr");
    await expect(rows).toHaveCount(6);
  });

  test("TC-UI-068: Treaty types are displayed with badges", async ({ page }) => {
    await expect(page.locator("text=quota share").first()).toBeVisible();
    await expect(page.locator("text=excess of loss").first()).toBeVisible();
    await expect(page.locator("text=surplus").first()).toBeVisible();
    await expect(page.locator("text=catastrophe").first()).toBeVisible();
  });

  test("TC-UI-069: Reinsurers are listed correctly", async ({ page }) => {
    await expect(page.locator("text=Swiss Re")).toBeVisible();
    await expect(page.locator("text=Munich Re")).toBeVisible();
    await expect(page.locator("text=Hannover Re")).toBeVisible();
  });

  test("TC-UI-070: Pending renewal treaty is marked", async ({ page }) => {
    await expect(page.locator("text=pending renewal").first()).toBeVisible();
  });

  test("TC-UI-071: Capacity percentage is displayed for each treaty", async ({ page }) => {
    await expect(page.locator("text=64%").first()).toBeVisible();
  });
});
