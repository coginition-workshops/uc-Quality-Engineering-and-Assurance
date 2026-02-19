import { NextRequest, NextResponse } from "next/server";
import { GeneratedTestCase } from "@/lib/types";

function generateTestCases(
  title: string,
  description: string,
  acceptanceCriteria: string[]
): GeneratedTestCase[] {
  const testCases: GeneratedTestCase[] = [];
  const storyId = `US-${Date.now()}`;

  testCases.push({
    id: `TC-${Date.now()}-1`,
    title: `Verify ${title} - Happy Path`,
    steps: [
      `Navigate to the relevant page for: ${title}`,
      `Perform the main action described: ${description}`,
      "Verify the expected outcome is achieved",
      "Check that no errors are displayed",
    ],
    expectedResult: `The feature "${title}" works as described in the user story`,
    priority: "high",
    userStoryId: storyId,
  });

  acceptanceCriteria.forEach((criterion, index) => {
    testCases.push({
      id: `TC-${Date.now()}-${index + 2}`,
      title: `Verify: ${criterion}`,
      steps: [
        "Set up preconditions for the test",
        `Execute the action related to: ${criterion}`,
        "Observe the system behavior",
        `Validate that: ${criterion}`,
      ],
      expectedResult: criterion,
      priority: index === 0 ? "high" : "medium",
      userStoryId: storyId,
    });
  });

  const lowerDesc = description.toLowerCase();

  if (lowerDesc.includes("form") || lowerDesc.includes("input")) {
    testCases.push({
      id: `TC-${Date.now()}-neg-1`,
      title: `${title} - Empty Required Fields`,
      steps: [
        "Navigate to the form",
        "Leave all required fields empty",
        "Attempt to submit the form",
        "Verify validation error messages appear",
      ],
      expectedResult: "Appropriate validation errors are displayed for empty required fields",
      priority: "high",
      userStoryId: storyId,
    });

    testCases.push({
      id: `TC-${Date.now()}-neg-2`,
      title: `${title} - Invalid Input Data`,
      steps: [
        "Navigate to the form",
        "Enter invalid data in each field",
        "Attempt to submit",
        "Verify appropriate error messages",
      ],
      expectedResult: "System rejects invalid data and shows meaningful error messages",
      priority: "medium",
      userStoryId: storyId,
    });
  }

  if (lowerDesc.includes("cart") || lowerDesc.includes("product") || lowerDesc.includes("shop")) {
    testCases.push({
      id: `TC-${Date.now()}-edge-1`,
      title: `${title} - Boundary Conditions`,
      steps: [
        "Test with minimum quantity (1)",
        "Test with maximum quantity (stock limit)",
        "Test with zero quantity",
        "Verify system handles edge cases correctly",
      ],
      expectedResult: "System properly handles boundary conditions without errors",
      priority: "medium",
      userStoryId: storyId,
    });
  }

  if (lowerDesc.includes("login") || lowerDesc.includes("auth") || lowerDesc.includes("register")) {
    testCases.push({
      id: `TC-${Date.now()}-sec-1`,
      title: `${title} - Security Validation`,
      steps: [
        "Attempt access without authentication",
        "Test with invalid credentials",
        "Test with SQL injection patterns",
        "Verify security measures are in place",
      ],
      expectedResult: "System properly prevents unauthorized access and handles malicious input",
      priority: "high",
      userStoryId: storyId,
    });
  }

  return testCases;
}

export async function POST(request: NextRequest) {
  const { title, description, acceptanceCriteria } = await request.json();

  if (!title || !description) {
    return NextResponse.json(
      { error: "Title and description are required" },
      { status: 400 }
    );
  }

  const criteria = acceptanceCriteria || [];
  const testCases = generateTestCases(title, description, criteria);

  return NextResponse.json({
    agent: "Agent 4 - Test Case Generator",
    userStory: { title, description, acceptanceCriteria: criteria },
    testCases,
    totalGenerated: testCases.length,
    timestamp: new Date().toISOString(),
  });
}
