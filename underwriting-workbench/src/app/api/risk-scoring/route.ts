import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { RiskAssessment, RiskFactor } from "@/types";
import { mockSubmissions } from "@/lib/mock-data";

// API 1: Risk Scoring Service (Synchronous)
// Calculates risk score based on multiple factors for a submission

function generateRiskFactors(submissionId: string): RiskFactor[] {
  const submission = mockSubmissions.find((s) => s.id === submissionId);
  const baseScore = submission?.riskScore ?? 50;

  return [
    {
      name: "Financial Stability",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 20 - 10)),
      weight: 0.25,
      category: "financial",
      details: "Based on credit history, revenue trends, and debt-to-income ratio",
    },
    {
      name: "Loss History",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 15 - 5)),
      weight: 0.2,
      category: "historical",
      details: "Analysis of prior claims frequency and severity over past 5 years",
    },
    {
      name: "Industry Risk",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 25 - 15)),
      weight: 0.2,
      category: "operational",
      details: "Industry-specific risk benchmarks and trend analysis",
    },
    {
      name: "Geographic Exposure",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 20 - 10)),
      weight: 0.15,
      category: "environmental",
      details: "Location-based risk assessment including natural disaster exposure",
    },
    {
      name: "Regulatory Compliance",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 10)),
      weight: 0.1,
      category: "compliance",
      details: "Current regulatory standing and compliance history review",
    },
    {
      name: "Management Quality",
      score: Math.min(100, baseScore + Math.floor(Math.random() * 15 - 5)),
      weight: 0.1,
      category: "operational",
      details: "Management experience, certifications, and organizational stability",
    },
  ];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    // Simulate synchronous API processing
    await simulateDelay(500, 1200);

    const factors = generateRiskFactors(submissionId);
    const overallScore = Math.round(
      factors.reduce((sum, f) => sum + f.score * f.weight, 0)
    );

    let recommendation: RiskAssessment["recommendation"];
    if (overallScore >= 75) recommendation = "approve";
    else if (overallScore >= 60) recommendation = "refer";
    else if (overallScore >= 40) recommendation = "request_more_info";
    else recommendation = "decline";

    const assessment: RiskAssessment = {
      submissionId,
      overallScore,
      factors,
      recommendation,
      assessedAt: new Date().toISOString(),
    };

    return jsonResponse(assessment);
  } catch {
    return errorResponse("Failed to process risk scoring request");
  }
}

export async function GET(request: NextRequest) {
  const submissionId = request.nextUrl.searchParams.get("submissionId");

  if (!submissionId) {
    return errorResponse("submissionId query parameter is required", 400);
  }

  await simulateDelay(300, 800);

  const factors = generateRiskFactors(submissionId);
  const overallScore = Math.round(
    factors.reduce((sum, f) => sum + f.score * f.weight, 0)
  );

  return jsonResponse({
    submissionId,
    overallScore,
    factorCount: factors.length,
    retrievedAt: new Date().toISOString(),
  });
}
