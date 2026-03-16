import { test, expect } from "@playwright/test";

const BASE_URL = "http://localhost:3000";

test.describe("API Regression Tests - All 14 API Routes", () => {

  // === Risk Scoring API ===
  test("TC-API-001: GET /api/risk-scoring without submissionId returns 400", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/risk-scoring`);
    expect(res.status()).toBe(400);
  });

  test("TC-API-002: POST /api/risk-scoring with valid submission ID", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/risk-scoring`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("overallScore");
    expect(body).toHaveProperty("factors");
    expect(body).toHaveProperty("recommendation");
  });

  test("TC-API-003: POST /api/risk-scoring without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/risk-scoring`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Credit Check API ===
  test("TC-API-004: POST /api/credit-check with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/credit-check`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("score");
    expect(body).toHaveProperty("rating");
    expect(body).toHaveProperty("submissionId");
  });

  test("TC-API-005: POST /api/credit-check without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/credit-check`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Compliance API ===
  test("TC-API-006: POST /api/compliance with valid submission ID", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/compliance`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("status");
    expect(body).toHaveProperty("checks");
    expect(Array.isArray(body.checks)).toBeTruthy();
  });

  test("TC-API-007: POST /api/compliance without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/compliance`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Document Processing API ===
  test("TC-API-008: POST /api/document-processing with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/document-processing`, {
      data: { submissionId: "SUB-2024-001", documentId: "DOC-001", documentType: "application" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("status");
    expect(body).toHaveProperty("extractedData");
    expect(body).toHaveProperty("confidence");
  });

  test("TC-API-009: POST /api/document-processing without required fields returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/document-processing`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Fraud Detection API ===
  test("TC-API-010: POST /api/fraud-detection with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/fraud-detection`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("riskLevel");
    expect(body).toHaveProperty("indicators");
    expect(body).toHaveProperty("score");
  });

  test("TC-API-011: POST /api/fraud-detection without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/fraud-detection`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Pricing Engine API ===
  test("TC-API-012: POST /api/pricing-engine with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/pricing-engine`, {
      data: { submissionId: "SUB-2024-001", coverageAmount: 1000000 },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("basePremium");
    expect(body).toHaveProperty("adjustedPremium");
    expect(body).toHaveProperty("adjustments");
  });

  test("TC-API-013: POST /api/pricing-engine without required fields returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/pricing-engine`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Reinsurance API ===
  test("TC-API-014: POST /api/reinsurance with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/reinsurance`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("totalCeded");
    expect(body).toHaveProperty("netRetention");
    expect(body).toHaveProperty("treaties");
  });

  test("TC-API-015: POST /api/reinsurance without required fields returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/reinsurance`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Claims History API ===
  test("TC-API-016: POST /api/claims-history with valid data", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-history`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("claims");
    expect(body).toHaveProperty("totalClaims");
    expect(body).toHaveProperty("submissionId");
  });

  test("TC-API-017: POST /api/claims-history without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-history`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Geocoding API ===
  test("TC-API-018: POST /api/geocoding with valid submission", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/geocoding`, {
      data: { submissionId: "SUB-2024-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("lat");
    expect(body).toHaveProperty("lng");
    expect(body).toHaveProperty("riskZone");
    expect(body).toHaveProperty("naturalDisasterRisk");
  });

  test("TC-API-019: POST /api/geocoding without submissionId returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/geocoding`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  // === Notifications API ===
  test("TC-API-020: GET /api/notifications returns notifications list", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/notifications`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("notifications");
    expect(Array.isArray(body.notifications)).toBeTruthy();
    expect(body).toHaveProperty("total");
    expect(body).toHaveProperty("unread");
  });

  // === Events Stream API ===
  test("TC-API-021: GET /api/events/stream returns SSE response", async ({ page }) => {
    const responsePromise = page.waitForResponse((resp) =>
      resp.url().includes("/api/events/stream") && resp.status() === 200
    );
    await page.goto(`${BASE_URL}/api/events/stream`, { waitUntil: "commit" });
    const response = await responsePromise;
    expect(response.status()).toBe(200);
    const contentType = response.headers()["content-type"];
    expect(contentType).toContain("text/event-stream");
  });

  // === Claims Management API (new) ===
  test("TC-API-022: GET /api/claims-management returns claims and summary", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/claims-management`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("claims");
    expect(body).toHaveProperty("summary");
    expect(Array.isArray(body.claims)).toBeTruthy();
    expect(body.claims.length).toBe(6);
  });

  test("TC-API-023: POST /api/claims-management get_claim action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: { action: "get_claim", claimId: "clm-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("id");
  });

  test("TC-API-024: POST /api/claims-management update_status action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: { action: "update_status", claimId: "clm-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-025: POST /api/claims-management assign_adjuster action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: { action: "assign_adjuster", claimId: "clm-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-026: POST /api/claims-management without action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  test("TC-API-027: POST /api/claims-management unknown action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: { action: "invalid_action" },
    });
    expect(res.status()).toBe(400);
  });

  // === Policy Queue API (new) ===
  test("TC-API-028: GET /api/policy-queue returns queue and summary", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/policy-queue`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("queue");
    expect(body).toHaveProperty("summary");
    expect(Array.isArray(body.queue)).toBeTruthy();
    expect(body.queue.length).toBe(6);
  });

  test("TC-API-029: POST /api/policy-queue escalate action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: { action: "escalate", itemId: "PQ-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-030: POST /api/policy-queue bind action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: { action: "bind", itemId: "PQ-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-031: POST /api/policy-queue reassign action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: { action: "reassign", itemId: "PQ-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-032: POST /api/policy-queue start_review action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: { action: "start_review", itemId: "PQ-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBeTruthy();
  });

  test("TC-API-033: POST /api/policy-queue without action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  test("TC-API-034: POST /api/policy-queue unknown action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/policy-queue`, {
      data: { action: "unknown" },
    });
    expect(res.status()).toBe(400);
  });

  // === Customer 360 API (new) ===
  test("TC-API-035: GET /api/customer-360 returns customers list", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/customer-360`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("customers");
    expect(Array.isArray(body.customers)).toBeTruthy();
    expect(body.customers.length).toBe(5);
  });

  test("TC-API-036: POST /api/customer-360 get_customer action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/customer-360`, {
      data: { action: "get_customer", customerId: "cust-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("id");
    expect(body).toHaveProperty("name");
  });

  test("TC-API-037: POST /api/customer-360 get_risk_profile action", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/customer-360`, {
      data: { action: "get_risk_profile", customerId: "cust-001" },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty("overallScore");
  });

  test("TC-API-038: POST /api/customer-360 without action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/customer-360`, {
      data: {},
    });
    expect(res.status()).toBe(400);
  });

  test("TC-API-039: POST /api/customer-360 unknown action returns 400", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/customer-360`, {
      data: { action: "unknown" },
    });
    expect(res.status()).toBe(400);
  });

  // === Boundary & Edge Cases ===
  test("TC-API-040: POST /api/risk-scoring with empty string submissionId", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/risk-scoring`, {
      data: { submissionId: "" },
    });
    expect(res.status()).toBe(400);
  });

  test("TC-API-041: POST /api/claims-management get_claim with non-existent ID", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/claims-management`, {
      data: { action: "get_claim", claimId: "NON-EXISTENT" },
    });
    expect(res.status()).toBe(404);
  });

  test("TC-API-042: POST /api/customer-360 get_customer with non-existent ID", async ({ request }) => {
    const res = await request.post(`${BASE_URL}/api/customer-360`, {
      data: { action: "get_customer", customerId: "NON-EXISTENT" },
    });
    expect(res.status()).toBe(404);
  });

  test("TC-API-043: GET /api/claims-management response structure validation", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/claims-management`);
    const body = await res.json();
    expect(body.summary).toHaveProperty("totalClaims");
    expect(body.summary).toHaveProperty("openClaims");
    expect(body.summary).toHaveProperty("settledThisMonth");
    expect(body.summary).toHaveProperty("totalReserves");
  });

  test("TC-API-044: GET /api/policy-queue response structure validation", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/policy-queue`);
    const body = await res.json();
    expect(body.summary).toHaveProperty("totalInQueue");
    expect(body.summary).toHaveProperty("inProgress");
    expect(body.summary).toHaveProperty("slaBreached");
    expect(body.summary).toHaveProperty("readyToBind");
  });

  test("TC-API-045: GET /api/customer-360 response structure validation", async ({ request }) => {
    const res = await request.get(`${BASE_URL}/api/customer-360`);
    const body = await res.json();
    const customer = body.customers[0];
    expect(customer).toHaveProperty("id");
    expect(customer).toHaveProperty("name");
    expect(customer).toHaveProperty("segment");
    expect(customer).toHaveProperty("riskProfile");
    expect(customer).toHaveProperty("policies");
    expect(customer).toHaveProperty("interactions");
  });
});
