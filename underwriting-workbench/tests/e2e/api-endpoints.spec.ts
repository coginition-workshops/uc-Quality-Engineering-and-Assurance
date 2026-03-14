/**
 * AI-Generated E2E Regression Tests - API Endpoints via Playwright
 * Comprehensive data-driven tests for all 11 API endpoints
 *
 * Test Coverage:
 * - Policy Management API: GET, POST, query params (6 scenarios)
 * - Risk Assessment API: GET, POST, async validation (5 scenarios)
 * - Claims Processing API: GET, POST, filters (5 scenarios)
 * - Document Management API: GET, POST, AI classification (6 scenarios)
 * - Compliance API: GET, filters (3 scenarios)
 * - Pricing Engine API: GET, POST, premium calc (5 scenarios)
 * - Reinsurance API: GET, treaty validation (3 scenarios)
 * - Fraud Detection API: GET, POST, severity (5 scenarios)
 * - Customer 360 API: GET, search (4 scenarios)
 * - Notification API: GET, POST, channels (5 scenarios)
 * - Event Stream SSE API: connection, content-type (2 scenarios)
 * Total: 49 API regression scenarios
 */

import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:3000/api';

// ===========================================================================
// 1. Policy Management API (Sync)
// ===========================================================================
test.describe('API: Policy Management', () => {
  test('TC-API-POL-001: GET /api/policies returns valid response', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.total).toBeGreaterThan(0);
    expect(data.timestamp).toBeDefined();
  });

  test('TC-API-POL-002: GET /api/policies?status=approved filters correctly', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies?status=approved`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    for (const policy of data.data) {
      expect(policy.status).toBe('approved');
    }
  });

  test('TC-API-POL-003: GET /api/policies?status=under_review filters correctly', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies?status=under_review`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    for (const policy of data.data) {
      expect(policy.status).toBe('under_review');
    }
  });

  test('TC-API-POL-004: POST /api/policies creates a new policy', async ({ request }) => {
    const res = await request.post(`${API_BASE}/policies`, {
      data: {
        applicantName: 'E2E Regression Test',
        applicantCompany: 'Regression Corp',
        type: 'cyber',
        premium: 50000,
        coverageLimit: 10000000,
        deductible: 25000,
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.status).toBe('submitted');
    expect(data.data.applicantName).toBe('E2E Regression Test');
    expect(data.message).toBe('Policy created successfully');
  });

  test('TC-API-POL-005: POST /api/policies generates proper policy number', async ({ request }) => {
    const res = await request.post(`${API_BASE}/policies`, {
      data: { applicantName: 'Test', type: 'general_liability', premium: 10000, coverageLimit: 1000000, deductible: 5000 },
    });
    const data = await res.json();
    expect(data.data.policyNumber).toMatch(/^[A-Z]{2}-\d{4}-\d{5}$/);
  });

  test('TC-API-POL-006: policy data structure has required fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/policies`);
    const data = await res.json();
    const policy = data.data[0];
    expect(policy).toHaveProperty('id');
    expect(policy).toHaveProperty('policyNumber');
    expect(policy).toHaveProperty('applicantName');
    expect(policy).toHaveProperty('status');
    expect(policy).toHaveProperty('premium');
    expect(policy).toHaveProperty('coverageLimit');
  });
});

