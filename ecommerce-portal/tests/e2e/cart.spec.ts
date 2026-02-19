import { test, expect } from "@playwright/test";

test.describe("Cart Page", () => {
  test("should show empty cart message when no items", async ({ page }) => {
    await page.goto("/cart");
    const emptyTitle = page.locator('[data-testid="empty-cart-title"]');
    await expect(emptyTitle).toBeVisible();
    await expect(emptyTitle).toContainText("Your Cart is Empty");
  });

  test("should display cart items after adding products", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    const cartTitle = page.locator('[data-testid="cart-title"]');
    await expect(cartTitle).toBeVisible();
    await expect(cartTitle).toContainText("Shopping Cart");
  });

  test("should show correct item in cart", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    const cartItem = page.locator('[data-testid="cart-item-1"]');
    await expect(cartItem).toBeVisible();
  });

  test("should update quantity", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    await page.click('[data-testid="increase-qty-1"]');
    const qty = page.locator('[data-testid="qty-1"]');
    await expect(qty).toContainText("2");
  });

  test("should remove item from cart", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    await page.click('[data-testid="remove-item-1"]');
    const emptyTitle = page.locator('[data-testid="empty-cart-title"]');
    await expect(emptyTitle).toBeVisible();
  });

  test("should display order summary with total", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    const subtotal = page.locator('[data-testid="subtotal"]');
    await expect(subtotal).toBeVisible();
  });

  test("should have checkout button", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    const checkoutBtn = page.locator('[data-testid="checkout-btn"]');
    await expect(checkoutBtn).toBeVisible();
  });

  test("should clear cart", async ({ page }) => {
    await page.goto("/products");
    await page.click('[data-testid="add-to-cart-1"]');
    await page.goto("/cart");
    await page.click('[data-testid="clear-cart-btn"]');
    const emptyTitle = page.locator('[data-testid="empty-cart-title"]');
    await expect(emptyTitle).toBeVisible();
  });
});
