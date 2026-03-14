import { NextRequest, NextResponse } from 'next/server';
import { mockDocuments } from '@/lib/mock-data';

// GET /api/documents - Fetch documents (sync)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const policyId = searchParams.get('policyId');
  const category = searchParams.get('category');
  const status = searchParams.get('status');

  let filtered = [...mockDocuments];
  if (policyId) filtered = filtered.filter(d => d.policyId === policyId);
  if (category) filtered = filtered.filter(d => d.category === category);
  if (status) filtered = filtered.filter(d => d.status === status);

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/documents - Upload/register a document (sync with AI classification)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate AI document classification
  const categories = ['application', 'endorsement', 'loss_run', 'financial', 'inspection', 'correspondence', 'legal'];
  const aiClassification = body.name?.includes('Legal') ? 'Legal Document' :
    body.name?.includes('Financial') ? 'Financial Statement' :
    body.name?.includes('Inspection') ? 'Inspection Report' : 'General Document';

  const newDoc = {
    id: `DOC-${String(Math.floor(Math.random() * 10000)).padStart(3, '0')}`,
    status: 'pending_review' as const,
    uploadedAt: new Date().toISOString(),
    aiClassification,
    aiConfidence: 0.85 + Math.random() * 0.1,
    category: categories[Math.floor(Math.random() * categories.length)],
    ...body,
  };

  return NextResponse.json({
    success: true,
    data: newDoc,
    message: 'Document uploaded and classified',
    timestamp: new Date().toISOString(),
  }, { status: 201 });
}
