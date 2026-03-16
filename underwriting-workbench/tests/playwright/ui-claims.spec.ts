import { test, expect } from "@playwright/test";

test.describe("Claims Management View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Claims").click();
    await expect(page.locator("h2")).toContainText("Claims Management");
  });

  test("TC-UI-024: Claims view displays correct heading and description", async ({ page }) => {
    await expect(page.locator("text=Track, investigate, and resolve insurance claims")).toBeVisible();
  });

  test("TC-UI-025: Claims summary cards show correct metrics", async ({ page }) => {
    await expect(page.locator("text=Total Claims")).toBeVisible();
    await expect(page.locator("text=Open Claims")).toBeVisible();
    await expect(page.locator("text=Settled This Month")).toBeVisible();
    await expect(page.locator("text=Total Reserves")).toBeVisible();
  });

  test("TC-UI-026: Claims list shows 6 claim records", async ({ page }) => {
    const claimRows = page.locator("text=/CLM-\\d{4}-\\d{5}/");
    await expect(claimRows).toHaveCount(6);
  });

  test("TC-UI-027: Claims search input is functional", async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="Search claims"]');
    await expect(searchInput).toBeVisible();
    await searchInput.fill("TechFlow");
    await expect(page.locator("text=TechFlow Solutions Inc.")).toBeVisible();
  });

  test("TC-UI-028: Claims status filter dropdown works", async ({ page }) => {
    const filterSelect = page.locator("select");
    await expect(filterSelect).toBeVisible();
    await filterSelect.selectOption("under_investigation");
    await expect(page.locator("text=CLM-2024-00142")).toBeVisible();
  });

  test("TC-UI-029: Expand claim shows detailed information", async ({ page }) => {
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Claimant").first()).toBeVisible();
    await expect(page.locator("text=Adjuster").first()).toBeVisible();
    await expect(page.locator("text=Location").first()).toBeVisible();
    await expect(page.locator("text=Description").first()).toBeVisible();
  });

  test("TC-UI-030: Expanded claim shows investigation timeline", async ({ page }) => {
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Timeline")).toBeVisible();
    await expect(page.locator("text=Claim Reported")).toBeVisible();
    await expect(page.locator("text=Adjuster Assigned")).toBeVisible();
  });

  test("TC-UI-031: Expanded claim shows documents with status", async ({ page }) => {
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Documents")).toBeVisible();
    await expect(page.locator("text=Incident Report.pdf")).toBeVisible();
  });

  test("TC-UI-032: Expanded claim shows action buttons", async ({ page }) => {
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Approve Claim")).toBeVisible();
    await expect(page.locator("text=Deny Claim")).toBeVisible();
    await expect(page.locator("text=Add Note")).toBeVisible();
  });

  test("TC-UI-033: Claim displays reserve and paid amounts", async ({ page }) => {
    await expect(page.locator("text=$750,000").first()).toBeVisible();
    await expect(page.locator("text=Reserve").first()).toBeVisible();
    await expect(page.locator("text=Paid").first()).toBeVisible();
  });

  test("TC-UI-034: Claim shows priority badges (critical, high, medium, low)", async ({ page }) => {
    await expect(page.locator("text=critical").first()).toBeVisible();
    await expect(page.locator("text=high").first()).toBeVisible();
  });

  test("TC-UI-035: Collapse expanded claim on second click", async ({ page }) => {
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Timeline")).toBeVisible();
    await page.locator("text=CLM-2024-00142").first().click();
    await expect(page.locator("text=Timeline")).not.toBeVisible();
  });
});
