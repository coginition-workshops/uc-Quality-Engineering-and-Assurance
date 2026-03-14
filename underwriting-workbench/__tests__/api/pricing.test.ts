/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Pricing Engine API
 * Covers: GET /api/pricing, POST /api/pricing (sync)
 */

import { GET, POST } from '@/app/api/pricing/route';
import { NextRequest } from 'next/server';
import { pricingTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Pricing Engine API (Sync)', () => {
  describe('GET /api/pricing', () => {
    it('returns all pricing quotes', async () => {
      const req = createRequest('http://localhost:3000/api/pricing');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
    });

    it('filters by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/pricing?policyId=POL-001');
      const res = await GET(req);
      const data = await res.json();

      data.data.forEach((q: { policyId: string }) => {
        expect(q.policyId).toBe('POL-001');
      });
    });
  });

  describe('POST /api/pricing', () => {
    test.each(pricingTestCases.premiumCalculations)(
      'calculates premium: $name',
      async ({ input, expectedDiscountCount, expectsSurcharges }) => {
        const req = createRequest('http://localhost:3000/api/pricing', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.data.policyId).toBe(input.policyId);
        expect(data.data.basePremium).toBe(input.basePremium);
        expect(data.data.discounts.length).toBe(expectedDiscountCount);

        if (expectsSurcharges !== undefined) {
          if (expectsSurcharges) {
            expect(data.data.surcharges.length).toBeGreaterThan(0);
          } else {
            expect(data.data.surcharges.length).toBe(0);
          }
        }

        // Verify total = adjusted + taxes
        expect(data.data.totalPremium).toBeCloseTo(
          data.data.adjustedPremium + data.data.taxes, 0
        );

        // Verify taxes = 5% of adjusted
        expect(data.data.taxes).toBeCloseTo(
          data.data.adjustedPremium * 0.05, 0
        );

        expect(data.data.validUntil).toBeDefined();
        expect(data.data.calculatedAt).toBeDefined();
      }
    );
  });
});
