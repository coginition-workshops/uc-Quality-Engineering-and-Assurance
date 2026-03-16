import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse } from "@/lib/api-helpers";
import { GeocodingResult } from "@/types";
import { mockSubmissions } from "@/lib/mock-data";

// API 9: Geocoding & Location Risk Service (Synchronous)
// Geocodes addresses and assesses location-based risk factors

const RISK_ZONES: Record<string, { zone: string; disaster: GeocodingResult["naturalDisasterRisk"]; flood: boolean; earthquake: boolean }> = {
  TX: { zone: "Gulf Coast", disaster: "high", flood: true, earthquake: false },
  CA: { zone: "Pacific Coast", disaster: "high", flood: false, earthquake: true },
  FL: { zone: "Atlantic Coast", disaster: "high", flood: true, earthquake: false },
  IL: { zone: "Midwest", disaster: "low", flood: false, earthquake: false },
  NY: { zone: "Northeast", disaster: "low", flood: false, earthquake: false },
  MI: { zone: "Great Lakes", disaster: "low", flood: false, earthquake: false },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId, state } = body;

    if (!submissionId) {
      return errorResponse("submissionId is required", 400);
    }

    await simulateDelay(300, 900);

    const submission = mockSubmissions.find((s) => s.id === submissionId);
    const effectiveState = state || submission?.location.state || "TX";
    const riskInfo = RISK_ZONES[effectiveState] || { zone: "Standard", disaster: "medium" as const, flood: false, earthquake: false };

    const lat = submission?.location.lat ?? (25 + Math.random() * 23);
    const lng = submission?.location.lng ?? (-120 + Math.random() * 50);

    const result: GeocodingResult = {
      submissionId,
      lat,
      lng,
      riskZone: riskInfo.zone,
      naturalDisasterRisk: riskInfo.disaster,
      floodZone: riskInfo.flood,
      earthquakeZone: riskInfo.earthquake,
      geocodedAt: new Date().toISOString(),
    };

    return jsonResponse(result);
  } catch {
    return errorResponse("Geocoding service error");
  }
}
