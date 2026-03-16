import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse, generateId } from "@/lib/api-helpers";
import { ClaimsHistoryResult, Claim } from "@/types";

// API 8: Claims History Service (Asynchronous)
// Retrieves historical claims data from claims management system

const CLAIM_TYPES = ["Property Damage", "Bodily Injury", "Professional Error", "Cyber Breach", "Workers Compensation", "Product Liability", "Environmental"];

function generateClaims(count: number): Claim[] {
  return Array.from({ length: count }, (_, i) => {
    const year = 2019 + Math.floor(Math.random() * 5);
    const month = Math.floor(Math.random() * 12) + 1;
    const status: Claim["status"] = i === 0 && Math.random() > 0.5 ? "open" : Math.random() > 0.3 ? "closed" : "pending";
    return {
      id: generateId("CLM"),
      date: `${year}-${String(month).padStart(2, "0")}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")}`,
      type: CLAIM_TYPES[Math.floor(Math.random() * CLAIM_TYPES.length)],
      amount: Math.floor(Math.random() * 200000) + 5000,
      status,
      description: `${CLAIM_TYPES[Math.floor(Math.random() * CLAIM_TYPES.length)]} claim - ${status === "closed" ? "resolved" : "under investigation"}`,
    };
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    // Simulate async retrieval from claims system
    await simulateDelay(1000, 2500);

    const totalClaims = Math.floor(Math.random() * 8);
    const claims = generateClaims(totalClaims);
    const totalPaid = claims.filter((c) => c.status === "closed").reduce((sum, c) => sum + c.amount, 0);
    const openClaims = claims.filter((c) => c.status === "open").length;

    const result: ClaimsHistoryResult = {
      submissionId,
      totalClaims,
      totalPaid,
      openClaims,
      claims: claims.sort((a, b) => b.date.localeCompare(a.date)),
      retrievedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Claims history service error");
  }
}
