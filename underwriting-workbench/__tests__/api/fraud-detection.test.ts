/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Fraud Detection API
 * Covers: GET /api/fraud-detection, POST /api/fraud-detection (async)
 */

import { GET, POST } from '@/app/api/fraud-detection/route';
import { NextRequest } from 'next/server';
import { fraudTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Fraud Detection API (Async)', () => {
  describe('GET /api/fraud-detection', () => {
    it('returns all fraud alerts with counts', async () => {
      const req = createRequest('http://localhost:3000/api/fraud-detection');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.criticalCount).toBeDefined();
      expect(data.highCount).toBeDefined();
    });

    it('filters by severity', async () => {
      const req = createRequest('http://localhost:3000/api/fraud-detection?severity=critical');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((a: { severity: string }) => {
        expect(a.severity).toBe('critical');
      });
    });

    it('filters by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/fraud-detection?policyId=POL-005');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((a: { policyId: string }) => {
        expect(a.policyId).toBe('POL-005');
      });
    });
  });

  describe('POST /api/fraud-detection', () => {
    test.each(fraudTestCases.scanRequests)(
      'runs fraud scan: $name',
      async ({ policyId }) => {
        const req = createRequest('http://localhost:3000/api/fraud-detection', {
          method: 'POST',
          body: JSON.stringify({ policyId }),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.async).toBe(true);
        expect(data.data.policyId).toBe(policyId);
        expect(data.data.fraudScore).toBeGreaterThanOrEqual(0);
        expect(data.data.fraudScore).toBeLessThanOrEqual(100);
        expect(fraudTestCases.severityLevels).toContain(data.data.severity);
        expect(Array.isArray(data.data.indicators)).toBe(true);
        expect(data.data.indicators.length).toBeGreaterThan(0);
        expect(data.data.status).toBe('new');
      }
    );
  });
});
