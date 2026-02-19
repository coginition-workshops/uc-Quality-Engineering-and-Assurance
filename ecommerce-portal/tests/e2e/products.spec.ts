import { test, expect } from "@playwright/test";

test.describe("Products Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/products");
  });

  test("should display products page title", async ({ page }) => {
    const title = page.locator('[data-testid="products-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("All Products");
  });

  test("should display product cards", async ({ page }) => {
    const productCards = page.locator('[data-testid^="product-card-"]');
    const count = await productCards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("should display search input", async ({ page }) => {
    const searchInput = page.locator('[data-testid="search-input"]');
    await expect(searchInput).toBeVisible();
  });

  test("should filter products by search query", async ({ page }) => {
    const searchInput = page.locator('[data-testid="search-input"]');
    await searchInput.fill("headphones");
    const productCount = page.locator('[data-testid="product-count"]');
    await expect(productCount).toContainText("1 product");
  });

  test("should filter products by category", async ({ page }) => {
    const categoryFilter = page.locator('[data-testid="category-filter"]');
    await categoryFilter.selectOption("Electronics");
    const productCount = page.locator('[data-testid="product-count"]');
    await expect(productCount).toContainText("4 products");
  });

  test("should sort products by price low to high", async ({ page }) => {
    const sortSelect = page.locator('[data-testid="sort-select"]');
    await sortSelect.selectOption("price-low");
    const firstCard = page.locator('[data-testid^="product-card-"]').first();
    await expect(firstCard).toBeVisible();
  });

  test("should display product count", async ({ page }) => {
    const productCount = page.locator('[data-testid="product-count"]');
    await expect(productCount).toContainText("12 products");
  });

  test("should navigate to product detail on click", async ({ page }) => {
    await page.locator('[data-testid="product-card-1"] a').first().click();
    await expect(page).toHaveURL(/\/products\/1/);
  });

  test("should add product to cart", async ({ page }) => {
    await page.click('[data-testid="add-to-cart-1"]');
    const cartCount = page.locator('[data-testid="cart-count"]');
    await expect(cartCount).toContainText("1");
  });
});
