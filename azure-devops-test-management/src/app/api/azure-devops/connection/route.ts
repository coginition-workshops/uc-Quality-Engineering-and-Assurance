import { NextRequest, NextResponse } from "next/server";
import { AzureDevOpsClient } from "@/lib/azure-devops-client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { organizationUrl, project, pat } = body;

    if (!organizationUrl || !project || !pat) {
      return NextResponse.json(
        { connected: false, message: "Missing required fields: organizationUrl, project, pat" },
        { status: 400 }
      );
    }

    const client = new AzureDevOpsClient({ organizationUrl, project, pat });
    const result = await client.testConnection();

    return NextResponse.json({
      ...result,
      organization: organizationUrl,
      project,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { connected: false, message: `Connection test failed: ${message}` },
      { status: 500 }
    );
  }
}
