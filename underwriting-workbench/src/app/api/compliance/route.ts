import { NextRequest, NextResponse } from 'next/server';
import { mockComplianceChecks } from '@/lib/mock-data';

// GET /api/compliance - Fetch compliance checks (async simulation)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');
  const status = searchParams.get('status');

  // Simulate async regulatory database lookup
  await new Promise(resolve => setTimeout(resolve, 300));

  let filtered = [...mockComplianceChecks];
  if (policyId) filtered = filtered.filter(c => c.policyId === policyId);
  if (status) filtered = filtered.filter(c => c.status === status);

  const complianceRate = filtered.length > 0
    ? (filtered.filter(c => c.status === 'compliant').length / filtered.length) * 100
    : 0;

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    complianceRate: Math.round(complianceRate * 10) / 10,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/compliance - Trigger compliance check (async)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate async compliance verification
  await new Promise(resolve => setTimeout(resolve, 600));

  const statuses = ['compliant', 'non_compliant', 'pending_review'] as const;
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  const check = {
    id: `CC-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    policyId: body.policyId,
    regulation: body.regulation || 'General Insurance Regulation',
    jurisdiction: body.jurisdiction || 'Multi-State',
    status,
    checkedAt: new Date().toISOString(),
    findings: status === 'compliant' ? ['All requirements met'] : ['Requires additional documentation', 'Pending verification'],
    requiredActions: status === 'non_compliant' ? ['Submit missing documentation', 'Schedule compliance review'] : [],
    dueDate: status !== 'compliant' ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : undefined,
  };

  return NextResponse.json({
    success: true,
    data: check,
    async: true,
    message: `Compliance check completed: ${status}`,
    timestamp: new Date().toISOString(),
  });
}
