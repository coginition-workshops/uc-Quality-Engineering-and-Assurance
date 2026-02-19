import { test, expect } from "@playwright/test";

test.describe("Product Detail Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/products/1");
  });

  test("should display product name", async ({ page }) => {
    const name = page.locator('[data-testid="product-name"]');
    await expect(name).toBeVisible();
    await expect(name).toContainText("Wireless Bluetooth Headphones");
  });

  test("should display product price", async ({ page }) => {
    const price = page.locator('[data-testid="product-price"]');
    await expect(price).toBeVisible();
    await expect(price).toContainText("$79.99");
  });

  test("should display stock status", async ({ page }) => {
    const stock = page.locator('[data-testid="stock-status"]');
    await expect(stock).toBeVisible();
    await expect(stock).toContainText("In Stock");
  });

  test("should display Add to Cart button", async ({ page }) => {
    const addBtn = page.locator('[data-testid="add-to-cart-btn"]');
    await expect(addBtn).toBeVisible();
    await expect(addBtn).toContainText("Add to Cart");
  });

  test("should add product to cart on button click", async ({ page }) => {
    await page.click('[data-testid="add-to-cart-btn"]');
    const cartCount = page.locator('[data-testid="cart-count"]');
    await expect(cartCount).toContainText("1");
  });

  test("should have back to products link", async ({ page }) => {
    const backLink = page.locator('a[href="/products"]');
    await expect(backLink).toBeVisible();
  });

  test("should show 404 for invalid product", async ({ page }) => {
    await page.goto("/products/99999");
    await expect(page.locator("text=Product Not Found")).toBeVisible();
  });
});
