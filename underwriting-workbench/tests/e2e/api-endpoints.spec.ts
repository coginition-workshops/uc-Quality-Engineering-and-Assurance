/**
 * Functional Test Cases: API Endpoints
 * Maps to Excel Test IDs: API-001 through API-028
 * Total: 28 test cases
 */

import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:3000/api';

test.describe('API: Policies (API-001 to API-006)', () => {
  test('API-001: GET /api/policies returns 200 with policies array', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-002: GET /api/policies?status=approved filters by status', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies?status=approved`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    for (const policy of data.data) {
      expect(policy.status).toBe('approved');
    }
  });

  test('API-003: GET /api/policies?type=commercial filters by type', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies?type=commercial`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    for (const policy of data.data) {
      expect(policy.type.toLowerCase()).toBe('commercial');
    }
  });

  test('API-004: POST /api/policies creates a new policy submission', async ({ request }) => {
    const res = await request.post(`${API_BASE}/policies`, {
      data: {
        applicant: 'E2E Test Corp',
        applicantName: 'John Smith',
        applicantCompany: 'E2E Test Corp',
        type: 'commercial',
        coverage: 5000000,
        coverageLimit: 5000000,
        deductible: 50000,
        premium: 45000,
        effectiveDate: '2025-01-01',
        expirationDate: '2026-01-01',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.status).toBe('submitted');
  });

  test('API-005: Policy response has required schema fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    const data = await res.json();
    const policy = data.data[0];
    expect(policy).toHaveProperty('id');
    expect(policy).toHaveProperty('policyNumber');
    expect(policy).toHaveProperty('type');
    expect(policy).toHaveProperty('status');
    expect(policy).toHaveProperty('premium');
    expect(policy).toHaveProperty('coverageLimit');
  });

  test('API-006: GET /api/policies returns policies with createdAt timestamps', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    const data = await res.json();
    // Verify all policies have createdAt field with valid date
    for (const policy of data.data) {
      expect(policy).toHaveProperty('createdAt');
      const date = new Date(policy.createdAt);
      expect(date.getTime()).not.toBeNaN();
    }
  });
});

test.describe('API: Risk Assessment (API-007 to API-011)', () => {
  test('API-007: GET /api/risk-assessment returns assessments', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-008: POST /api/risk-assessment triggers async assessment', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-E2E-TEST', applicant: 'Test Corp' },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.data.overallScore).toBeDefined();
    expect(data.data.overallScore).toBeGreaterThanOrEqual(0);
    expect(data.data.overallScore).toBeLessThanOrEqual(100);
  });

  test('API-009: Risk assessment response has factors array', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment`);
    const data = await res.json();
    const assessment = data.data[0];
    expect(assessment.factors.length).toBeGreaterThan(0);
    expect(assessment.factors[0]).toHaveProperty('name');
    expect(assessment.factors[0]).toHaveProperty('score');
    expect(assessment.factors[0]).toHaveProperty('weight');
  });

  test('API-010: Risk score maps to correct risk level', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-SCORE-TEST' },
    });
    const data = await res.json();
    const score = data.data.overallScore;
    const level = data.data.riskLevel;
    // API uses: very_high (>=80), high (>=60), moderate (>=40), low (>=20), very_low (<20)
    if (score >= 80) expect(level).toBe('very_high');
    else if (score >= 60) expect(level).toBe('high');
    else if (score >= 40) expect(level).toBe('moderate');
    else if (score >= 20) expect(level).toBe('low');
    else expect(level).toBe('very_low');
  });

  test('API-011: Risk assessment includes AI recommendation', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment`);
    const data = await res.json();
    const assessment = data.data[0];
    expect(assessment).toHaveProperty('recommendation');
    expect(assessment).toHaveProperty('confidence');
  });
});

test.describe('API: Claims (API-012 to API-016)', () => {
  test('API-012: GET /api/claims returns claims list', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-013: GET /api/claims?status=open filters open claims', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims?status=open`);
    const data = await res.json();
    for (const claim of data.data) {
      expect(claim.status).toBe('open');
    }
  });

  test('API-014: POST /api/claims files a new claim', async ({ request }) => {
    const res = await request.post(`${API_BASE}/claims`, {
      data: {
        policyId: 'POL-2024-00001',
        claimant: 'E2E Test Claimant',
        claimantName: 'E2E Test Claimant',
        type: 'property_damage',
        amount: 75000,
        description: 'E2E test claim filing',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.status).toBe('open');
    // Reserve field is reserveAmount = amount * 1.5
    expect(data.data.reserveAmount).toBe(Math.round(75000 * 1.5));
  });

  test('API-015: Claim response has required schema fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims`);
    const data = await res.json();
    const claim = data.data[0];
    expect(claim).toHaveProperty('id');
    expect(claim).toHaveProperty('claimNumber');
    expect(claim).toHaveProperty('policyId');
    expect(claim).toHaveProperty('status');
    expect(claim).toHaveProperty('amount');
    expect(claim).toHaveProperty('reserveAmount');
  });

  test('API-016: Claim reserve equals 1.5x claim amount', async ({ request }) => {
    const res = await request.post(`${API_BASE}/claims`, {
      data: {
        policyId: 'POL-RESERVE-TEST',
        claimant: 'Reserve Test',
        claimantName: 'Reserve Test',
        type: 'liability',
        amount: 100000,
        description: 'Reserve calculation test',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.reserveAmount).toBe(150000);
  });
});

test.describe('API: Documents (API-017 to API-022)', () => {
  test('API-017: GET /api/documents returns documents list', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-018: GET /api/documents?category=legal filters by category', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents?category=legal`);
    const data = await res.json();
    for (const doc of data.data) {
      expect(doc.category.toLowerCase()).toBe('legal');
    }
  });

  test('API-019: POST /api/documents uploads and AI-classifies document', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: {
        name: 'E2E_Test_Document.pdf',
        policyId: 'POL-2024-00001',
        uploadedBy: 'E2E Tester',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.aiClassification).toBeDefined();
    // aiConfidence is a decimal between 0 and 1
    expect(data.data.aiConfidence).toBeGreaterThan(0);
  });

  test('API-020: Document AI classification returns valid categories', async ({ request }) => {
    // AI classification returns strings like "Legal Document", "Financial Statement", "Inspection Report", "General Document"
    const validCategories = ['Legal Document', 'Financial Statement', 'Inspection Report', 'General Document'];
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'test.pdf', policyId: 'POL-001', uploadedBy: 'Tester' },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(validCategories).toContain(data.data.aiClassification);
  });

  test('API-021: Document response has required schema fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents`);
    const data = await res.json();
    const doc = data.data[0];
    expect(doc).toHaveProperty('id');
    expect(doc).toHaveProperty('name');
    expect(doc).toHaveProperty('category');
    expect(doc).toHaveProperty('policyId');
    expect(doc).toHaveProperty('uploadedBy');
  });

  test('API-022: Document confidence is between 0 and 1', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'confidence_test.pdf', policyId: 'POL-001', uploadedBy: 'Tester' },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    // aiConfidence is a decimal between 0 and 1 (not 0-100)
    expect(data.data.aiConfidence).toBeGreaterThanOrEqual(0);
    expect(data.data.aiConfidence).toBeLessThanOrEqual(1);
  });
});

