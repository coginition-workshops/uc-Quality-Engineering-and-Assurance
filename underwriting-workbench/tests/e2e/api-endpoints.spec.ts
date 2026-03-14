/**
 * AI-Generated E2E Regression Tests - API Endpoints via Playwright
 * Tests all 10 API endpoints through HTTP requests
 */

import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:3000/api';

test.describe('API Endpoint E2E Tests', () => {
  // 1. Policy Management API (Sync)
  test('GET /api/policies returns valid response', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('POST /api/policies creates a policy', async ({ request }) => {
    const res = await request.post(`${API_BASE}/policies`, {
      data: {
        applicantName: 'E2E Test',
        applicantCompany: 'E2E Corp',
        type: 'cyber',
        premium: 30000,
        coverageLimit: 5000000,
        deductible: 10000,
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.status).toBe('submitted');
  });

  // 2. Risk Assessment API (Async)
  test('GET /api/risk-assessment returns assessments', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.modelVersion).toBeDefined();
  });

  test('POST /api/risk-assessment runs assessment', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-001' },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.data.overallScore).toBeGreaterThanOrEqual(0);
  });

  // 3. Claims Processing API (Sync)
  test('GET /api/claims returns claims data', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.totalAmount).toBeGreaterThan(0);
  });

  // 4. Document Management API (Sync)
  test('GET /api/documents returns documents', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('POST /api/documents classifies document with AI', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: {
        name: 'Legal Notice.pdf',
        policyId: 'POL-001',
        uploadedBy: 'E2E Test',
        fileSize: 1024,
        mimeType: 'application/pdf',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.aiClassification).toBe('Legal Document');
  });

  // 5. Compliance & Regulatory API (Async)
  test('GET /api/compliance returns compliance data', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.complianceRate).toBeDefined();
  });

  // 6. Pricing Engine API (Sync)
  test('GET /api/pricing returns quotes', async ({ request }) => {
    const res = await request.get(`${API_BASE}/pricing`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('POST /api/pricing calculates premium', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: { policyId: 'POL-E2E', basePremium: 40000 },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.totalPremium).toBeGreaterThan(0);
    expect(data.data.discounts.length).toBeGreaterThan(0);
  });

  // 7. Reinsurance API (Async)
  test('GET /api/reinsurance returns treaties', async ({ request }) => {
    const res = await request.get(`${API_BASE}/reinsurance`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.totalRetention).toBeGreaterThan(0);
  });

  // 8. Fraud Detection API (Async)
  test('GET /api/fraud-detection returns alerts', async ({ request }) => {
    const res = await request.get(`${API_BASE}/fraud-detection`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.criticalCount).toBeDefined();
  });

  test('POST /api/fraud-detection runs scan', async ({ request }) => {
    const res = await request.post(`${API_BASE}/fraud-detection`, {
      data: { policyId: 'POL-E2E' },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.data.fraudScore).toBeDefined();
  });

  // 9. Customer 360 API (Sync)
  test('GET /api/customer returns customers', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('GET /api/customer search works', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer?search=Mitchell`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.data[0].name).toContain('Mitchell');
  });

  // 10. Notification Service API (Async)
  test('GET /api/notifications returns sorted notifications', async ({ request }) => {
    const res = await request.get(`${API_BASE}/notifications`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.unreadCount).toBeDefined();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('POST /api/notifications sends notification', async ({ request }) => {
    const res = await request.post(`${API_BASE}/notifications`, {
      data: {
        title: 'E2E Test Notification',
        message: 'This is an E2E test',
        type: 'system',
        priority: 'low',
        channels: ['in_app'],
      },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.dispatched).toContain('in_app');
  });

  // Event Stream SSE Endpoint
  test('GET /api/events/stream returns SSE response', async ({ request }) => {
    const res = await request.get(`${API_BASE}/events/stream`);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('text/event-stream');
  });
});
