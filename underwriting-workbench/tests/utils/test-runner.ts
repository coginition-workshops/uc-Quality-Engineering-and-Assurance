/**
 * AI-Generated Data-Driven Regression Test Runner
 * 
 * Executes parameterized test scenarios against the Underwriting Workbench APIs.
 * Supports validation of response structure, field types, value ranges,
 * and generates comprehensive test reports.
 */

import type { TestScenario, ValidationRule } from "./test-data-generator";

interface TestResult {
  scenarioId: string;
  scenarioName: string;
  passed: boolean;
  duration: number;
  httpStatus: number;
  errors: string[];
  response?: Record<string, unknown>;
}

interface TestReport {
  suiteName: string;
  runAt: string;
  baseUrl: string;
  totalTests: number;
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  results: TestResult[];
  summary: {
    passRate: string;
    avgDuration: string;
    failedScenarios: string[];
    commonErrors: Record<string, number>;
  };
}

/**
 * Validate a single field against its validation rule
 */
function validateField(
  fieldName: string,
  value: unknown,
  rule: ValidationRule
): string[] {
  const errors: string[] = [];

  // Type check
  if (rule.type === "number") {
    if (typeof value !== "number") {
      errors.push(`${fieldName}: expected number, got ${typeof value}`);
      return errors;
    }
    if (rule.min !== undefined && value < rule.min) {
      errors.push(`${fieldName}: value ${value} is below minimum ${rule.min}`);
    }
    if (rule.max !== undefined && value > rule.max) {
      errors.push(`${fieldName}: value ${value} exceeds maximum ${rule.max}`);
    }
  } else if (rule.type === "string") {
    if (typeof value !== "string") {
      errors.push(`${fieldName}: expected string, got ${typeof value}`);
      return errors;
    }
    if (rule.oneOf && !rule.oneOf.includes(value)) {
      errors.push(`${fieldName}: value "${value}" not in allowed set [${rule.oneOf.join(", ")}]`);
    }
    if (rule.equals !== undefined && value !== rule.equals) {
      errors.push(`${fieldName}: expected "${String(rule.equals)}", got "${value}"`);
    }
  } else if (rule.type === "array") {
    if (!Array.isArray(value)) {
      errors.push(`${fieldName}: expected array, got ${typeof value}`);
      return errors;
    }
    if (rule.minLength !== undefined && value.length < rule.minLength) {
      errors.push(`${fieldName}: array length ${value.length} is below minimum ${rule.minLength}`);
    }
  } else if (rule.type === "boolean") {
    if (typeof value !== "boolean") {
      errors.push(`${fieldName}: expected boolean, got ${typeof value}`);
    }
    if (rule.equals !== undefined && value !== rule.equals) {
      errors.push(`${fieldName}: expected ${String(rule.equals)}, got ${String(value)}`);
    }
  } else if (rule.type === "object") {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      errors.push(`${fieldName}: expected object, got ${typeof value}`);
    }
  }

  return errors;
}

/**
 * Execute a single test scenario against the API
 */
async function executeScenario(
  scenario: TestScenario,
  baseUrl: string,
  endpointMap: Record<string, string>
): Promise<TestResult> {
  const startTime = Date.now();
  const errors: string[] = [];
  let httpStatus = 0;
  let responseData: Record<string, unknown> | undefined;

  // Determine endpoint from scenario ID prefix
  const prefix = scenario.id.split("-")[0];
  const endpointLookup: Record<string, string> = {
    RS: endpointMap.riskScoring || "/api/risk-scoring",
    CC: endpointMap.creditCheck || "/api/credit-check",
    CMP: endpointMap.compliance || "/api/compliance",
    DP: endpointMap.documentProcessing || "/api/document-processing",
    FD: endpointMap.fraudDetection || "/api/fraud-detection",
    PE: endpointMap.pricingEngine || "/api/pricing-engine",
    RE: endpointMap.reinsurance || "/api/reinsurance",
    CH: endpointMap.claimsHistory || "/api/claims-history",
    GEO: endpointMap.geocoding || "/api/geocoding",
    NTF: endpointMap.notifications || "/api/notifications",
  };

  const endpoint = endpointLookup[prefix];
  if (!endpoint) {
    return {
      scenarioId: scenario.id,
      scenarioName: scenario.name,
      passed: false,
      duration: Date.now() - startTime,
      httpStatus: 0,
      errors: [`Unknown endpoint prefix: ${prefix}`],
    };
  }

  try {
    const url = `${baseUrl}${endpoint}`;
    const method = Object.keys(scenario.input).length === 0 && scenario.expectedStatus === 400 ? "POST" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(scenario.input),
    });

    httpStatus = response.status;
    responseData = await response.json() as Record<string, unknown>;

    // Check expected status
    if (httpStatus !== scenario.expectedStatus) {
      errors.push(`Expected status ${scenario.expectedStatus}, got ${httpStatus}`);
    }

    // Check expected fields exist
    if (scenario.expectedFields && httpStatus === scenario.expectedStatus) {
      for (const field of scenario.expectedFields) {
        if (!(field in responseData)) {
          errors.push(`Missing expected field: ${field}`);
        }
      }
    }

    // Run validations
    if (scenario.validations && httpStatus === scenario.expectedStatus) {
      for (const [field, rule] of Object.entries(scenario.validations)) {
        if (field in responseData) {
          const fieldErrors = validateField(field, responseData[field], rule);
          errors.push(...fieldErrors);
        }
      }
    }
  } catch (err) {
    errors.push(`Request failed: ${err instanceof Error ? err.message : String(err)}`);
  }

  return {
    scenarioId: scenario.id,
    scenarioName: scenario.name,
    passed: errors.length === 0,
    duration: Date.now() - startTime,
    httpStatus,
    errors,
    response: responseData,
  };
}

