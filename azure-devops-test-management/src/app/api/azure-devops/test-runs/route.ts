import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/azure-devops-client";

export async function GET() {
  try {
    const client = createClient();
    if (!client) {
      return NextResponse.json(
        { error: "Azure DevOps not configured." },
        { status: 503 }
      );
    }
    const runs = await client.getTestRuns();
    return NextResponse.json({ value: runs });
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
    const run = await client.createTestRun(body);
    return NextResponse.json(run, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
