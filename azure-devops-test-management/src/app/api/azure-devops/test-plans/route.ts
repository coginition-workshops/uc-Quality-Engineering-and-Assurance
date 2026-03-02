import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/azure-devops-client";

export async function GET() {
  try {
    const client = createClient();
    if (!client) {
      return NextResponse.json(
        { error: "Azure DevOps not configured. Set environment variables." },
        { status: 503 }
      );
    }
    const plans = await client.getTestPlans();
    return NextResponse.json({ value: plans });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const client = createClient();
    if (!client) {
      return NextResponse.json(
        { error: "Azure DevOps not configured." },
        { status: 503 }
      );
    }
    const body = await request.json();
    const plan = await client.createTestPlan(body);
    return NextResponse.json(plan, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
