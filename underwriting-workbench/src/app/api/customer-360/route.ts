import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { mockCustomers } from "@/lib/mock-data-extended";

// API: Customer 360 Service
// Provides unified customer view with policies, claims, interactions, and risk profile

export async function GET() {
  try {
    await simulateDelay(300, 800);
    return jsonResponse({ customers: mockCustomers });
  } catch {
    return errorResponse("Customer 360 service error");
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, customerId } = body;

    if (!action) {
      return errorResponse("action is required", 400);
    }

    await simulateDelay(500, 1200);

    if (action === "get_customer") {
      const customer = mockCustomers.find((c) => c.id === customerId);
      if (!customer) return errorResponse("Customer not found", 404);
      return jsonResponse(customer);
    }

    if (action === "get_risk_profile") {
      const customer = mockCustomers.find((c) => c.id === customerId);
      if (!customer) return errorResponse("Customer not found", 404);
      return jsonResponse(customer.riskProfile);
    }

    return errorResponse("Unknown action", 400);
  } catch {
    return errorResponse("Customer 360 service error");
  }
}
