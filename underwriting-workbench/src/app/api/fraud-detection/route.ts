import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { FraudDetectionResult, FraudIndicator } from "@/types";

// API 5: Fraud Detection Service (Asynchronous)
// ML-based fraud detection analyzing multiple data points

const FRAUD_INDICATOR_TYPES: { type: string; description: string }[] = [
  { type: "identity_mismatch", description: "Discrepancy between applicant identity documents" },
  { type: "address_anomaly", description: "Business address associated with multiple recent applications" },
  { type: "financial_inconsistency", description: "Reported financials inconsistent with industry benchmarks" },
  { type: "claims_pattern", description: "Unusual claims pattern detected across related entities" },
  { type: "velocity_check", description: "Multiple applications submitted in short timeframe" },
  { type: "watchlist_match", description: "Partial match found on industry watchlist database" },
  { type: "shell_company", description: "Business entity shows characteristics of shell company" },
  { type: "inflated_values", description: "Property or asset values significantly above market rates" },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    // Simulate ML model inference time
    await simulateDelay(1500, 3000);

    const score = Math.floor(Math.random() * 100);
    let riskLevel: FraudDetectionResult["riskLevel"];
    if (score < 30) riskLevel = "low";
    else if (score < 70) riskLevel = "medium";
    else riskLevel = "high";

    const indicatorCount = riskLevel === "high" ? 3 + Math.floor(Math.random() * 3) : riskLevel === "medium" ? 1 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 2);

    const shuffled = [...FRAUD_INDICATOR_TYPES].sort(() => Math.random() - 0.5);
    const indicators: FraudIndicator[] = shuffled.slice(0, indicatorCount).map((ind) => ({
      type: ind.type,
      severity: riskLevel === "high" ? "high" : Math.random() > 0.5 ? "medium" : "low",
      description: ind.description,
      confidence: 0.6 + Math.random() * 0.4,
    }));

    const result: FraudDetectionResult = {
      submissionId,
      riskLevel,
      score,
      indicators,
      checkedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Fraud detection service error");
  }
}
