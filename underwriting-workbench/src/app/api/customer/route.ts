import { NextRequest, NextResponse } from 'next/server';
import { mockCustomers } from '@/lib/mock-data';

// GET /api/customer - Fetch customer profiles (sync)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const customerId = searchParams.get('id');
  const segment = searchParams.get('segment');
  const search = searchParams.get('search');

  let filtered = [...mockCustomers];
  if (customerId) filtered = filtered.filter(c => c.id === customerId);
  if (segment) filtered = filtered.filter(c => c.segment === segment);
  if (search) {
    const term = search.toLowerCase();
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.company.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term)
    );
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}
