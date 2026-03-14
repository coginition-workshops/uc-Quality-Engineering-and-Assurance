/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Compliance & Regulatory API
 * Covers: GET /api/compliance, POST /api/compliance (async)
 */

import { GET, POST } from '@/app/api/compliance/route';
import { NextRequest } from 'next/server';
import { complianceTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Compliance & Regulatory API (Async)', () => {
  describe('GET /api/compliance', () => {
    it('returns all compliance checks with rate', async () => {
      const req = createRequest('http://localhost:3000/api/compliance');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.complianceRate).toBeDefined();
      expect(data.complianceRate).toBeGreaterThanOrEqual(0);
      expect(data.complianceRate).toBeLessThanOrEqual(100);
    });

    it('filters by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/compliance?policyId=POL-001');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((c: { policyId: string }) => {
        expect(c.policyId).toBe('POL-001');
      });
    });

    it('filters by status', async () => {
      const req = createRequest('http://localhost:3000/api/compliance?status=compliant');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((c: { status: string }) => {
        expect(c.status).toBe('compliant');
      });
    });
  });

  describe('POST /api/compliance', () => {
    test.each(complianceTestCases.complianceRequests)(
      'runs compliance check: $name',
      async ({ input }) => {
        const req = createRequest('http://localhost:3000/api/compliance', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.async).toBe(true);
        expect(data.data.policyId).toBe(input.policyId);
        expect(data.data.regulation).toBe(input.regulation);
        expect(data.data.jurisdiction).toBe(input.jurisdiction);
        expect(complianceTestCases.complianceStatuses).toContain(data.data.status);
        expect(Array.isArray(data.data.findings)).toBe(true);
        expect(data.data.findings.length).toBeGreaterThan(0);
      }
    );
  });
});