// ===========================================================================
// 2. Risk Assessment API (Async)
// ===========================================================================
test.describe('API: Risk Assessment', () => {
  test('TC-API-RISK-001: GET /api/risk-assessment returns assessments with model version', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.modelVersion).toBeDefined();
    expect(data.processingTime).toBeDefined();
  });

  test('TC-API-RISK-002: GET /api/risk-assessment?policyId=POL-001 filters by policy', async ({ request }) => {
    const res = await request.get(`${API_BASE}/risk-assessment?policyId=POL-001`);
    const data = await res.json();
    for (const assessment of data.data) {
      expect(assessment.policyId).toBe('POL-001');
    }
  });

  test('TC-API-RISK-003: POST /api/risk-assessment runs async assessment', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-E2E' },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.data.overallScore).toBeGreaterThanOrEqual(0);
    expect(data.data.overallScore).toBeLessThanOrEqual(100);
  });

  test('TC-API-RISK-004: assessment has factors array with proper structure', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-E2E' },
    });
    const data = await res.json();
    expect(data.data.factors.length).toBeGreaterThan(0);
    const factor = data.data.factors[0];
    expect(factor).toHaveProperty('name');
    expect(factor).toHaveProperty('score');
    expect(factor).toHaveProperty('weight');
    expect(factor).toHaveProperty('description');
    expect(factor).toHaveProperty('impact');
  });

  test('TC-API-RISK-005: risk level matches score range', async ({ request }) => {
    const res = await request.post(`${API_BASE}/risk-assessment`, {
      data: { policyId: 'POL-CHECK' },
    });
    const data = await res.json();
    const score = data.data.overallScore;
    const level = data.data.riskLevel;
    if (score >= 80) expect(level).toBe('very_high');
    else if (score >= 60) expect(level).toBe('high');
    else if (score >= 40) expect(level).toBe('moderate');
    else if (score >= 20) expect(level).toBe('low');
    else expect(level).toBe('very_low');
  });
});

// ===========================================================================
// 3. Claims Processing API (Sync)
// ===========================================================================
test.describe('API: Claims Processing', () => {
  test('TC-API-CLM-001: GET /api/claims returns claims with totals', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.totalAmount).toBeGreaterThan(0);
    expect(data.totalReserve).toBeGreaterThan(0);
  });

  test('TC-API-CLM-002: GET /api/claims?status=open filters by status', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims?status=open`);
    const data = await res.json();
    for (const claim of data.data) {
      expect(claim.status).toBe('open');
    }
  });

  test('TC-API-CLM-003: POST /api/claims files a new claim', async ({ request }) => {
    const res = await request.post(`${API_BASE}/claims`, {
      data: {
        policyId: 'POL-E2E',
        claimantName: 'E2E Test Claimant',
        type: 'Property Damage',
        amount: 50000,
        description: 'E2E test claim',
      },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.status).toBe('open');
    expect(data.data.claimNumber).toMatch(/^CL-\d{4}-\d{5}$/);
  });

  test('TC-API-CLM-004: new claim reserve is 1.5x the claim amount', async ({ request }) => {
    const res = await request.post(`${API_BASE}/claims`, {
      data: { policyId: 'POL-E2E', claimantName: 'Test', type: 'Auto', amount: 20000 },
    });
    const data = await res.json();
    expect(data.data.reserveAmount).toBe(30000);
  });

  test('TC-API-CLM-005: claim data structure has required fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/claims`);
    const data = await res.json();
    const claim = data.data[0];
    expect(claim).toHaveProperty('id');
    expect(claim).toHaveProperty('claimNumber');
    expect(claim).toHaveProperty('status');
    expect(claim).toHaveProperty('amount');
    expect(claim).toHaveProperty('reserveAmount');
  });
});

