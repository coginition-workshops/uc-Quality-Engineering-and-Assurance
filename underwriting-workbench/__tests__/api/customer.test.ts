/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Customer 360 API
 * Covers: GET /api/customer (sync)
 */

import { GET } from '@/app/api/customer/route';
import { NextRequest } from 'next/server';
import { customerTestCases } from '../../tests/data/test-data';

function createRequest(url: string): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'));
}

describe('Customer 360 API (Sync)', () => {
  describe('GET /api/customer', () => {
    it('returns all customers', async () => {
      const req = createRequest('http://localhost:3000/api/customer');
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(Array.isArray(data.data)).toBe(true);
      expect(data.data.length).toBeGreaterThan(0);
    });

    it('returns customers with correct schema', async () => {
      const req = createRequest('http://localhost:3000/api/customer');
      const res = await GET(req);
      const data = await res.json();

      const customer = data.data[0];
      expect(customer).toHaveProperty('id');
      expect(customer).toHaveProperty('name');
      expect(customer).toHaveProperty('company');
      expect(customer).toHaveProperty('email');
      expect(customer).toHaveProperty('phone');
      expect(customer).toHaveProperty('totalPolicies');
      expect(customer).toHaveProperty('totalPremium');
      expect(customer).toHaveProperty('creditScore');
      expect(customer).toHaveProperty('segment');
    });

    test.each(customerTestCases.searchQueries)(
      'search: $name',
      async ({ query, expectedMinResults }) => {
        const url = query
          ? `http://localhost:3000/api/customer?search=${encodeURIComponent(query)}`
          : 'http://localhost:3000/api/customer';
        const req = createRequest(url);
        const res = await GET(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.data.length).toBeGreaterThanOrEqual(expectedMinResults);
      }
    );

    it('filters by customer ID', async () => {
      const req = createRequest('http://localhost:3000/api/customer?id=CUST-001');
      const res = await GET(req);
      const data = await res.json();

      expect(data.data.length).toBe(1);
      expect(data.data[0].id).toBe('CUST-001');
    });

    test.each(customerTestCases.segments)(
      'filters by segment: %s',
      async (segment) => {
        const req = createRequest(`http://localhost:3000/api/customer?segment=${segment}`);
        const res = await GET(req);
        const data = await res.json();

        data.data.forEach((c: { segment: string }) => {
          expect(c.segment).toBe(segment);
        });
      }
    );
  });
});
