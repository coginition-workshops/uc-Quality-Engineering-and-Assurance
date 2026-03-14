import { NextRequest, NextResponse } from 'next/server';
import { mockFraudAlerts } from '@/lib/mock-data';

// GET /api/fraud-detection - Fetch fraud alerts (async simulation)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');
  const severity = searchParams.get('severity');
  const status = searchParams.get('status');

  // Simulate async fraud model inference
  await new Promise(resolve => setTimeout(resolve, 600));

  let filtered = [...mockFraudAlerts];
  if (policyId) filtered = filtered.filter(f => f.policyId === policyId);
  if (severity) filtered = filtered.filter(f => f.severity === severity);
  if (status) filtered = filtered.filter(f => f.status === status);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    criticalCount: filtered.filter(f => f.severity === 'critical').length,
    highCount: filtered.filter(f => f.severity === 'high').length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/fraud-detection - Run fraud scan (async)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate async AI fraud detection
  await new Promise(resolve => setTimeout(resolve, 900));

  const fraudScore = Math.floor(Math.random() * 100);
  const severity = fraudScore >= 80 ? 'critical' : fraudScore >= 60 ? 'high' : fraudScore >= 40 ? 'medium' : 'low';

  const alert = {
    id: `FA-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    policyId: body.policyId,
    alertType: fraudScore >= 70 ? 'suspicious_pattern' : 'anomaly',
    severity,
    description: fraudScore >= 70
      ? 'Suspicious patterns detected in application data'
      : 'Minor anomalies detected - routine monitoring recommended',
    indicators: fraudScore >= 70
      ? ['Inconsistent financial data', 'Address verification failed', 'Related entity connections']
      : ['Slight deviation from expected patterns'],
    fraudScore,
    detectedAt: new Date().toISOString(),
    status: 'new' as const,
  };

  return NextResponse.json({
    success: true,
    data: alert,
    async: true,
    message: `Fraud scan completed. Score: ${fraudScore}`,
    timestamp: new Date().toISOString(),
  });
}
