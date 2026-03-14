import { NextRequest, NextResponse } from 'next/server';
import { mockRiskAssessments } from '@/lib/mock-data';

// GET /api/risk-assessment - Fetch risk assessments (async simulation)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');

  // Simulate async processing delay (AI model inference)
  await new Promise(resolve => setTimeout(resolve, 500));

  let filtered = [...mockRiskAssessments];
  if (policyId) filtered = filtered.filter(r => r.policyId === policyId);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    processingTime: '487ms',
    modelVersion: 'v3.2.1',
    timestamp: new Date().toISOString(),
  });
}

// POST /api/risk-assessment - Trigger new risk assessment (async)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate async AI risk scoring
  await new Promise(resolve => setTimeout(resolve, 800));

  const riskScore = Math.floor(Math.random() * 60) + 20;
  const riskLevel = riskScore >= 80 ? 'very_high' : riskScore >= 60 ? 'high' : riskScore >= 40 ? 'moderate' : riskScore >= 20 ? 'low' : 'very_low';

  const assessment = {
    id: `RA-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    policyId: body.policyId,
    overallScore: riskScore,
    riskLevel,
    factors: [
      { name: 'Industry Risk', score: Math.floor(Math.random() * 100), weight: 0.25, description: 'Sector-specific risk analysis', impact: riskScore > 60 ? 'negative' : 'neutral' },
      { name: 'Financial Stability', score: Math.floor(Math.random() * 100), weight: 0.2, description: 'Financial health indicators', impact: 'neutral' },
      { name: 'Claims History', score: Math.floor(Math.random() * 100), weight: 0.2, description: 'Historical claims analysis', impact: riskScore > 50 ? 'negative' : 'positive' },
      { name: 'Location Risk', score: Math.floor(Math.random() * 100), weight: 0.2, description: 'Geographic risk factors', impact: 'neutral' },
      { name: 'Compliance Record', score: Math.floor(Math.random() * 100), weight: 0.15, description: 'Regulatory compliance history', impact: 'positive' },
    ],
    recommendation: riskScore >= 70 ? 'Refer to senior underwriter for additional review' : riskScore >= 50 ? 'Approve with standard conditions' : 'Approve at preferred rates',
    assessedAt: new Date().toISOString(),
    modelVersion: 'v3.2.1',
    confidence: 0.75 + Math.random() * 0.2,
  };

  return NextResponse.json({
    success: true,
    data: assessment,
    async: true,
    message: 'Risk assessment completed',
    timestamp: new Date().toISOString(),
  });
}
