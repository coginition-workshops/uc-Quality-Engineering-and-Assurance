import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { ReinsuranceResult, ReinsuranceTreaty } from "@/types";
import { mockSubmissions } from "@/lib/mock-data";

// API 7: Reinsurance Evaluation Service (Synchronous)
// Evaluates reinsurance treaty applicability and calculates cession

const AVAILABLE_TREATIES: ReinsuranceTreaty[] = [
  { name: "Property Quota Share 2024", type: "quota_share", cededPercentage: 25, limit: 10000000 },
  { name: "Casualty Excess of Loss", type: "excess_of_loss", cededPercentage: 0, limit: 5000000 },
  { name: "Surplus Treaty A", type: "surplus", cededPercentage: 40, limit: 15000000 },
  { name: "Catastrophe XoL", type: "excess_of_loss", cededPercentage: 0, limit: 25000000 },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    await simulateDelay(500, 1200);

    const submission = mockSubmissions.find((s) => s.id === submissionId);
    const coverageAmount = submission?.coverageAmount ?? 5000000;

    const required = coverageAmount > 3000000;
    const applicableTreaties = required
      ? AVAILABLE_TREATIES.filter((t) => t.limit >= coverageAmount * 0.2).map((t) => ({
          ...t,
          cededPercentage: t.type === "excess_of_loss" ? Math.floor(Math.random() * 30) + 10 : t.cededPercentage,
        }))
      : [];

    const totalCededPct = applicableTreaties.reduce((sum, t) => sum + t.cededPercentage, 0) / Math.max(applicableTreaties.length, 1);
    const totalCeded = Math.round(coverageAmount * (totalCededPct / 100));
    const netRetention = coverageAmount - totalCeded;

    const result: ReinsuranceResult = {
      submissionId,
      required,
      treaties: applicableTreaties,
      totalCeded,
      netRetention,
      evaluatedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Reinsurance evaluation service error");
  }
}
