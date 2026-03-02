import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/azure-devops-client";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ runId: string }> }
) {
  try {
    const client = createClient();
    if (!client) {
      return NextResponse.json(
        { error: "Azure DevOps not configured." },
        { status: 503 }
      );
    }
    const { runId } = await params;
    const results = await client.getTestResults(Number(runId));
    return NextResponse.json({ value: results });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