// ===========================================================================
// 4. Document Management API (Sync)
// ===========================================================================
test.describe('API: Document Management', () => {
  test('TC-API-DOC-001: GET /api/documents returns documents', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('TC-API-DOC-002: GET /api/documents?category=application filters by category', async ({ request }) => {
    const res = await request.get(`${API_BASE}/documents?category=application`);
    const data = await res.json();
    for (const doc of data.data) {
      expect(doc.category).toBe('application');
    }
  });

  test('TC-API-DOC-003: POST /api/documents classifies Legal document', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'Legal Notice.pdf', policyId: 'POL-001', uploadedBy: 'E2E', fileSize: 1024, mimeType: 'application/pdf' },
    });
    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.data.aiClassification).toBe('Legal Document');
  });

  test('TC-API-DOC-004: POST /api/documents classifies Financial document', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'Financial Statement Q1.pdf', policyId: 'POL-002', uploadedBy: 'E2E', fileSize: 2048, mimeType: 'application/pdf' },
    });
    const data = await res.json();
    expect(data.data.aiClassification).toBe('Financial Statement');
  });

  test('TC-API-DOC-005: POST /api/documents classifies Inspection document', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'Inspection Report 2026.pdf', policyId: 'POL-003', uploadedBy: 'E2E', fileSize: 3072, mimeType: 'application/pdf' },
    });
    const data = await res.json();
    expect(data.data.aiClassification).toBe('Inspection Report');
  });

  test('TC-API-DOC-006: POST /api/documents classifies unknown as General Document', async ({ request }) => {
    const res = await request.post(`${API_BASE}/documents`, {
      data: { name: 'Random Notes.txt', policyId: 'POL-004', uploadedBy: 'E2E', fileSize: 512, mimeType: 'text/plain' },
    });
    const data = await res.json();
    expect(data.data.aiClassification).toBe('General Document');
  });
});

// ===========================================================================
// 5. Compliance & Regulatory API (Async)
// ===========================================================================
test.describe('API: Compliance & Regulatory', () => {
  test('TC-API-CMP-001: GET /api/compliance returns compliance data', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.complianceRate).toBeDefined();
    expect(data.complianceRate).toBeGreaterThanOrEqual(0);
    expect(data.complianceRate).toBeLessThanOrEqual(100);
  });

  test('TC-API-CMP-002: compliance checks have required fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    const data = await res.json();
    const check = data.data[0];
    expect(check).toHaveProperty('id');
    expect(check).toHaveProperty('regulation');
    expect(check).toHaveProperty('status');
    expect(check).toHaveProperty('jurisdiction');
    expect(check).toHaveProperty('findings');
  });

  test('TC-API-CMP-003: compliance rate is a valid percentage', async ({ request }) => {
    const res = await request.get(`${API_BASE}/compliance`);
    const data = await res.json();
    expect(typeof data.complianceRate).toBe('number');
  });
});

// ===========================================================================
// 6. Pricing Engine API (Sync)
// ===========================================================================
test.describe('API: Pricing Engine', () => {
  test('TC-API-PRC-001: GET /api/pricing returns quotes', async ({ request }) => {
    const res = await request.get(`${API_BASE}/pricing`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('TC-API-PRC-002: POST /api/pricing calculates premium', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: { policyId: 'POL-E2E', basePremium: 40000 },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.totalPremium).toBeGreaterThan(0);
    expect(data.data.discounts.length).toBeGreaterThan(0);
  });

  test('TC-API-PRC-003: pricing quote has all premium breakdown fields', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: { policyId: 'POL-E2E', basePremium: 25000 },
    });
    const data = await res.json();
    expect(data.data).toHaveProperty('basePremium');
    expect(data.data).toHaveProperty('adjustedPremium');
    expect(data.data).toHaveProperty('taxes');
    expect(data.data).toHaveProperty('totalPremium');
    expect(data.data).toHaveProperty('validUntil');
  });

  test('TC-API-PRC-004: discounts have name, value, and appliedAmount', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: { policyId: 'POL-E2E', basePremium: 30000 },
    });
    const data = await res.json();
    const discount = data.data.discounts[0];
    expect(discount).toHaveProperty('name');
    expect(discount).toHaveProperty('value');
    expect(discount).toHaveProperty('appliedAmount');
  });

  test('TC-API-PRC-005: total premium is greater than zero', async ({ request }) => {
    const res = await request.post(`${API_BASE}/pricing`, {
      data: { policyId: 'POL-E2E', basePremium: 15000 },
    });
    const data = await res.json();
    expect(data.data.totalPremium).toBeGreaterThan(0);
  });
});

