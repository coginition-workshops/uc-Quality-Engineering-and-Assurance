import { NextRequest, NextResponse } from 'next/server';
import { mockPricingQuotes } from '@/lib/mock-data';

// GET /api/pricing - Fetch pricing quotes (sync)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');

  let filtered = [...mockPricingQuotes];
  if (policyId) filtered = filtered.filter(p => p.policyId === policyId);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/pricing - Calculate premium (sync)
export async function POST(request: NextRequest) {
  const body = await request.json();
  const basePremium = body.basePremium || 50000;

  const discounts = [
    { name: 'Claims-free Discount', type: 'percentage' as const, value: 5, appliedAmount: -(basePremium * 0.05), reason: 'No claims in coverage period' },
    { name: 'Multi-year Commitment', type: 'percentage' as const, value: 3, appliedAmount: -(basePremium * 0.03), reason: '3-year policy term' },
  ];

  const surcharges = basePremium > 60000 ? [
    { name: 'High Value Surcharge', type: 'percentage' as const, value: 2, appliedAmount: basePremium * 0.02, reason: 'Coverage limit exceeds threshold' },
  ] : [];

  const discountTotal = discounts.reduce((sum, d) => sum + d.appliedAmount, 0);
  const surchargeTotal = surcharges.reduce((sum, s) => sum + s.appliedAmount, 0);
  const adjustedPremium = basePremium + discountTotal + surchargeTotal;
  const taxes = adjustedPremium * 0.05;

  const quote = {
    id: `PQ-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    policyId: body.policyId,
    basePremium,
    adjustedPremium,
    discounts,
    surcharges,
    taxes: Math.round(taxes * 100) / 100,
    totalPremium: Math.round((adjustedPremium + taxes) * 100) / 100,
    validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    calculatedAt: new Date().toISOString(),
  };

  return NextResponse.json({
    success: true,
    data: quote,
    message: 'Premium calculated successfully',
    timestamp: new Date().toISOString(),
  });
}
