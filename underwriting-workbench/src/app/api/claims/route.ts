import { NextRequest, NextResponse } from 'next/server';
import { mockClaims } from '@/lib/mock-data';

// GET /api/claims - Fetch claims (sync)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');
  const status = searchParams.get('status');

  let filtered = [...mockClaims];
  if (policyId) filtered = filtered.filter(c => c.policyId === policyId);
  if (status) filtered = filtered.filter(c => c.status === status);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    totalAmount: filtered.reduce((sum, c) => sum + c.amount, 0),
    totalReserve: filtered.reduce((sum, c) => sum + c.reserveAmount, 0),
    timestamp: new Date().toISOString(),
  });
}

// POST /api/claims - File a new claim (sync)
export async function POST(request: NextRequest) {
  const body = await request.json();
  const newClaim = {
    id: `CLM-${String(Math.floor(Math.random() * 10000)).padStart(3, '0')}`,
    claimNumber: `CL-2026-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`,
    status: 'open' as const,
    filedDate: new Date().toISOString().split('T')[0],
    reserveAmount: (body.amount || 0) * 1.5,
    ...body,
  };

  return NextResponse.json({
    success: true,
    data: newClaim,
    message: 'Claim filed successfully',
    timestamp: new Date().toISOString(),
  }, { status: 201 });
}
