/**
 * AI-Generated Test Data Generator
 * 
 * Generates realistic, randomized test data for regression testing.
 * Uses boundary value analysis and equivalence partitioning to create
 * comprehensive test scenarios covering edge cases, valid inputs,
 * and invalid inputs.
 */

interface TestScenario {
  id: string;
  name: string;
  input: Record<string, unknown>;
  expectedStatus: number;
  expectedFields?: string[];
  validations?: Record<string, ValidationRule>;
  tags?: string[];
}

interface ValidationRule {
  type: string;
  min?: number;
  max?: number;
  minLength?: number;
  oneOf?: string[];
  equals?: unknown;
}

interface GeneratedTestSuite {
  suiteName: string;
  generatedAt: string;
  totalScenarios: number;
  scenarios: TestScenario[];
}

// Submission IDs used across mock data
const VALID_SUBMISSION_IDS = [
  "SUB-2024-001", "SUB-2024-002", "SUB-2024-003", "SUB-2024-004",
  "SUB-2024-005", "SUB-2024-006", "SUB-2024-007", "SUB-2024-008",
];

const STATES = ["TX", "CA", "FL", "IL", "NY", "MI"];
const DOCUMENT_TYPES = ["application", "financial_statement", "loss_run", "inspection_report", "certificate", "endorsement"];

/**
 * Generate boundary value test data for numeric fields
 */
function generateBoundaryValues(min: number, max: number): number[] {
  return [
    min,
    min + 1,
    Math.floor((min + max) / 2),
    max - 1,
    max,
  ];
}

/**
 * Generate random test data for risk scoring API
 */
function generateRiskScoringTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;

  // Valid cases - one per known submission
  for (const subId of VALID_SUBMISSION_IDS) {
    scenarios.push({
      id: `RS-AUTO-${String(counter++).padStart(3, "0")}`,
      name: `Risk scoring for ${subId}`,
      input: { submissionId: subId },
      expectedStatus: 200,
      expectedFields: ["submissionId", "overallScore", "factors", "recommendation", "assessedAt"],
      validations: {
        overallScore: { type: "number", min: 0, max: 100 },
        factors: { type: "array", minLength: 1 },
        recommendation: { type: "string", oneOf: ["approve", "decline", "refer", "request_more_info"] },
      },
      tags: ["smoke", "regression", "risk"],
    });
  }

  // Negative cases
  scenarios.push({
    id: `RS-AUTO-${String(counter++).padStart(3, "0")}`,
    name: "Missing submissionId",
    input: {},
    expectedStatus: 400,
    expectedFields: ["error"],
    tags: ["negative", "regression", "risk"],
  });

  scenarios.push({
    id: `RS-AUTO-${String(counter++).padStart(3, "0")}`,
    name: "Non-existent submission",
    input: { submissionId: "SUB-INVALID-999" },
    expectedStatus: 200,
    validations: {
      overallScore: { type: "number", min: 0, max: 100 },
    },
    tags: ["boundary", "regression", "risk"],
  });

  return scenarios;
}

/**
 * Generate credit check test scenarios with varied data
 */
function generateCreditCheckTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;

  for (const subId of VALID_SUBMISSION_IDS.slice(0, 4)) {
    scenarios.push({
      id: `CC-AUTO-${String(counter++).padStart(3, "0")}`,
      name: `Credit check for ${subId}`,
      input: { submissionId: subId },
      expectedStatus: 200,
      expectedFields: ["submissionId", "score", "rating", "delinquencies", "bankruptcies", "liens", "checkedAt"],
      validations: {
        score: { type: "number", min: 300, max: 850 },
        rating: { type: "string", oneOf: ["excellent", "good", "fair", "poor"] },
        delinquencies: { type: "number", min: 0 },
        bankruptcies: { type: "number", min: 0 },
        liens: { type: "number", min: 0 },
      },
      tags: ["smoke", "regression", "credit"],
    });
  }

  scenarios.push({
    id: `CC-AUTO-${String(counter++).padStart(3, "0")}`,
    name: "Missing submissionId",
    input: {},
    expectedStatus: 400,
    tags: ["negative", "regression", "credit"],
  });

  return scenarios;
}

/**
 * Generate compliance test data covering all states
 */
function generateComplianceTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;

  // Test each state
  for (const state of STATES) {
    scenarios.push({
      id: `CMP-AUTO-${String(counter++).padStart(3, "0")}`,
      name: `Compliance check - State: ${state}`,
      input: { submissionId: VALID_SUBMISSION_IDS[0], state },
      expectedStatus: 200,
      expectedFields: ["submissionId", "status", "checks", "checkedAt"],
      validations: {
        status: { type: "string", oneOf: ["passed", "failed", "review_required"] },
        checks: { type: "array", minLength: 5 },
      },
      tags: ["regression", "compliance", state.toLowerCase()],
    });
  }

  scenarios.push({
    id: `CMP-AUTO-${String(counter++).padStart(3, "0")}`,
    name: "Missing submissionId",
    input: { state: "TX" },
    expectedStatus: 400,
    tags: ["negative", "regression", "compliance"],
  });

  return scenarios;
}

