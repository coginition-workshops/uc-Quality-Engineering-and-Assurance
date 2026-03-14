import { NextRequest, NextResponse } from 'next/server';
import { mockReinsuranceTreaties } from '@/lib/mock-data';

// GET /api/reinsurance - Fetch reinsurance treaties (async simulation)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const type = searchParams.get('type');

  // Simulate async treaty lookup from external reinsurance platform
  await new Promise(resolve => setTimeout(resolve, 400));

  let filtered = [...mockReinsuranceTreaties];
  if (status) filtered = filtered.filter(r => r.status === status);
  if (type) filtered = filtered.filter(r => r.type === type);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    totalRetention: filtered.reduce((sum, t) => sum + t.retentionLimit, 0),
    timestamp: new Date().toISOString(),
  });
}

// POST /api/reinsurance - Request facultative placement (async)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate async reinsurance placement
  await new Promise(resolve => setTimeout(resolve, 700));

  const placement = {
    id: `RT-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    name: `Facultative - ${body.policyType || 'General'}`,
    type: 'facultative' as const,
    reinsurer: 'Pending Assignment',
    retentionLimit: body.coverageLimit || 5000000,
    cessionPercentage: body.cessionPercentage || 40,
    effectiveDate: new Date().toISOString().split('T')[0],
    expirationDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'pending' as const,
  };

  return NextResponse.json({
    success: true,
    data: placement,
    async: true,
    message: 'Facultative placement request submitted',
    timestamp: new Date().toISOString(),
  });
}
