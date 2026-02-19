import { test, expect } from "@playwright/test";

test.describe("API Routes", () => {
  test("GET /api/products should return products", async ({ request }) => {
    const response = await request.get("/api/products");
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.products).toBeDefined();
    expect(data.products.length).toBeGreaterThan(0);
    expect(data.total).toBeGreaterThan(0);
  });

  test("GET /api/products with category filter", async ({ request }) => {
    const response = await request.get("/api/products?category=Electronics");
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.products.every((p: { category: string }) => p.category === "Electronics")).toBeTruthy();
  });

  test("GET /api/products with search query", async ({ request }) => {
    const response = await request.get("/api/products?search=headphones");
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.products.length).toBe(1);
  });

  test("GET /api/products/:id should return single product", async ({ request }) => {
    const response = await request.get("/api/products/1");
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.id).toBe("1");
    expect(data.name).toBeDefined();
  });

  test("GET /api/products/:id should return 404 for invalid id", async ({ request }) => {
    const response = await request.get("/api/products/99999");
    expect(response.status()).toBe(404);
  });

  test("POST /api/auth/login should reject invalid credentials", async ({ request }) => {
    const response = await request.post("/api/auth/login", {
      data: { email: "wrong@example.com", password: "wrong" },
    });
    expect(response.status()).toBe(401);
  });

  test("POST /api/auth/login should accept valid credentials", async ({ request }) => {
    const response = await request.post("/api/auth/login", {
      data: { email: "demo@shophub.com", password: "password123" },
    });
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.user).toBeDefined();
  });

  test("POST /api/auth/register should register new user", async ({ request }) => {
    const response = await request.post("/api/auth/register", {
      data: { name: "Test User", email: `test${Date.now()}@example.com`, password: "password123" },
    });
    expect(response.status()).toBe(201);
  });

  test("POST /api/auth/register should reject short password", async ({ request }) => {
    const response = await request.post("/api/auth/register", {
      data: { name: "Test", email: "test@example.com", password: "123" },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /api/orders should create an order", async ({ request }) => {
    const response = await request.post("/api/orders", {
      data: {
        items: [{ productId: "1", quantity: 2 }],
        total: 159.98,
        shippingAddress: { fullName: "John", address: "123 St", city: "NYC", state: "NY", zipCode: "10001", country: "US" },
      },
    });
    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data.order.id).toBeDefined();
  });

  test("POST /api/agents/code-analysis should return results", async ({ request }) => {
    const response = await request.post("/api/agents/code-analysis", {
      data: { query: "cart state management" },
    });
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.agent).toContain("Code Analysis");
    expect(data.results).toBeDefined();
  });

  test("POST /api/agents/failure-diagnosis should return diagnosis", async ({ request }) => {
    const response = await request.post("/api/agents/failure-diagnosis", {
      data: { errorLog: "TypeError: Cannot read properties of undefined", testName: "sample test" },
    });
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.diagnosis).toBeDefined();
    expect(data.suggestions).toBeDefined();
  });

  test("POST /api/agents/test-generation should generate test cases", async ({ request }) => {
    const response = await request.post("/api/agents/test-generation", {
      data: {
        title: "Add to cart",
        description: "User can add products to shopping cart",
        acceptanceCriteria: ["Cart shows updated count", "User can view cart"],
      },
    });
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.testCases.length).toBeGreaterThan(0);
  });

  test("POST /api/agents/jira-push should prepare Jira issues", async ({ request }) => {
    const response = await request.post("/api/agents/jira-push", {
      data: {
        testCases: [
          { id: "TC-1", title: "Test case 1", steps: ["Step 1"], expectedResult: "Pass", priority: "high", userStoryId: "US-1" },
        ],
        projectKey: "ECOM",
      },
    });
    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data.pushedIssues.length).toBe(1);
  });
});
