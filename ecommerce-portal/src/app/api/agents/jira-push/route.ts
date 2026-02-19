import { NextRequest, NextResponse } from "next/server";
import { GeneratedTestCase } from "@/lib/types";

export async function POST(request: NextRequest) {
  const { testCases, projectKey, jiraConfig } = await request.json();

  if (!testCases || !Array.isArray(testCases) || testCases.length === 0) {
    return NextResponse.json(
      { error: "Test cases array is required" },
      { status: 400 }
    );
  }

  const project = projectKey || "ECOM";

  const pushedIssues = testCases.map((tc: GeneratedTestCase, index: number) => ({
    jiraKey: `${project}-${1000 + index}`,
    summary: tc.title,
    description: `Test Steps:\n${tc.steps.map((s: string, i: number) => `${i + 1}. ${s}`).join("\n")}\n\nExpected Result:\n${tc.expectedResult}`,
    issueType: "Test",
    priority: tc.priority === "high" ? "High" : tc.priority === "medium" ? "Medium" : "Low",
    labels: ["automated-test", "e2e", `story-${tc.userStoryId}`],
    status: "To Do",
    testCaseId: tc.id,
  }));

  const response = {
    agent: "Agent 4 - Jira Push Integration",
    projectKey: project,
    pushedIssues,
    totalPushed: pushedIssues.length,
    jiraBaseUrl: jiraConfig?.baseUrl || "https://your-instance.atlassian.net",
    timestamp: new Date().toISOString(),
    message: `Successfully prepared ${pushedIssues.length} test cases for Jira project ${project}`,
  };

  return NextResponse.json(response, { status: 201 });
}
