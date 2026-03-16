import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { mockPolicyQueue, mockPolicyQueueSummary } from "@/lib/mock-data-extended";

// API: Policy Queue Management Service
// Provides queue listing, prioritization, and workflow actions

export async function GET() {
  try {
    await simulateDelay(300, 800);
    return jsonResponse({ queue: mockPolicyQueue, summary: mockPolicyQueueSummary });
  } catch {
    return errorResponse("Policy queue service error");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, itemId } = body;

    if (!action) {
      return errorResponse("action is required", 400);
    }

    await simulateDelay(500, 1200);

    if (action === "escalate") {
      return jsonResponse({ success: true, message: `Policy ${itemId} escalated`, updatedAt: new Date().toISOString() });
    }

    if (action === "reassign") {
      return jsonResponse({ success: true, message: `Policy ${itemId} reassigned`, updatedAt: new Date().toISOString() });
    }

    if (action === "bind") {
      return jsonResponse({ success: true, message: `Policy ${itemId} bound successfully`, updatedAt: new Date().toISOString() });
    }

    if (action === "start_review") {
      return jsonResponse({ success: true, message: `Review started for ${itemId}`, updatedAt: new Date().toISOString() });
    }

    return errorResponse("Unknown action", 400);
  } catch {
    return errorResponse("Policy queue service error");
  }
}