/**
 * Generate document processing tests for all document types
 */
function generateDocumentProcessingTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;

  for (const docType of DOCUMENT_TYPES) {
    scenarios.push({
      id: `DP-AUTO-${String(counter++).padStart(3, "0")}`,
      name: `Process ${docType} document`,
      input: {
        submissionId: VALID_SUBMISSION_IDS[0],
        documentId: `doc-auto-${counter}`,
        documentType: docType,
      },
      expectedStatus: 200,
      expectedFields: ["documentId", "submissionId", "status", "classification", "extractedData", "confidence"],
      validations: {
        confidence: { type: "number", min: 0, max: 1 },
        ocrQuality: { type: "string", oneOf: ["high", "medium", "low"] },
        status: { type: "string", oneOf: ["processed", "failed", "partial"] },
      },
      tags: ["regression", "document", docType],
    });
  }

  scenarios.push({
    id: `DP-AUTO-${String(counter++).padStart(3, "0")}`,
    name: "Missing documentId",
    input: { submissionId: VALID_SUBMISSION_IDS[0] },
    expectedStatus: 400,
    tags: ["negative", "regression", "document"],
  });

  return scenarios;
}

/**
 * Generate pricing engine tests with boundary coverage amounts
 */
function generatePricingEngineTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;
  const coverageAmounts = generateBoundaryValues(100000, 50000000);
  const riskScores = generateBoundaryValues(0, 100);

  // Cross-product of coverage amounts and risk scores (sample)
  for (const coverage of coverageAmounts) {
    for (const risk of [riskScores[0], riskScores[2], riskScores[4]]) {
      scenarios.push({
        id: `PE-AUTO-${String(counter++).padStart(3, "0")}`,
        name: `Pricing - Coverage: $${coverage.toLocaleString()}, Risk: ${risk}`,
        input: {
          submissionId: VALID_SUBMISSION_IDS[0],
          riskScore: risk,
          coverageAmount: coverage,
        },
        expectedStatus: 200,
        expectedFields: ["submissionId", "basePremium", "adjustedPremium", "adjustments", "calculatedAt"],
        validations: {
          basePremium: { type: "number", min: 0 },
          adjustedPremium: { type: "number", min: 0 },
          adjustments: { type: "array", minLength: 1 },
        },
        tags: ["regression", "pricing", "boundary"],
      });
    }
  }

  return scenarios;
}

/**
 * Generate geocoding tests for all known states
 */
function generateGeocodingTests(): TestScenario[] {
  const scenarios: TestScenario[] = [];
  let counter = 1;

  for (const state of STATES) {
    scenarios.push({
      id: `GEO-AUTO-${String(counter++).padStart(3, "0")}`,
      name: `Geocoding - State: ${state}`,
      input: { submissionId: VALID_SUBMISSION_IDS[0], state },
      expectedStatus: 200,
      expectedFields: ["submissionId", "lat", "lng", "riskZone", "naturalDisasterRisk", "floodZone", "earthquakeZone"],
      validations: {
        lat: { type: "number", min: -90, max: 90 },
        lng: { type: "number", min: -180, max: 180 },
        naturalDisasterRisk: { type: "string", oneOf: ["low", "medium", "high"] },
        floodZone: { type: "boolean" },
        earthquakeZone: { type: "boolean" },
      },
      tags: ["regression", "geocoding", state.toLowerCase()],
    });
  }

  return scenarios;
}

/**
 * Master generator - produces a complete regression test suite
 */
export function generateRegressionTestSuite(): GeneratedTestSuite {
  const allScenarios = [
    ...generateRiskScoringTests(),
    ...generateCreditCheckTests(),
    ...generateComplianceTests(),
    ...generateDocumentProcessingTests(),
    ...generatePricingEngineTests(),
    ...generateGeocodingTests(),
  ];

  return {
    suiteName: "AI-Generated Regression Test Suite",
    generatedAt: new Date().toISOString(),
    totalScenarios: allScenarios.length,
    scenarios: allScenarios,
  };
}

/**
 * Generate test data filtered by tags
 */
export function generateTestsByTag(tag: string): TestScenario[] {
  const suite = generateRegressionTestSuite();
  return suite.scenarios.filter((s) => s.tags?.includes(tag));
}

/**
 * Generate only smoke test scenarios
 */
export function generateSmokeTests(): TestScenario[] {
  return generateTestsByTag("smoke");
}

/**
 * Generate only negative/boundary test scenarios
 */
export function generateNegativeTests(): TestScenario[] {
  const suite = generateRegressionTestSuite();
  return suite.scenarios.filter((s) => s.tags?.includes("negative") || s.tags?.includes("boundary"));
}

export type { TestScenario, ValidationRule, GeneratedTestSuite };