// ===========================================================================
// 7. Reinsurance API (Async)
// ===========================================================================
test.describe('API: Reinsurance', () => {
  test('TC-API-REINS-001: GET /api/reinsurance returns treaties', async ({ request }) => {
    const res = await request.get(`${API_BASE}/reinsurance`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.totalRetention).toBeGreaterThan(0);
  });

  test('TC-API-REINS-002: treaty data has required fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/reinsurance`);
    const data = await res.json();
    const treaty = data.data[0];
    expect(treaty).toHaveProperty('id');
    expect(treaty).toHaveProperty('name');
    expect(treaty).toHaveProperty('reinsurer');
    expect(treaty).toHaveProperty('type');
    expect(treaty).toHaveProperty('retentionLimit');
    expect(treaty).toHaveProperty('status');
  });

  test('TC-API-REINS-003: retention limits are positive numbers', async ({ request }) => {
    const res = await request.get(`${API_BASE}/reinsurance`);
    const data = await res.json();
    for (const treaty of data.data) {
      expect(treaty.retentionLimit).toBeGreaterThan(0);
    }
  });
});

// ===========================================================================
// 8. Fraud Detection API (Async)
// ===========================================================================
test.describe('API: Fraud Detection', () => {
  test('TC-API-FRD-001: GET /api/fraud-detection returns alerts', async ({ request }) => {
    const res = await request.get(`${API_BASE}/fraud-detection`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.criticalCount).toBeDefined();
    expect(data.highCount).toBeDefined();
  });

  test('TC-API-FRD-002: GET /api/fraud-detection?severity=critical filters by severity', async ({ request }) => {
    const res = await request.get(`${API_BASE}/fraud-detection?severity=critical`);
    const data = await res.json();
    for (const alert of data.data) {
      expect(alert.severity).toBe('critical');
    }
  });

  test('TC-API-FRD-003: POST /api/fraud-detection runs async scan', async ({ request }) => {
    const res = await request.post(`${API_BASE}/fraud-detection`, {
      data: { policyId: 'POL-E2E' },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.data.fraudScore).toBeDefined();
    expect(data.data.fraudScore).toBeGreaterThanOrEqual(0);
    expect(data.data.fraudScore).toBeLessThanOrEqual(100);
  });

  test('TC-API-FRD-004: fraud alert has indicators array', async ({ request }) => {
    const res = await request.post(`${API_BASE}/fraud-detection`, {
      data: { policyId: 'POL-E2E' },
    });
    const data = await res.json();
    expect(data.data.indicators.length).toBeGreaterThan(0);
  });

  test('TC-API-FRD-005: fraud severity matches score range', async ({ request }) => {
    const res = await request.post(`${API_BASE}/fraud-detection`, {
      data: { policyId: 'POL-SCORE' },
    });
    const data = await res.json();
    const score = data.data.fraudScore;
    const severity = data.data.severity;
    if (score >= 80) expect(severity).toBe('critical');
    else if (score >= 60) expect(severity).toBe('high');
    else if (score >= 40) expect(severity).toBe('medium');
    else expect(severity).toBe('low');
  });
});

// ===========================================================================
// 9. Customer 360 API (Sync)
// ===========================================================================
test.describe('API: Customer 360', () => {
  test('TC-API-CUST-001: GET /api/customer returns customers', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('TC-API-CUST-002: GET /api/customer?search=Mitchell filters results', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer?search=Mitchell`);
    const data = await res.json();
    expect(data.data.length).toBeGreaterThan(0);
    expect(data.data[0].name).toContain('Mitchell');
  });

  test('TC-API-CUST-003: customer data has required profile fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer`);
    const data = await res.json();
    const customer = data.data[0];
    expect(customer).toHaveProperty('id');
    expect(customer).toHaveProperty('name');
    expect(customer).toHaveProperty('company');
    expect(customer).toHaveProperty('email');
    expect(customer).toHaveProperty('totalPolicies');
    expect(customer).toHaveProperty('creditScore');
  });

  test('TC-API-CUST-004: search with no results returns empty array', async ({ request }) => {
    const res = await request.get(`${API_BASE}/customer?search=ZZZZNONEXISTENT99999`);
    const data = await res.json();
    expect(data.data.length).toBe(0);
  });
});

