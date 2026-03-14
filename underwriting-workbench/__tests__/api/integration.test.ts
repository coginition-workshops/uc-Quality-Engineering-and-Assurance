/**
 * @jest-environment node
 */
/**
 * AI-Generated Data-Driven Regression Tests - Cross-API Integration Tests
 * Tests end-to-end workflows spanning multiple API services
 */

import { POST as createPolicy } from '@/app/api/policies/route';
import { POST as assessRisk } from '@/app/api/risk-assessment/route';
import { POST as checkCompliance } from '@/app/api/compliance/route';
import { POST as calculatePricing } from '@/app/api/pricing/route';
import { POST as scanFraud } from '@/app/api/fraud-detection/route';
import { POST as fileClaim } from '@/app/api/claims/route';
import { POST as uploadDocument } from '@/app/api/documents/route';
import { POST as sendNotification } from '@/app/api/notifications/route';
import { NextRequest } from 'next/server';
import { integrationTestScenarios } from '../../tests/data/test-data';

function createRequest(url: string, body: unknown): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost:3000'), {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

describe('Cross-API Integration Tests', () => {
  describe(integrationTestScenarios[0].name, () => {
    it('executes full new policy workflow: Submit -> Risk -> Compliance -> Pricing -> Notify', async () => {
      // Step 1: Create Policy
      const policyReq = createRequest('http://localhost:3000/api/policies', {
        applicantName: 'Integration Test Corp',
        applicantCompany: 'Integration Test Corp',
        type: 'commercial_property',
        premium: 55000,
        coverageLimit: 6000000,
        deductible: 30000,
        assignedUnderwriter: 'Test UW',
      });
      const policyRes = await createPolicy(policyReq);
      const policyData = await policyRes.json();
      expect(policyData.success).toBe(true);
      const policyId = policyData.data.id;

      // Step 2: Run Risk Assessment
      const riskReq = createRequest('http://localhost:3000/api/risk-assessment', { policyId });
      const riskRes = await assessRisk(riskReq);
      const riskData = await riskRes.json();
      expect(riskData.success).toBe(true);
      expect(riskData.data.policyId).toBe(policyId);
      expect(riskData.data.overallScore).toBeDefined();

      // Step 3: Run Compliance Check
      const compReq = createRequest('http://localhost:3000/api/compliance', {
        policyId,
        regulation: 'State Filing Requirements',
        jurisdiction: 'California',
      });
      const compRes = await checkCompliance(compReq);
      const compData = await compRes.json();
      expect(compData.success).toBe(true);
      expect(compData.data.policyId).toBe(policyId);

      // Step 4: Calculate Pricing
      const priceReq = createRequest('http://localhost:3000/api/pricing', {
        policyId,
        basePremium: 55000,
      });
      const priceRes = await calculatePricing(priceReq);
      const priceData = await priceRes.json();
      expect(priceData.success).toBe(true);
      expect(priceData.data.totalPremium).toBeGreaterThan(0);

      // Step 5: Send Notification
      const notifReq = createRequest('http://localhost:3000/api/notifications', {
        title: 'Policy Workflow Complete',
        message: `Policy ${policyId} has been processed through all stages`,
        type: 'policy_update',
        priority: 'normal',
        channels: ['in_app', 'email'],
      });
      const notifRes = await sendNotification(notifReq);
      const notifData = await notifRes.json();
      expect(notifData.success).toBe(true);
    });
  });

  describe(integrationTestScenarios[1].name, () => {
    it('executes fraud detection workflow: Submit -> Fraud Scan -> Risk Assessment -> Notify', async () => {
      // Step 1: Create Policy
      const policyReq = createRequest('http://localhost:3000/api/policies', {
        applicantName: 'Fraud Test Corp',
        applicantCompany: 'Suspicious LLC',
        type: 'general_liability',
        premium: 40000,
        coverageLimit: 3000000,
        deductible: 15000,
        assignedUnderwriter: 'Test UW',
      });
      const policyRes = await createPolicy(policyReq);
      const policyData = await policyRes.json();
      const policyId = policyData.data.id;

      // Step 2: Run Fraud Scan
      const fraudReq = createRequest('http://localhost:3000/api/fraud-detection', { policyId });
      const fraudRes = await scanFraud(fraudReq);
      const fraudData = await fraudRes.json();
      expect(fraudData.success).toBe(true);
      expect(fraudData.data.fraudScore).toBeDefined();

      // Step 3: Run Risk Assessment (regardless of fraud result)
      const riskReq = createRequest('http://localhost:3000/api/risk-assessment', { policyId });
      const riskRes = await assessRisk(riskReq);
      const riskData = await riskRes.json();
      expect(riskData.success).toBe(true);

      // Step 4: Send Notification about fraud scan result
      const notifReq = createRequest('http://localhost:3000/api/notifications', {
        title: 'Fraud Scan Complete',
        message: `Fraud scan for ${policyId}: Score ${fraudData.data.fraudScore}`,
        type: 'fraud_alert',
        priority: fraudData.data.fraudScore >= 70 ? 'urgent' : 'normal',
        channels: ['in_app', 'email'],
      });
      const notifRes = await sendNotification(notifReq);
      const notifData = await notifRes.json();
      expect(notifData.success).toBe(true);
    });
  });

  describe(integrationTestScenarios[2].name, () => {
    it('executes claims processing workflow: File Claim -> Upload Doc -> Fraud Check -> Notify', async () => {
      // Step 1: File Claim
      const claimReq = createRequest('http://localhost:3000/api/claims', {
        policyId: 'POL-001',
        policyNumber: 'CP-2026-00142',
        claimantName: 'Integration Claimant',
        type: 'Property Damage',
        amount: 75000,
        description: 'Integration test claim for workflow validation',
        assignedAdjuster: 'Test Adjuster',
      });
      const claimRes = await fileClaim(claimReq);
      const claimData = await claimRes.json();
      expect(claimData.success).toBe(true);
      expect(claimData.data.status).toBe('open');

      // Step 2: Upload Supporting Document
      const docReq = createRequest('http://localhost:3000/api/documents', {
        name: 'Claim Evidence Report.pdf',
        policyId: 'POL-001',
        uploadedBy: 'Claims Team',
        fileSize: 2048000,
        mimeType: 'application/pdf',
      });
      const docRes = await uploadDocument(docReq);
      const docData = await docRes.json();
      expect(docData.success).toBe(true);
      expect(docData.data.aiClassification).toBeDefined();

      // Step 3: Run Fraud Check on related policy
      const fraudReq = createRequest('http://localhost:3000/api/fraud-detection', {
        policyId: 'POL-001',
      });
      const fraudRes = await scanFraud(fraudReq);
      const fraudData = await fraudRes.json();
      expect(fraudData.success).toBe(true);

      // Step 4: Send Notification
      const notifReq = createRequest('http://localhost:3000/api/notifications', {
        title: 'Claim Processing Update',
        message: `Claim ${claimData.data.claimNumber} filed and documents uploaded`,
        type: 'claim_filed',
        priority: 'high',
        channels: ['in_app', 'email'],
      });
      const notifRes = await sendNotification(notifReq);
      const notifData = await notifRes.json();
      expect(notifData.success).toBe(true);
    });
  });
});
