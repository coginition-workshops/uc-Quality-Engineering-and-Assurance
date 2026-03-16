import { test, expect } from "@playwright/test";

test.describe("Customer 360 View - UI Regression", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Customer 360").click();
    await expect(page.locator("h2")).toContainText("Customer 360");
  });

  test("TC-UI-072: Customer 360 displays heading and description", async ({ page }) => {
    await expect(page.locator("text=Unified customer view with policy history, claims, and risk profile")).toBeVisible();
  });

  test("TC-UI-073: Customer search input is visible", async ({ page }) => {
    await expect(page.locator('input[placeholder*="Search customers"]')).toBeVisible();
  });

  test("TC-UI-074: Customer list shows 5 customer cards", async ({ page }) => {
    await expect(page.locator("text=TechFlow Solutions Inc.")).toBeVisible();
    await expect(page.locator("text=Greenfield Construction LLC")).toBeVisible();
    await expect(page.locator("text=Pacific Medical Group")).toBeVisible();
    await expect(page.locator("text=NorthStar Logistics")).toBeVisible();
    await expect(page.locator("text=Coastal Realty Partners")).toBeVisible();
  });

  test("TC-UI-075: Customer cards show risk score, policies, claims, LTV", async ({ page }) => {
    await expect(page.locator("text=Risk Score").first()).toBeVisible();
    await expect(page.locator("text=Policies").first()).toBeVisible();
    await expect(page.locator("text=Claims").first()).toBeVisible();
    await expect(page.locator("text=LTV").first()).toBeVisible();
  });

  test("TC-UI-076: Customer cards show segment badges", async ({ page }) => {
    await expect(page.locator("text=VIP").first()).toBeVisible();
    await expect(page.locator("text=High Risk").first()).toBeVisible();
    await expect(page.locator("text=Preferred").first()).toBeVisible();
  });

  test("TC-UI-077: Search filters customers by name", async ({ page }) => {
    await page.locator('input[placeholder*="Search customers"]').fill("TechFlow");
    await expect(page.locator("text=TechFlow Solutions Inc.")).toBeVisible();
    await expect(page.locator("text=Greenfield Construction LLC")).not.toBeVisible();
  });

  test("TC-UI-078: Click customer opens detailed view", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=Back to List")).toBeVisible();
    await expect(page.locator("text=Technology Services")).toBeVisible();
  });

  test("TC-UI-079: Customer detail shows contact information", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=risk@techflow.com")).toBeVisible();
    await expect(page.locator("text=(512) 555-0142")).toBeVisible();
    await expect(page.locator("text=Austin, TX")).toBeVisible();
  });

  test("TC-UI-080: Customer detail shows metric cards", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=Risk Score")).toBeVisible();
    await expect(page.locator("text=Credit Score")).toBeVisible();
    await expect(page.locator("text=Lifetime Value")).toBeVisible();
  });

  test("TC-UI-081: Customer detail has tabbed interface", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    const main = page.locator("main");
    await expect(main.locator("button", { hasText: "Overview" })).toBeVisible();
    await expect(main.locator("button", { hasText: "Policies" })).toBeVisible();
    await expect(main.locator("button", { hasText: "Claims" })).toBeVisible();
    await expect(main.locator("button", { hasText: "Interactions" })).toBeVisible();
    await expect(main.locator("button", { hasText: "Risk" })).toBeVisible();
  });

  test("TC-UI-082: Overview tab shows risk profile radar chart", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=Risk Profile")).toBeVisible();
  });

  test("TC-UI-083: Overview tab shows recent interactions", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=Recent Interactions")).toBeVisible();
  });

  test("TC-UI-084: Policies tab shows customer policies", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await page.locator("main").locator("button", { hasText: "Policies" }).click();
    await expect(page.locator("text=POL-2024-001")).toBeVisible();
  });

  test("TC-UI-085: Claims tab shows customer claims", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await page.locator("main").locator("button", { hasText: "Claims" }).click();
    await expect(page.locator("text=CLM-2024-00142")).toBeVisible();
  });

  test("TC-UI-086: Interactions tab shows timeline", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await page.locator("main").locator("button", { hasText: "Interactions" }).click();
    await expect(page.locator("text=Cyber breach claim follow-up")).toBeVisible();
  });

  test("TC-UI-087: Risk tab shows risk assessment details", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await page.locator("main").locator("button", { hasText: "Risk" }).click();
    await expect(page.locator("text=Risk Score Breakdown")).toBeVisible();
  });

  test("TC-UI-088: Back to List button returns to customer list", async ({ page }) => {
    await page.locator("text=TechFlow Solutions Inc.").first().click();
    await expect(page.locator("text=Back to List")).toBeVisible();
    await page.locator("text=Back to List").click();
    await expect(page.locator("text=Greenfield Construction LLC")).toBeVisible();
  });
});
