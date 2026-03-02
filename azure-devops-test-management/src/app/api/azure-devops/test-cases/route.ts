import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/azure-devops-client";

export async function GET(request: NextRequest) {
  try {
    const client = createClient();
    if (!client) {
      return NextResponse.json(
        { error: "Azure DevOps not configured." },
        { status: 503 }
      );
    }
    const { searchParams } = new URL(request.url);
    const planId = searchParams.get("planId");
    const suiteId = searchParams.get("suiteId");
    if (!planId || !suiteId) {
      return NextResponse.json(
        { error: "planId and suiteId are required" },
        { status: 400 }
      );
    }
    const cases = await client.getTestCases(Number(planId), Number(suiteId));
    return NextResponse.json({ value: cases });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
