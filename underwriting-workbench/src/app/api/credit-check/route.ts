import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { CreditCheckResult } from "@/types";
import { mockSubmissions } from "@/lib/mock-data";

// API 2: Credit Check Service (Asynchronous - simulated callback)
// Integrates with external credit bureau for applicant credit assessment

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    const submission = mockSubmissions.find((s) => s.id === submissionId);

    // Simulate async credit bureau call
    await simulateDelay(800, 2000);

    const baseScore = submission?.creditScore ?? (500 + Math.floor(Math.random() * 350));
    const score = Math.min(850, Math.max(300, baseScore + Math.floor(Math.random() * 30 - 15)));

    let rating: CreditCheckResult["rating"];
    if (score >= 750) rating = "excellent";
    else if (score >= 670) rating = "good";
    else if (score >= 580) rating = "fair";
    else rating = "poor";

    const result: CreditCheckResult = {
      submissionId,
      score,
      rating,
      delinquencies: rating === "poor" ? Math.floor(Math.random() * 5) + 1 : Math.floor(Math.random() * 2),
      bankruptcies: rating === "poor" ? Math.floor(Math.random() * 2) : 0,
      liens: Math.floor(Math.random() * 3),
      checkedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Credit check service unavailable");
  }
}
