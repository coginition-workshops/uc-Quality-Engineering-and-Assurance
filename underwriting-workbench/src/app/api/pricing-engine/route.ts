import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { PricingResult, PricingAdjustment } from "@/types";
import { mockSubmissions } from "@/lib/mock-data";

// API 6: Pricing Engine Service (Synchronous)
// Calculates premium pricing with adjustments based on risk factors

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId, riskScore, coverageAmount } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    await simulateDelay(400, 1000);

    const submission = mockSubmissions.find((s) => s.id === submissionId);
    const basePremium = submission?.premium ?? Math.floor((coverageAmount || 1000000) * 0.012);
    const effectiveRiskScore = riskScore ?? submission?.riskScore ?? 50;

    const adjustments: PricingAdjustment[] = [
      {
        factor: "Risk Score Adjustment",
        impact: effectiveRiskScore > 70 ? -basePremium * 0.05 : basePremium * 0.1,
        reason: effectiveRiskScore > 70 ? "Low risk profile - 5% discount" : "Elevated risk - 10% surcharge",
      },
      {
        factor: "Claims History",
        impact: Math.floor(Math.random() * basePremium * 0.08 - basePremium * 0.04),
        reason: "Adjustment based on 5-year loss experience",
      },
      {
        factor: "Multi-Policy Discount",
        impact: -basePremium * 0.03,
        reason: "3% discount for bundled coverage",
      },
      {
        factor: "Deductible Credit",
        impact: -basePremium * 0.02,
        reason: "Credit for higher deductible selection",
      },
      {
        factor: "Industry Loading",
        impact: Math.floor(basePremium * (Math.random() * 0.06)),
        reason: "Industry-specific rate adjustment based on class code",
      },
      {
        factor: "Territory Factor",
        impact: Math.floor(basePremium * (Math.random() * 0.04 - 0.02)),
        reason: "Geographic territory rating factor",
      },
    ];

    const totalAdjustment = adjustments.reduce((sum, adj) => sum + adj.impact, 0);
    const adjustedPremium = Math.max(basePremium * 0.5, Math.round(basePremium + totalAdjustment));

    const result: PricingResult = {
      submissionId,
      basePremium,
      adjustedPremium,
      adjustments,
      calculatedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Pricing engine service error");
  }
}
