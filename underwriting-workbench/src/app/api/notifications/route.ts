import { NextRequest, NextResponse } from 'next/server';
import { mockNotifications } from '@/lib/mock-data';

// GET /api/notifications - Fetch notifications (async simulation)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const unreadOnly = searchParams.get('unread') === 'true';
  const priority = searchParams.get('priority');

  // Simulate async notification service
  await new Promise(resolve => setTimeout(resolve, 200));

  let filtered = [...mockNotifications];
  if (unreadOnly) filtered = filtered.filter(n => !n.read);
  if (priority) filtered = filtered.filter(n => n.priority === priority);

  // Sort by creation date descending
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
    unreadCount: filtered.filter(n => !n.read).length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/notifications - Send notification (async)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Simulate async multi-channel notification dispatch
  await new Promise(resolve => setTimeout(resolve, 300));

  const notification = {
    ...body,
    id: `NOT-${String(Math.floor(Math.random() * 10000)).padStart(3, '0')}`,
    read: false,
    createdAt: new Date().toISOString(),
    channels: body.channels || ['in_app'],
    priority: body.priority || 'normal',
  };

  return NextResponse.json({
    success: true,
    data: notification,
    async: true,
    dispatched: notification.channels,
    message: 'Notification sent successfully',
    timestamp: new Date().toISOString(),
  });
}
