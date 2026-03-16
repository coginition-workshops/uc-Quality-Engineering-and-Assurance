import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";

// API 4: Document Processing Service (Asynchronous)
// Processes uploaded documents using OCR, classification, and data extraction

interface DocumentProcessingResult {
  documentId: string;
  submissionId: string;
  status: "processed" | "failed" | "partial";
  classification: string;
  extractedData: Record<string, string | number>;
  confidence: number;
  ocrQuality: "high" | "medium" | "low";
  processedAt: string;
  processingTimeMs: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId, documentId, documentType } = body;

    if (!submissionId || !documentId) {
      return errorResponse("submissionId and documentId are required", 400);
    }

    // Simulate async document processing (OCR + ML classification)
    const startTime = Date.now();
    await simulateDelay(1000, 3000);
    const processingTime = Date.now() - startTime;

    const confidence = 0.75 + Math.random() * 0.25;
    const ocrQuality = confidence > 0.9 ? "high" : confidence > 0.8 ? "medium" : "low";

    const extractedDataByType: Record<string, Record<string, string | number>> = {
      application: {
        applicantName: "Extracted Business Name",
        ein: "XX-XXXXXXX",
        yearEstablished: 2015,
        annualRevenue: 5200000,
        employeeCount: 125,
        naicsCode: "541511",
      },
      financial_statement: {
        totalAssets: 12500000,
        totalLiabilities: 4800000,
        netIncome: 1200000,
        currentRatio: 2.6,
        debtToEquity: 0.62,
        fiscalYear: 2023,
      },
      loss_run: {
        totalClaims: 3,
        totalPaid: 125000,
        openClaims: 0,
        largestClaim: 75000,
        reportingPeriod: "2019-2023",
      },
      inspection_report: {
        propertyCondition: "Good",
        buildingAge: 15,
        squareFootage: 25000,
        fireProtection: "Sprinklered",
        securitySystem: "Yes",
        lastInspectionDate: "2024-01-15",
      },
    };

    const result: DocumentProcessingResult = {
      documentId,
      submissionId,
      status: confidence > 0.7 ? "processed" : "partial",
      classification: documentType || "unknown",
      extractedData: extractedDataByType[documentType] || { rawText: "Document content extracted successfully" },
      confidence: Math.round(confidence * 100) / 100,
      ocrQuality,
      processedAt: new Date().toISOString(),
      processingTimeMs: processingTime,
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Document processing service error");
  }
}
