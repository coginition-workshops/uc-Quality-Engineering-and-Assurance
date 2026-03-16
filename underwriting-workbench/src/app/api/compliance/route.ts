import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { ComplianceResult, ComplianceCheck } from "@/types";

// API 3: Compliance Verification Service (Synchronous)
// Checks regulatory compliance across multiple jurisdictions

const COMPLIANCE_CHECKS: Omit<ComplianceCheck, "status">[] = [
  { name: "KYC/AML Verification", details: "Know Your Customer and Anti-Money Laundering screening", regulation: "BSA/AML" },
  { name: "OFAC Sanctions Check", details: "Office of Foreign Assets Control sanctions list screening", regulation: "OFAC" },
  { name: "State Licensing", details: "Verification of required state business licenses", regulation: "State Insurance Code" },
  { name: "NAIC Compliance", details: "National Association of Insurance Commissioners standards", regulation: "NAIC Model Laws" },
  { name: "Data Privacy (CCPA/GDPR)", details: "Data handling and privacy regulation compliance", regulation: "CCPA/GDPR" },
  { name: "Surplus Lines", details: "Surplus lines tax and filing requirements", regulation: "NRRA" },
  { name: "Rate Filing", details: "Verification that rates are filed and approved", regulation: "State Rate Filing" },
  { name: "Financial Solvency", details: "Minimum capital and surplus requirements met", regulation: "RBC Standards" },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    await simulateDelay(600, 1500);

    const checks: ComplianceCheck[] = COMPLIANCE_CHECKS.map((check) => {
      const rand = Math.random();
      let status: ComplianceCheck["status"];
      if (rand > 0.2) status = "passed";
      else if (rand > 0.05) status = "warning";
      else status = "failed";

      return { ...check, status };
    });

    const hasFailures = checks.some((c) => c.status === "failed");
    const hasWarnings = checks.some((c) => c.status === "warning");

    let overallStatus: ComplianceResult["status"];
    if (hasFailures) overallStatus = "failed";
    else if (hasWarnings) overallStatus = "review_required";
    else overallStatus = "passed";

    const result: ComplianceResult = {
      submissionId,
      status: overallStatus,
      checks,
      checkedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Compliance service error");
  }
}