/**
 * Run a full regression test suite
 */
export async function runRegressionTests(
  scenarios: TestScenario[],
  baseUrl: string,
  options: {
    parallel?: boolean;
    maxConcurrency?: number;
    endpointMap?: Record<string, string>;
    onProgress?: (completed: number, total: number) => void;
  } = {}
): Promise<TestReport> {
  const { endpointMap = {}, onProgress } = options;
  const startTime = Date.now();
  const results: TestResult[] = [];

  // Execute sequentially for predictable results
  for (let i = 0; i < scenarios.length; i++) {
    const result = await executeScenario(scenarios[i], baseUrl, endpointMap);
    results.push(result);
    onProgress?.(i + 1, scenarios.length);
  }

  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;
  const totalDuration = Date.now() - startTime;

  // Aggregate common errors
  const commonErrors: Record<string, number> = {};
  for (const result of results) {
    for (const error of result.errors) {
      const errorKey = error.replace(/\d+/g, "N").replace(/"[^"]*"/g, '"..."');
      commonErrors[errorKey] = (commonErrors[errorKey] || 0) + 1;
    }
  }

  return {
    suiteName: "AI-Generated Regression Test Suite",
    runAt: new Date().toISOString(),
    baseUrl,
    totalTests: scenarios.length,
    passed,
    failed,
    skipped: 0,
    duration: totalDuration,
    results,
    summary: {
      passRate: `${((passed / scenarios.length) * 100).toFixed(1)}%`,
      avgDuration: `${(totalDuration / scenarios.length).toFixed(0)}ms`,
      failedScenarios: results.filter((r) => !r.passed).map((r) => r.scenarioId),
      commonErrors,
    },
  };
}

/**
 * Format test report for console output
 */
export function formatReport(report: TestReport): string {
  const lines: string[] = [];
  lines.push("=".repeat(70));
  lines.push(`  ${report.suiteName}`);
  lines.push(`  Run at: ${report.runAt}`);
  lines.push(`  Base URL: ${report.baseUrl}`);
  lines.push("=".repeat(70));
  lines.push("");
  lines.push(`  Total: ${report.totalTests} | Passed: ${report.passed} | Failed: ${report.failed} | Skipped: ${report.skipped}`);
  lines.push(`  Pass Rate: ${report.summary.passRate} | Avg Duration: ${report.summary.avgDuration}`);
  lines.push(`  Total Duration: ${report.duration}ms`);
  lines.push("");

  if (report.failed > 0) {
    lines.push("-".repeat(70));
    lines.push("  FAILED SCENARIOS:");
    lines.push("-".repeat(70));
    for (const result of report.results.filter((r) => !r.passed)) {
      lines.push(`  [FAIL] ${result.scenarioId} - ${result.scenarioName}`);
      for (const error of result.errors) {
        lines.push(`         > ${error}`);
      }
    }
    lines.push("");
  }

  if (Object.keys(report.summary.commonErrors).length > 0) {
    lines.push("-".repeat(70));
    lines.push("  COMMON ERROR PATTERNS:");
    lines.push("-".repeat(70));
    for (const [pattern, count] of Object.entries(report.summary.commonErrors).sort((a, b) => b[1] - a[1])) {
      lines.push(`  (${count}x) ${pattern}`);
    }
  }

  lines.push("");
  lines.push("=".repeat(70));
  return lines.join("\n");
}

export type { TestResult, TestReport };
