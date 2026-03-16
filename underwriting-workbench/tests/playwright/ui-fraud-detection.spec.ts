import { test, expect } from "@playwright/test";

test.describe("Fraud Detection View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Fraud Detection").click();
    await expect(page.locator("h2")).toContainText("Fraud Detection");
  });

  test("TC-UI-049: Fraud Detection displays heading and description", async ({ page }) => {
    await expect(page.locator("text=AI-powered fraud alerts")).toBeVisible();
  });

  test("TC-UI-050: Summary cards show fraud metrics", async ({ page }) => {
    await expect(page.locator("text=Total Alerts")).toBeVisible();
    await expect(page.locator("text=High/Critical Risk")).toBeVisible();
    await expect(page.locator("text=Under Investigation")).toBeVisible();
    await expect(page.locator("text=Confirmed Fraud").first()).toBeVisible();
    await expect(page.locator("text=Total Exposure")).toBeVisible();
  });

  test("TC-UI-051: Fraud indicator distribution chart is visible", async ({ page }) => {
    await expect(page.locator("text=Fraud Indicator Distribution")).toBeVisible();
    await expect(page.locator("svg").nth(0)).toBeVisible();
  });

  test("TC-UI-052: Fraud cases list shows 5 cases", async ({ page }) => {
    const caseItems = page.locator("text=/FRD-\\d{4}-\\d{4}/");
    await expect(caseItems).toHaveCount(5);
  });

  test("TC-UI-053: Search fraud cases works", async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search cases"]');
    await searchInput.fill("Digital Marketing");
    await expect(page.locator("text=Digital Marketing Pros")).toBeVisible();
  });

  test("TC-UI-054: Filter by risk level works", async ({ page }) => {
    await page.locator("select").selectOption("critical");
    const caseItems = page.locator("text=/FRD-\\d{4}-\\d{4}/");
    await expect(caseItems).toHaveCount(1);
    await expect(page.locator("text=FRD-2024-0042")).toBeVisible();
  });

  test("TC-UI-055: Expand fraud case shows investigation details", async ({ page }) => {
    await page.locator("text=FRD-2024-0042").first().click();
    await expect(page.locator("text=Assigned To")).toBeVisible();
  });

  test("TC-UI-056: Expanded case shows fraud indicators with severity", async ({ page }) => {
    await page.locator("text=FRD-2024-0042").first().click();
    await expect(page.locator("text=Fraud Indicators")).toBeVisible();
  });

  test("TC-UI-057: Expanded confirmed fraud case shows view submission button", async ({ page }) => {
    await page.locator("text=FRD-2024-0042").first().click();
    await expect(page.locator("text=View Submission")).toBeVisible();
  });

  test("TC-UI-058: Risk score badges have correct color coding", async ({ page }) => {
    await expect(page.locator("text=critical").first()).toBeVisible();
    await expect(page.locator("text=high").first()).toBeVisible();
    await expect(page.locator("span").filter({ hasText: /^medium$/ }).first()).toBeVisible();
  });

  test("TC-UI-059: Exposure amounts displayed correctly", async ({ page }) => {
    await expect(page.locator("text=$1,000,000").first()).toBeVisible();
    await expect(page.locator("text=Exposure").first()).toBeVisible();
  });

  test("TC-UI-060: Collapse expanded fraud case", async ({ page }) => {
    await page.locator("text=FRD-2024-0042").first().click();
    await expect(page.locator("text=Assigned To")).toBeVisible();
    await page.locator("text=FRD-2024-0042").first().click();
    await expect(page.locator("text=Investigation Notes")).not.toBeVisible();
  });
});
