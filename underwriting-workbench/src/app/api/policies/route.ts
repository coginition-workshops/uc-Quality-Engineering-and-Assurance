import { NextRequest, NextResponse } from 'next/server';
import { mockPolicies } from '@/lib/mock-data';

// GET /api/policies - Fetch all policies (sync)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const type = searchParams.get('type');
  const assignee = searchParams.get('assignee');
  const priority = searchParams.get('priority');

  let filtered = [...mockPolicies];

  if (status) filtered = filtered.filter(p => p.status === status);
  if (type) filtered = filtered.filter(p => p.type === type);
  if (assignee) filtered = filtered.filter(p => p.assignedUnderwriter === assignee);
  if (priority) filtered = filtered.filter(p => p.priority === priority);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/policies - Create a new policy (sync)
export async function POST(request: NextRequest) {
  const body = await request.json();
  const newPolicy = {
    ...body,
    id: `POL-${String(mockPolicies.length + 1).padStart(3, '0')}`,
    policyNumber: `${body.type?.substring(0, 2).toUpperCase() || 'XX'}-2026-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`,
    status: 'submitted' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    priority: 'medium' as const,
  };

  return NextResponse.json({
    success: true,
    data: newPolicy,
    message: 'Policy created successfully',
    timestamp: new Date().toISOString(),
  }, { status: 201 });
}
