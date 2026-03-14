/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Policy Management API
 * Covers: GET /api/policies, POST /api/policies
 */

import { GET, POST } from '@/app/api/policies/route';
import { NextRequest } from 'next/server';
import { policyTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Policy Management API (Sync)', () => {
  describe('GET /api/policies', () => {
    it('returns all policies with success response', async () => {
      const req = createRequest('http://localhost:3000/api/policies');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.total).toBe(data.data.length);
      expect(data.timestamp).toBeDefined();
    });

    it('returns policies with correct schema', async () => {
      const req = createRequest('http://localhost:3000/api/policies');
      const res = await GET(req);
      const data = await res.json();

      const policy = data.data[0];
      expect(policy).toHaveProperty('id');
      expect(policy).toHaveProperty('policyNumber');
      expect(policy).toHaveProperty('applicantName');
      expect(policy).toHaveProperty('applicantCompany');
      expect(policy).toHaveProperty('type');
      expect(policy).toHaveProperty('status');
      expect(policy).toHaveProperty('premium');
      expect(policy).toHaveProperty('coverageLimit');
      expect(policy).toHaveProperty('deductible');
      expect(policy).toHaveProperty('assignedUnderwriter');
      expect(policy).toHaveProperty('priority');
    });

    test.each(policyTestCases.filterTestCases)(
      'filters correctly: $name',
      async ({ params, expectedMinCount }) => {
        const searchParams = new URLSearchParams(params as Record<string, string>);
        const req = createRequest(`http://localhost:3000/api/policies?${searchParams}`);
        const res = await GET(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.data.length).toBeGreaterThanOrEqual(expectedMinCount);

        if (params.status && data.data.length > 0) {
          data.data.forEach((p: { status: string }) => {
            expect(p.status).toBe(params.status);
          });
        }
      }
    );
  });

  describe('POST /api/policies', () => {
    test.each(policyTestCases.validPolicies)(
      'creates policy: $name',
      async ({ input, expectedStatus }) => {
        const req = createRequest('http://localhost:3000/api/policies', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(expectedStatus);
        expect(data.success).toBe(true);
        expect(data.data).toBeDefined();
        expect(data.data.id).toBeDefined();
        expect(data.data.policyNumber).toBeDefined();
        expect(data.data.status).toBe('submitted');
        expect(data.data.applicantName).toBe(input.applicantName);
        expect(data.message).toContain('created');
      }
    );
  });
});
