/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Document Management API
 * Covers: GET /api/documents, POST /api/documents (sync with AI classification)
 */

import { GET, POST } from '@/app/api/documents/route';
import { NextRequest } from 'next/server';
import { documentTestCases } from '../../tests/data/test-data';

function createRequest(url: string, options?: RequestInit): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), options);
}

describe('Document Management API (Sync)', () => {
  describe('GET /api/documents', () => {
    it('returns all documents', async () => {
      const req = createRequest('http://localhost:3000/api/documents');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
    });

    it('filters documents by policyId', async () => {
      const req = createRequest('http://localhost:3000/api/documents?policyId=POL-001');
      const res = await GET(req);
      const data = await res.json();

      expect(data.data.length).toBeGreaterThan(0);
      data.data.forEach((d: { policyId: string }) => {
        expect(d.policyId).toBe('POL-001');
      });
    });

    test.each(documentTestCases.documentCategories)(
      'filters by category: %s',
      async (category) => {
        const req = createRequest(`http://localhost:3000/api/documents?category=${category}`);
        const res = await GET(req);
        const data = await res.json();

        expect(data.success).toBe(true);
        data.data.forEach((d: { category: string }) => {
          expect(d.category).toBe(category);
        });
      }
    );
  });

  describe('POST /api/documents', () => {
    test.each(documentTestCases.validDocuments)(
      'uploads and classifies: $name',
      async ({ input, expectedClassification }) => {
        const req = createRequest('http://localhost:3000/api/documents', {
          method: 'POST',
          body: JSON.stringify(input),
        });
        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(201);
        expect(data.success).toBe(true);
        expect(data.data.id).toBeDefined();
        expect(data.data.status).toBe('pending_review');
        expect(data.data.aiClassification).toBe(expectedClassification);
        expect(data.data.aiConfidence).toBeGreaterThan(0.8);
        expect(data.data.aiConfidence).toBeLessThanOrEqual(1);
        expect(data.data.uploadedAt).toBeDefined();
      }
    );
  });
});
