import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display hero section with title", async ({ page }) => {
    const heroTitle = page.locator('[data-testid="hero-title"]');
    await expect(heroTitle).toBeVisible();
    await expect(heroTitle).toContainText("Welcome to ShopHub");
  });

  test("should display Shop Now button", async ({ page }) => {
    const shopNowBtn = page.locator('[data-testid="shop-now-btn"]');
    await expect(shopNowBtn).toBeVisible();
    await expect(shopNowBtn).toHaveAttribute("href", "/products");
  });

  test("should display featured products section", async ({ page }) => {
    const featuredTitle = page.locator('[data-testid="featured-title"]');
    await expect(featuredTitle).toBeVisible();
    await expect(featuredTitle).toContainText("Featured Products");
  });

  test("should display featured product cards", async ({ page }) => {
    const featuredProducts = page.locator('[data-testid^="featured-product-"]');
    await expect(featuredProducts).toHaveCount(4);
  });

  test("should navigate to products page from Shop Now button", async ({ page }) => {
    await page.click('[data-testid="shop-now-btn"]');
    await expect(page).toHaveURL("/products");
  });

  test("should have navigation links in header", async ({ page }) => {
    await expect(page.locator('a[href="/"]')).toBeVisible();
    await expect(page.locator('a[href="/products"]')).toBeVisible();
    await expect(page.locator('a[href="/admin"]')).toBeVisible();
  });

  test("should display cart icon in header", async ({ page }) => {
    const cartLink = page.locator('[data-testid="cart-link"]');
    await expect(cartLink).toBeVisible();
  });

  test("should display footer", async ({ page }) => {
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(footer).toContainText("ShopHub");
  });
});
