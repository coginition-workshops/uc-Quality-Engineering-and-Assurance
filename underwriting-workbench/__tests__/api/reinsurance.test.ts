/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Reinsurance API
 * Covers: GET /api/reinsurance, POST /api/reinsurance (async)
 */

import { GET, POST } from '@/app/api/reinsurance/route';
import { NextRequest } from 'next/server';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Reinsurance API (Async)', () => {
  describe('GET /api/reinsurance', () => {
    it('returns all reinsurance treaties', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.totalRetention).toBeDefined();
      expect(data.totalRetention).toBeGreaterThan(0);
    });

    it('returns correct treaty schema', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance');
      const res = await GET(req);
      const data = await res.json();

      const treaty = data.data[0];
      expect(treaty).toHaveProperty('id');
      expect(treaty).toHaveProperty('name');
      expect(treaty).toHaveProperty('type');
      expect(treaty).toHaveProperty('reinsurer');
      expect(treaty).toHaveProperty('retentionLimit');
      expect(treaty).toHaveProperty('cessionPercentage');
      expect(treaty).toHaveProperty('status');
    });

    it('filters by status', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance?status=active');
      const res = await GET(req);
      const data = await res.json();

      expect(data.data.length).toBeGreaterThan(0);
      data.data.forEach((t: { status: string }) => {
        expect(t.status).toBe('active');
      });
    });

    it('filters by type', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance?type=quota_share');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((t: { type: string }) => {
        expect(t.type).toBe('quota_share');
      });
    });
  });

  describe('POST /api/reinsurance', () => {
    it('creates a facultative placement request', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance', {
        method: 'POST',
        body: JSON.stringify({
          policyType: 'Commercial Property',
          coverageLimit: 10000000,
          cessionPercentage: 50,
        }),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.async).toBe(true);
      expect(data.data.type).toBe('facultative');
      expect(data.data.status).toBe('pending');
      expect(data.data.retentionLimit).toBe(10000000);
      expect(data.data.cessionPercentage).toBe(50);
    });

    it('uses default values when not provided', async () => {
      const req = createRequest('http://localhost:3000/api/reinsurance', {
        method: 'POST',
        body: JSON.stringify({}),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(data.data.retentionLimit).toBe(5000000);
      expect(data.data.cessionPercentage).toBe(40);
      expect(data.data.name).toContain('Facultative');
    });
  });
});
