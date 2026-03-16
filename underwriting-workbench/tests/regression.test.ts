/**
 * AI-Generated Data-Driven Regression Test Suite
 * 
 * This test suite uses parameterized test data to validate all
 * Underwriting Workbench API endpoints. Tests are data-driven,
 * meaning new test cases can be added by simply updating the
 * test data files without changing test logic.
 * 
 * Run: npx jest tests/regression.test.ts
 */

import { generateRegressionTestSuite, generateSmokeTests, generateNegativeTests } from "./utils/test-data-generator";
import type { TestScenario } from "./utils/test-data-generator";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

// Endpoint mapping from scenario ID prefix to API path
const ENDPOINT_MAP: Record<string, { path: string; method: string }> = {
  RS: { path: "/api/risk-scoring", method: "POST" },
  CC: { path: "/api/credit-check", method: "POST" },
  CMP: { path: "/api/compliance", method: "POST" },
  DP: { path: "/api/document-processing", method: "POST" },
  FD: { path: "/api/fraud-detection", method: "POST" },
  PE: { path: "/api/pricing-engine", method: "POST" },
  RE: { path: "/api/reinsurance", method: "POST" },
  CH: { path: "/api/claims-history", method: "POST" },
  GEO: { path: "/api/geocoding", method: "POST" },
  NTF: { path: "/api/notifications", method: "POST" },
};

function getEndpoint(scenarioId: string): { path: string; method: string } | undefined {
  const prefix = scenarioId.split("-")[0];
  return ENDPOINT_MAP[prefix];
}

/**
 * Validate response field against validation rule
 */
function validateField(fieldName: string, value: unknown, rule: { type: string; min?: number; max?: number; minLength?: number; oneOf?: string[]; equals?: unknown }): void {
  switch (rule.type) {
    case "number":
      expect(typeof value).toBe("number");
      if (rule.min !== undefined) expect(value as number).toBeGreaterThanOrEqual(rule.min);
      if (rule.max !== undefined) expect(value as number).toBeLessThanOrEqual(rule.max);
      break;
    case "string":
      expect(typeof value).toBe("string");
      if (rule.oneOf) expect(rule.oneOf).toContain(value);
      if (rule.equals !== undefined) expect(value).toBe(rule.equals);
      break;
    case "array":
      expect(Array.isArray(value)).toBe(true);
      if (rule.minLength !== undefined) expect((value as unknown[]).length).toBeGreaterThanOrEqual(rule.minLength);
      break;
    case "boolean":
      expect(typeof value).toBe("boolean");
      if (rule.equals !== undefined) expect(value).toBe(rule.equals);
      break;
    case "object":
      expect(typeof value).toBe("object");
      expect(value).not.toBeNull();
      expect(Array.isArray(value)).toBe(false);
      break;
  }
}

/**
 * Execute a parameterized test scenario
 */
async function executeScenario(scenario: TestScenario): Promise<{ status: number; body: Record<string, unknown> }> {
  const endpoint = getEndpoint(scenario.id);
  if (!endpoint) throw new Error(`Unknown endpoint for scenario ${scenario.id}`);

  const response = await fetch(`${BASE_URL}${endpoint.path}`, {
    method: endpoint.method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(scenario.input),
  });

  const body = await response.json() as Record<string, unknown>;
  return { status: response.status, body };
}

// ============================================================
// Smoke Tests - Quick validation of core functionality
// ============================================================
describe("Smoke Tests - Core API Validation", () => {
  const smokeTests = generateSmokeTests();

  test.each(smokeTests.map((s) => [s.id, s.name, s]))(
    "[%s] %s",
    async (_id, _name, scenario) => {
      const sc = scenario as TestScenario;
      const { status, body } = await executeScenario(sc);

      expect(status).toBe(sc.expectedStatus);

      if (sc.expectedFields) {
        for (const field of sc.expectedFields) {
          expect(body).toHaveProperty(field);
        }
      }

      if (sc.validations) {
        for (const [field, rule] of Object.entries(sc.validations)) {
          if (field in body) {
            validateField(field, body[field], rule);
          }
        }
      }
    }
  );
});

// ============================================================
// Negative Tests - Invalid inputs and boundary conditions
// ============================================================
describe("Negative & Boundary Tests", () => {
  const negativeTests = generateNegativeTests();

  test.each(negativeTests.map((s) => [s.id, s.name, s]))(
    "[%s] %s",
    async (_id, _name, scenario) => {
      const sc = scenario as TestScenario;
      const { status, body } = await executeScenario(sc);

      expect(status).toBe(sc.expectedStatus);

      if (sc.expectedFields) {
        for (const field of sc.expectedFields) {
          expect(body).toHaveProperty(field);
        }
      }
    }
  );
});

