import { test, expect } from "@playwright/test";

test.describe("Event Stream & Analytics Views - UI Regression", () => {
  test("TC-UI-095: Event Stream view loads correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Event Stream").click();
    await expect(page.locator("h2")).toContainText("Event Stream");
    await expect(page.locator("text=Real-time")).toBeVisible();
  });

  test("TC-UI-096: Event stream has connect/disconnect toggle", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Event Stream").click();
    await expect(page.locator("button:has-text('Pause Stream')").or(page.locator("button:has-text('Resume Stream')"))).toBeVisible();
  });

  test("TC-UI-097: Event stream has clear events button", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Event Stream").click();
    await expect(page.locator("button:has-text('Clear')")).toBeVisible();
  });

  test("TC-UI-098: Analytics view loads correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Analytics").click();
    await expect(page.locator("h2")).toContainText("Analytics");
  });

  test("TC-UI-099: Team view loads correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("nav >> text=Team").click();
    await expect(page.locator("h2")).toContainText("Team");
  });

  test("TC-UI-100: Settings view loads correctly", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    await page.locator("text=Settings").click();
    await expect(page.locator("h2")).toContainText("Settings");
  });
});
