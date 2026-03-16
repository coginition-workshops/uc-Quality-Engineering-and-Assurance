import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { mockClaims, mockClaimsSummary } from "@/lib/mock-data-extended";

// API: Claims Management Service
// Provides claims listing, details, and summary data

export async function GET() {
  try {
    await simulateDelay(300, 800);
    return jsonResponse({ claims: mockClaims, summary: mockClaimsSummary });
  } catch {
    return errorResponse("Claims management service error");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, claimId } = body;

    if (!action) {
      return errorResponse("action is required", 400);
    }

    await simulateDelay(500, 1200);

    if (action === "get_claim") {
      const claim = mockClaims.find((c) => c.id === claimId);
      if (!claim) return errorResponse("Claim not found", 404);
      return jsonResponse(claim);
    }

    if (action === "update_status") {
      return jsonResponse({ success: true, message: `Claim ${claimId} status updated`, updatedAt: new Date().toISOString() });
    }

    if (action === "assign_adjuster") {
      return jsonResponse({ success: true, message: `Adjuster assigned to claim ${claimId}`, updatedAt: new Date().toISOString() });
    }

    return errorResponse("Unknown action", 400);
  } catch {
    return errorResponse("Claims management service error");
  }
}
