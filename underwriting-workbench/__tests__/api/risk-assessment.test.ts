/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Risk Assessment API
 * Covers: GET /api/risk-assessment, POST /api/risk-assessment (async)
 */

import { GET, POST } from '@/app/api/risk-assessment/route';
import { NextRequest } from 'next/server';
import { riskTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Risk Assessment API (Async)', () => {
  describe('GET /api/risk-assessment', () => {
    it('returns all risk assessments', async () => {
      const req = createRequest('http://localhost:3000/api/risk-assessment');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
      expect(data.modelVersion).toBeDefined();
      expect(data.processingTime).toBeDefined();
    });

    it('returns risk assessments with correct schema', async () => {
      const req = createRequest('http://localhost:3000/api/risk-assessment');
      const res = await GET(req);
      const data = await res.json();

      const assessment = data.data[0];
      expect(assessment).toHaveProperty('id');
      expect(assessment).toHaveProperty('policyId');
      expect(assessment).toHaveProperty('overallScore');
      expect(assessment).toHaveProperty('riskLevel');
      expect(assessment).toHaveProperty('factors');
      expect(assessment).toHaveProperty('recommendation');
      expect(assessment).toHaveProperty('confidence');
      expect(Array.isArray(assessment.factors)).toBe(true);
      expect(assessment.factors.length).toBeGreaterThan(0);
    });

    it('filters by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/risk-assessment?policyId=POL-001');
      const res = await GET(req);
      const data = await res.json();

      expect(data.data.length).toBeGreaterThan(0);
      data.data.forEach((a: { policyId: string }) => {
        expect(a.policyId).toBe('POL-001');
      });
    });
  });

  describe('POST /api/risk-assessment', () => {
    test.each(riskTestCases.assessmentRequests)(
      'assesses risk: $name',
      async ({ policyId, expectedScoreRange }) => {
        const req = createRequest('http://localhost:3000/api/risk-assessment', {
          method: 'POST',
          body: JSON.stringify({ policyId }),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.async).toBe(true);
        expect(data.data.policyId).toBe(policyId);
        expect(data.data.overallScore).toBeGreaterThanOrEqual(expectedScoreRange[0]);
        expect(data.data.overallScore).toBeLessThanOrEqual(expectedScoreRange[1]);
        expect(data.data.riskLevel).toBeDefined();
        expect(data.data.factors.length).toBe(riskTestCases.expectedFactorNames.length);
        expect(data.data.confidence).toBeGreaterThan(0);
        expect(data.data.confidence).toBeLessThanOrEqual(1);
      }
    );

    it('returns valid risk levels based on score', async () => {
      const req = createRequest('http://localhost:3000/api/risk-assessment', {
        method: 'POST',
        body: JSON.stringify({ policyId: 'POL-TEST' }),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(riskTestCases.riskLevels).toContain(data.data.riskLevel);
    });

    it('returns recommendation based on risk score', async () => {
      const req = createRequest('http://localhost:3000/api/risk-assessment', {
        method: 'POST',
        body: JSON.stringify({ policyId: 'POL-TEST' }),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(data.data.recommendation).toBeDefined();
      expect(typeof data.data.recommendation).toBe('string');
      expect(data.data.recommendation.length).toBeGreaterThan(0);
    });
  });
});
