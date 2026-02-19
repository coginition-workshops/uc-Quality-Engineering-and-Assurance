import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  test.describe("Login Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/login");
    });

    test("should display login form", async ({ page }) => {
      const title = page.locator('[data-testid="login-title"]');
      await expect(title).toBeVisible();
      await expect(title).toContainText("Sign In");
    });

    test("should display email and password fields", async ({ page }) => {
      await expect(page.locator('[data-testid="login-email"]')).toBeVisible();
      await expect(page.locator('[data-testid="login-password"]')).toBeVisible();
    });

    test("should display submit button", async ({ page }) => {
      const submitBtn = page.locator('[data-testid="login-submit"]');
      await expect(submitBtn).toBeVisible();
      await expect(submitBtn).toContainText("Sign In");
    });

    test("should show error for invalid credentials", async ({ page }) => {
      await page.fill('[data-testid="login-email"]', "wrong@email.com");
      await page.fill('[data-testid="login-password"]', "wrongpassword");
      await page.click('[data-testid="login-submit"]');
      const error = page.locator('[data-testid="login-error"]');
      await expect(error).toBeVisible({ timeout: 5000 });
    });

    test("should have link to register page", async ({ page }) => {
      const registerLink = page.locator('a[href="/register"]');
      await expect(registerLink).toBeVisible();
    });
  });

  test.describe("Register Page", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/register");
    });

    test("should display registration form", async ({ page }) => {
      const title = page.locator('[data-testid="register-title"]');
      await expect(title).toBeVisible();
      await expect(title).toContainText("Create Account");
    });

    test("should display all registration fields", async ({ page }) => {
      await expect(page.locator('[data-testid="register-name"]')).toBeVisible();
      await expect(page.locator('[data-testid="register-email"]')).toBeVisible();
      await expect(page.locator('[data-testid="register-password"]')).toBeVisible();
      await expect(page.locator('[data-testid="register-confirm-password"]')).toBeVisible();
    });

    test("should show error for mismatched passwords", async ({ page }) => {
      await page.fill('[data-testid="register-name"]', "Test User");
      await page.fill('[data-testid="register-email"]', "test@example.com");
      await page.fill('[data-testid="register-password"]', "password123");
      await page.fill('[data-testid="register-confirm-password"]', "different123");
      await page.click('[data-testid="register-submit"]');
      const error = page.locator('[data-testid="register-error"]');
      await expect(error).toBeVisible();
      await expect(error).toContainText("Passwords do not match");
    });

    test("should have link to login page", async ({ page }) => {
      const loginLink = page.locator('a[href="/login"]');
      await expect(loginLink).toBeVisible();
    });
  });
});
