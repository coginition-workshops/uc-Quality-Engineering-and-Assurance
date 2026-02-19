import { test, expect } from "@playwright/test";

test.describe("Admin Dashboard", () => {
  test("should display dashboard title", async ({ page }) => {
    await page.goto("/admin");
    const title = page.locator('[data-testid="admin-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Testing Dashboard");
  });

  test("should display stats cards", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.locator('[data-testid="stat-total"]')).toBeVisible();
    await expect(page.locator('[data-testid="stat-passed"]')).toBeVisible();
    await expect(page.locator('[data-testid="stat-failed"]')).toBeVisible();
    await expect(page.locator('[data-testid="stat-rate"]')).toBeVisible();
  });

  test("should have run all tests button", async ({ page }) => {
    await page.goto("/admin");
    const runBtn = page.locator('[data-testid="run-all-tests-btn"]');
    await expect(runBtn).toBeVisible();
    await expect(runBtn).toContainText("Run All Tests");
  });

  test("should display agents overview page", async ({ page }) => {
    await page.goto("/admin/agents");
    const title = page.locator('[data-testid="agents-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Multi-Agent Testing System");
  });

  test("should display agent cards", async ({ page }) => {
    await page.goto("/admin/agents");
    const agent1 = page.locator('[data-testid="agent-card-1"]');
    const agent2 = page.locator('[data-testid="agent-card-2"]');
    const agent4 = page.locator('[data-testid="agent-card-4"]');
    await expect(agent1).toBeVisible();
    await expect(agent2).toBeVisible();
    await expect(agent4).toBeVisible();
  });

  test("should display Agent 1 page", async ({ page }) => {
    await page.goto("/admin/agents/agent-1");
    const title = page.locator('[data-testid="agent1-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Semantic Code Analysis");
  });

  test("should run Agent 1 code analysis", async ({ page }) => {
    await page.goto("/admin/agents/agent-1");
    await page.fill('[data-testid="agent1-query"]', "cart state management");
    await page.click('[data-testid="agent1-analyze-btn"]');
    await expect(page.locator("text=Analysis Results")).toBeVisible({ timeout: 10000 });
  });

  test("should display Agent 2 page", async ({ page }) => {
    await page.goto("/admin/agents/agent-2");
    const title = page.locator('[data-testid="agent2-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Intelligent Failure Diagnosis");
  });

  test("should run Agent 2 failure diagnosis", async ({ page }) => {
    await page.goto("/admin/agents/agent-2");
    await page.fill('[data-testid="agent2-errorlog"]', "TypeError: Cannot read properties of undefined");
    await page.click('[data-testid="agent2-diagnose-btn"]');
    await expect(page.locator("text=Diagnosis Report")).toBeVisible({ timeout: 10000 });
  });

  test("should display Agent 4 page", async ({ page }) => {
    await page.goto("/admin/agents/agent-4");
    const title = page.locator('[data-testid="agent4-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Test Case Generator");
  });

  test("should generate test cases from user story", async ({ page }) => {
    await page.goto("/admin/agents/agent-4");
    await page.click('[data-testid="load-sample-btn"]');
    await page.click('[data-testid="agent4-generate-btn"]');
    await expect(page.locator("text=Generated Test Cases")).toBeVisible({ timeout: 10000 });
  });

  test("should display test runs page", async ({ page }) => {
    await page.goto("/admin/test-runs");
    const title = page.locator('[data-testid="test-runs-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Test Run History");
  });

  test("should display lint history page", async ({ page }) => {
    await page.goto("/admin/lint-history");
    const title = page.locator('[data-testid="lint-history-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText("Lint Error History");
  });
});
