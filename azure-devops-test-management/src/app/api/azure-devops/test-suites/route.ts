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
    if (!planId) {
      return NextResponse.json({ error: "planId is required" }, { status: 400 });
    }
    const suites = await client.getTestSuites(Number(planId));
    return NextResponse.json({ value: suites });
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
    const { planId, ...suiteData } = body;
    if (!planId) {
      return NextResponse.json({ error: "planId is required" }, { status: 400 });
    }
    const suite = await client.createTestSuite(Number(planId), suiteData);
    return NextResponse.json(suite, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