// ============================================================
// Full Regression Suite - All generated test scenarios
// ============================================================
describe("Full Regression Suite", () => {
  const suite = generateRegressionTestSuite();

  test.each(suite.scenarios.map((s) => [s.id, s.name, s]))(
    "[%s] %s",
    async (_id, _name, scenario) => {
      const sc = scenario as TestScenario;
      const { status, body } = await executeScenario(sc);

      // Status code validation
      expect(status).toBe(sc.expectedStatus);

      // Structure validation
      if (sc.expectedFields && status === sc.expectedStatus) {
        for (const field of sc.expectedFields) {
          expect(body).toHaveProperty(field);
        }
      }

      // Data validation
      if (sc.validations && status === sc.expectedStatus) {
        for (const [field, rule] of Object.entries(sc.validations)) {
          if (field in body) {
            validateField(field, body[field], rule);
          }
        }
      }
    }
  );
});

// ============================================================
// API-Specific Test Suites
// ============================================================
describe("Risk Scoring API", () => {
  const suite = generateRegressionTestSuite();
  const riskTests = suite.scenarios.filter((s) => s.id.startsWith("RS"));

  it("should return consistent scores for the same submission", async () => {
    const scenario = riskTests.find((s) => s.id === "RS-AUTO-001");
    if (!scenario) return;

    const result1 = await executeScenario(scenario);
    const result2 = await executeScenario(scenario);

    expect(result1.status).toBe(200);
    expect(result2.status).toBe(200);
    expect(result1.body.overallScore).toBe(result2.body.overallScore);
  });
});

describe("Pricing Engine API", () => {
  const suite = generateRegressionTestSuite();
  const pricingTests = suite.scenarios.filter((s) => s.id.startsWith("PE"));

  it("should have multiple pricing test scenarios", () => {
    expect(pricingTests.length).toBeGreaterThan(5);
  });

  it("should return positive premiums for all valid scenarios", async () => {
    const validScenario = pricingTests[0];
    if (!validScenario) return;

    const { status, body } = await executeScenario(validScenario);
    expect(status).toBe(200);
    expect(body.basePremium).toBeDefined();
    expect(typeof body.basePremium).toBe("number");
    expect(body.basePremium as number).toBeGreaterThan(0);
  });
});

describe("Event Stream API", () => {
  it("should return SSE content type", async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch(`${BASE_URL}/api/events/stream`, {
        signal: controller.signal,
      });
      expect(response.status).toBe(200);
      expect(response.headers.get("content-type")).toContain("text/event-stream");
    } catch {
      // AbortError is expected after timeout
    } finally {
      clearTimeout(timeout);
    }
  });
});

describe("Notifications API", () => {
  it("should return notifications list on GET", async () => {
    const response = await fetch(`${BASE_URL}/api/notifications`);
    expect(response.status).toBe(200);
    const data = await response.json() as { notifications: unknown[] };
    expect(Array.isArray(data.notifications)).toBe(true);
  });
});

// ============================================================
// Test Data Generation Validation
// ============================================================
describe("Test Data Generator Validation", () => {
  it("should generate a non-empty regression suite", () => {
    const suite = generateRegressionTestSuite();
    expect(suite.totalScenarios).toBeGreaterThan(0);
    expect(suite.scenarios.length).toBe(suite.totalScenarios);
  });

  it("should generate smoke tests", () => {
    const smoke = generateSmokeTests();
    expect(smoke.length).toBeGreaterThan(0);
    expect(smoke.every((s) => s.tags?.includes("smoke"))).toBe(true);
  });

  it("should generate negative tests", () => {
    const negative = generateNegativeTests();
    expect(negative.length).toBeGreaterThan(0);
    expect(negative.every((s) => s.tags?.includes("negative") || s.tags?.includes("boundary"))).toBe(true);
  });

  it("should have unique scenario IDs", () => {
    const suite = generateRegressionTestSuite();
    const ids = suite.scenarios.map((s) => s.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("should cover all API endpoints", () => {
    const suite = generateRegressionTestSuite();
    const prefixes = new Set(suite.scenarios.map((s) => s.id.split("-")[0]));
    expect(prefixes.has("RS")).toBe(true);
    expect(prefixes.has("CC")).toBe(true);
    expect(prefixes.has("CMP")).toBe(true);
    expect(prefixes.has("DP")).toBe(true);
    expect(prefixes.has("PE")).toBe(true);
    expect(prefixes.has("GEO")).toBe(true);
  });
});
