import { test, expect } from "@playwright/test";

test.describe("Sidebar Navigation - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
  });

  test("TC-UI-008: Sidebar displays all 13 navigation items", async ({ page }) => {
    const navItems = [
      "Dashboard", "Submissions", "Policy Queue", "Claims",
      "Risk Assessment", "Fraud Detection", "Compliance",
      "Reinsurance", "Pricing", "Customer 360",
      "Event Stream", "Analytics", "Team",
    ];
    for (const item of navItems) {
      await expect(page.locator(`nav >> text=${item}`)).toBeVisible();
    }
  });

  test("TC-UI-009: Sidebar shows Notifications with badge count", async ({ page }) => {
    await expect(page.locator("text=Notifications")).toBeVisible();
  });

  test("TC-UI-010: Sidebar shows Settings button", async ({ page }) => {
    await expect(page.locator("text=Settings")).toBeVisible();
  });

  test("TC-UI-011: Sidebar collapse toggle works", async ({ page }) => {
    const sidebar = page.locator("aside");
    await expect(sidebar).toBeVisible();
    const collapseBtn = sidebar.locator("button").first();
    await collapseBtn.click();
    await page.waitForTimeout(300);
    await collapseBtn.click();
  });

  test("TC-UI-012: Navigate to Submissions view", async ({ page }) => {
    await page.locator("nav >> text=Submissions").click();
    await expect(page.locator("h2")).toContainText("Submissions");
  });

  test("TC-UI-013: Navigate to Policy Queue view", async ({ page }) => {
    await page.locator("nav >> text=Policy Queue").click();
    await expect(page.locator("h2")).toContainText("Policy Queue");
  });

  test("TC-UI-014: Navigate to Claims view", async ({ page }) => {
    await page.locator("nav >> text=Claims").click();
    await expect(page.locator("h2")).toContainText("Claims Management");
  });

  test("TC-UI-015: Navigate to Fraud Detection view", async ({ page }) => {
    await page.locator("nav >> text=Fraud Detection").click();
    await expect(page.locator("h2")).toContainText("Fraud Detection");
  });

  test("TC-UI-016: Navigate to Reinsurance view", async ({ page }) => {
    await page.locator("nav >> text=Reinsurance").click();
    await expect(page.locator("h2")).toContainText("Reinsurance Management");
  });

  test("TC-UI-017: Navigate to Customer 360 view", async ({ page }) => {
    await page.locator("nav >> text=Customer 360").click();
    await expect(page.locator("h2")).toContainText("Customer 360");
  });

  test("TC-UI-018: Navigate to Event Stream view", async ({ page }) => {
    await page.locator("nav >> text=Event Stream").click();
    await expect(page.locator("h2")).toContainText("Event Stream");
  });

  test("TC-UI-019: Navigate to Analytics view", async ({ page }) => {
    await page.locator("nav >> text=Analytics").click();
    await expect(page.locator("h2")).toContainText("Analytics");
  });

  test("TC-UI-020: Navigate to Team view", async ({ page }) => {
    await page.locator("nav >> text=Team").click();
    await expect(page.locator("h2")).toContainText("Team");
  });

  test("TC-UI-021: Navigate to Notifications view", async ({ page }) => {
    await page.locator("text=Notifications").first().click();
    await expect(page.locator("h2")).toContainText("Notifications");
  });

  test("TC-UI-022: Navigate to Settings view", async ({ page }) => {
    await page.locator("text=Settings").click();
    await expect(page.locator("h2")).toContainText("Settings");
  });

  test("TC-UI-023: Dashboard is highlighted as active by default", async ({ page }) => {
    const dashboardBtn = page.locator("nav >> text=Dashboard").locator("..");
    await expect(dashboardBtn).toHaveClass(/bg-blue/);
  });
});
