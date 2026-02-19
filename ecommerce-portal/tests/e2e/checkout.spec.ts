import { test, expect } from "@playwright/test";

test.describe("Checkout Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/checkout");
  });

  test("should display checkout title", async ({ page }) => {
    const title = page.locator('[data-testid="checkout-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Checkout");
  });

  test("should display shipping form fields", async ({ page }) => {
    await expect(page.locator('[data-testid="input-fullname"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-email"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-address"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-city"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-state"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-zip"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-country"]')).toBeVisible();
  });

  test("should display payment form fields", async ({ page }) => {
    await expect(page.locator('[data-testid="input-card"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-expiry"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-cvv"]')).toBeVisible();
  });

  test("should display order total", async ({ page }) => {
    const total = page.locator('[data-testid="checkout-total"]');
    await expect(total).toBeVisible();
  });

  test("should have place order button", async ({ page }) => {
    const placeOrderBtn = page.locator('[data-testid="place-order-btn"]');
    await expect(placeOrderBtn).toBeVisible();
    await expect(placeOrderBtn).toContainText("Place Order");
  });

  test("should complete checkout flow", async ({ page }) => {
    await page.fill('[data-testid="input-fullname"]', "John Doe");
    await page.fill('[data-testid="input-email"]', "john@example.com");
    await page.fill('[data-testid="input-address"]', "123 Main St");
    await page.fill('[data-testid="input-city"]', "New York");
    await page.fill('[data-testid="input-state"]', "NY");
    await page.fill('[data-testid="input-zip"]', "10001");
    await page.fill('[data-testid="input-country"]', "US");
    await page.fill('[data-testid="input-card"]', "4242424242424242");
    await page.fill('[data-testid="input-expiry"]', "12/28");
    await page.fill('[data-testid="input-cvv"]', "123");

    await page.click('[data-testid="place-order-btn"]');

    const success = page.locator('[data-testid="order-success"]');
    await expect(success).toBeVisible({ timeout: 10000 });
    await expect(success).toContainText("Order Placed Successfully");
  });
});
