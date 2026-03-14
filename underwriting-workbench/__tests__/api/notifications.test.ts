/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Notification Service API
 * Covers: GET /api/notifications, POST /api/notifications (async)
 */

import { GET, POST } from '@/app/api/notifications/route';
import { NextRequest } from 'next/server';
import { notificationTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Notification Service API (Async)', () => {
  describe('GET /api/notifications', () => {
    it('returns all notifications sorted by date', async () => {
      const req = createRequest('http://localhost:3000/api/notifications');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.unreadCount).toBeDefined();

      // Verify sorted by date descending
      for (let i = 1; i < data.data.length; i++) {
        const prev = new Date(data.data[i - 1].createdAt).getTime();
        const curr = new Date(data.data[i].createdAt).getTime();
        expect(prev).toBeGreaterThanOrEqual(curr);
      }
    });

    it('filters unread notifications', async () => {
      const req = createRequest('http://localhost:3000/api/notifications?unread=true');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((n: { read: boolean }) => {
        expect(n.read).toBe(false);
      });
    });
  });

  describe('POST /api/notifications', () => {
    test.each(notificationTestCases.validNotifications)(
      'sends notification: $name',
      async ({ input }) => {
        const req = createRequest('http://localhost:3000/api/notifications', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.async).toBe(true);
        expect(data.data.title).toBe(input.title);
        expect(data.data.message).toBe(input.message);
        expect(data.data.read).toBe(false);
        expect(data.data.channels).toEqual(input.channels);
        expect(data.dispatched).toEqual(input.channels);
      }
    );
  });
});