test.describe('API: Compliance (API-023 to API-025)', () => {
  test('API-023: GET /api/compliance returns compliance checks', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.complianceRate).toBeDefined();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-024: Compliance response has required structure', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    const data = await res.json();
    const check = data.data[0];
    expect(check).toHaveProperty('id');
    expect(check).toHaveProperty('regulation');
    expect(check).toHaveProperty('status');
    expect(check).toHaveProperty('jurisdiction');
    expect(check).toHaveProperty('policyId');
  });

  test('API-025: Compliance rate is a valid percentage between 0 and 100', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    const data = await res.json();
    expect(data.complianceRate).toBeGreaterThanOrEqual(0);
    expect(data.complianceRate).toBeLessThanOrEqual(100);
  });
});

test.describe('API: Pricing (API-026 to API-028)', () => {
  test('API-026: GET /api/pricing returns pricing quotes', async ({ request }) => {
    const res = await request.get(`${API_BASE}/pricing`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('API-027: POST /api/pricing calculates premium with correct structure', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: {
        policyId: 'POL-2024-00001',
        coverage: 5000000,
        deductible: 50000,
        riskScore: 65,
      },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.basePremium).toBeDefined();
    expect(data.data.adjustedPremium).toBeDefined();
    expect(data.data.totalPremium).toBeDefined();
    expect(data.data.totalPremium).toBeGreaterThan(0);
  });

  test('API-028: Pricing response includes discounts and surcharges arrays', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: {
        policyId: 'POL-PRICING-TEST',
        coverage: 2000000,
        deductible: 25000,
        riskScore: 45,
      },
    });
    const data = await res.json();
    expect(Array.isArray(data.data.discounts)).toBe(true);
    expect(Array.isArray(data.data.surcharges)).toBe(true);
  });
});