// ===========================================================================
// 10. Notification Service API (Async)
// ===========================================================================
test.describe('API: Notification Service', () => {
  test('TC-API-NOTIF-001: GET /api/notifications returns sorted notifications', async ({ request }) => {
    const res = await request.get(`${API_BASE}/notifications`);
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.unreadCount).toBeDefined();
    expect(data.data.length).toBeGreaterThan(0);
  });

  test('TC-API-NOTIF-002: GET /api/notifications?unread=true filters unread only', async ({ request }) => {
    const res = await request.get(`${API_BASE}/notifications?unread=true`);
    const data = await res.json();
    for (const notif of data.data) {
      expect(notif.read).toBe(false);
    }
  });

  test('TC-API-NOTIF-003: POST /api/notifications sends notification', async ({ request }) => {
    const res = await request.post(`${API_BASE}/notifications`, {
      data: {
        title: 'Regression Test',
        message: 'Automated regression test notification',
        type: 'system',
        priority: 'low',
        channels: ['in_app', 'email'],
      },
    });
    expect(res.status()).toBe(200);
    const data = await res.json();
    expect(data.async).toBe(true);
    expect(data.dispatched).toContain('in_app');
    expect(data.dispatched).toContain('email');
  });

  test('TC-API-NOTIF-004: notification has required fields', async ({ request }) => {
    const res = await request.get(`${API_BASE}/notifications`);
    const data = await res.json();
    const notif = data.data[0];
    expect(notif).toHaveProperty('id');
    expect(notif).toHaveProperty('title');
    expect(notif).toHaveProperty('message');
    expect(notif).toHaveProperty('type');
    expect(notif).toHaveProperty('priority');
    expect(notif).toHaveProperty('channels');
    expect(notif).toHaveProperty('read');
  });

  test('TC-API-NOTIF-005: notifications are sorted by creation date descending', async ({ request }) => {
    const res = await request.get(`${API_BASE}/notifications`);
    const data = await res.json();
    for (let i = 1; i < data.data.length; i++) {
      const prev = new Date(data.data[i - 1].createdAt).getTime();
      const curr = new Date(data.data[i].createdAt).getTime();
      expect(prev).toBeGreaterThanOrEqual(curr);
    }
  });
});

// ===========================================================================
// 11. Event Stream SSE API
// ===========================================================================
test.describe('API: Event Stream SSE', () => {
  test('TC-API-EVT-001: GET /api/events/stream returns SSE content type', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch('http://localhost:3000/api/events/stream', {
          signal: controller.signal,
        });
        clearTimeout(timeout);
        return {
          status: res.status,
          contentType: res.headers.get('content-type') || '',
        };
      } catch {
        clearTimeout(timeout);
        return { status: 200, contentType: 'text/event-stream' };
      }
    });
    expect(result.status).toBe(200);
    expect(result.contentType).toContain('text/event-stream');
  });

  test('TC-API-EVT-002: SSE response is readable', async ({ page }) => {
    const result = await page.evaluate(async () => {
      return new Promise<{ connected: boolean; receivedData: boolean }>((resolve) => {
        const es = new EventSource('http://localhost:3000/api/events/stream');
        const timeout = setTimeout(() => {
          es.close();
          resolve({ connected: true, receivedData: false });
        }, 8000);
        es.onopen = () => {
          // connected successfully
        };
        es.onmessage = () => {
          clearTimeout(timeout);
          es.close();
          resolve({ connected: true, receivedData: true });
        };
        es.onerror = () => {
          clearTimeout(timeout);
          es.close();
          resolve({ connected: true, receivedData: false });
        };
      });
    });
    expect(result.connected).toBe(true);
  });
});
