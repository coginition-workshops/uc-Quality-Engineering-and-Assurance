/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Claims Processing API
 * Covers: GET /api/claims, POST /api/claims (sync)
 */

import { GET, POST } from '@/app/api/claims/route';
import { NextRequest } from 'next/server';
import { claimsTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Claims Processing API (Sync)', () => {
  describe('GET /api/claims', () => {
    it('returns all claims with aggregated data', async () => {
      const req = createRequest('http://localhost:3000/api/claims');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.totalAmount).toBeDefined();
      expect(data.totalReserve).toBeDefined();
      expect(data.totalAmount).toBeGreaterThan(0);
      expect(data.totalReserve).toBeGreaterThanOrEqual(data.totalAmount);
    });

    it('filters claims by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/claims?policyId=POL-004');
      const res = await GET(req);
      const data = await res.json();

      expect(data.data.length).toBeGreaterThan(0);
      data.data.forEach((c: { policyId: string }) => {
        expect(c.policyId).toBe('POL-004');
      });
    });

    it('filters claims by status', async () => {
      const req = createRequest('http://localhost:3000/api/claims?status=open');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((c: { status: string }) => {
        expect(c.status).toBe('open');
      });
    });
  });

  describe('POST /api/claims', () => {
    test.each(claimsTestCases.validClaims)(
      'files claim: $name',
      async ({ input, expectedStatus }) => {
        const req = createRequest('http://localhost:3000/api/claims', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(expectedStatus);
        expect(data.success).toBe(true);
        expect(data.data.id).toBeDefined();
        expect(data.data.claimNumber).toBeDefined();
        expect(data.data.status).toBe('open');
        expect(data.data.claimantName).toBe(input.claimantName);
        expect(data.data.filedDate).toBeDefined();
      }
    );

    it('sets reserve amount to 1.5x claim amount', async () => {
      const req = createRequest('http://localhost:3000/api/claims', {
        method: 'POST',
        body: JSON.stringify({
          policyId: 'POL-001',
          claimantName: 'Test',
          type: 'Test',
          amount: 100000,
          description: 'Test claim',
        }),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(data.data.reserveAmount).toBe(150000);
    });
  });
});
