/**
 * AI-Generated Data-Driven Test Data
 * 
 * This module provides parameterized test datasets for regression testing
 * of the Underwriting Workbench application. Test data covers:
 * - Normal cases, edge cases, boundary values
 * - Invalid inputs and error scenarios
 * - Cross-API integration scenarios
 */

// ===== Policy API Test Data =====
export const policyTestCases = {
  validPolicies: [
    {
      name: 'Standard commercial property policy',
      input: {
        applicantName: 'Test Corp',
        applicantCompany: 'Test Corp Inc',
        type: 'commercial_property',
        effectiveDate: '2026-04-01',
        expirationDate: '2027-04-01',
        premium: 50000,
        coverageLimit: 5000000,
        deductible: 25000,
        assignedUnderwriter: 'Test Underwriter',
      },
      expectedStatus: 201,
    },
    {
      name: 'Cyber policy with high coverage',
      input: {
        applicantName: 'CyberSafe LLC',
        applicantCompany: 'CyberSafe LLC',
        type: 'cyber',
        effectiveDate: '2026-05-01',
        expirationDate: '2027-05-01',
        premium: 100000,
        coverageLimit: 20000000,
        deductible: 100000,
        assignedUnderwriter: 'Senior UW',
      },
      expectedStatus: 201,
    },
    {
      name: 'Workers comp minimum coverage',
      input: {
        applicantName: 'Small Biz',
        applicantCompany: 'Small Business LLC',
        type: 'workers_comp',
        effectiveDate: '2026-06-01',
        expirationDate: '2027-06-01',
        premium: 5000,
        coverageLimit: 100000,
        deductible: 1000,
        assignedUnderwriter: 'Junior UW',
      },
      expectedStatus: 201,
    },
  ],

  filterTestCases: [
    { name: 'Filter by submitted status', params: { status: 'submitted' }, expectedMinCount: 1 },
    { name: 'Filter by under_review status', params: { status: 'under_review' }, expectedMinCount: 1 },
    { name: 'Filter by approved status', params: { status: 'approved' }, expectedMinCount: 1 },
    { name: 'Filter by declined status', params: { status: 'declined' }, expectedMinCount: 1 },
    { name: 'Filter by high priority', params: { priority: 'high' }, expectedMinCount: 1 },
    { name: 'Filter by commercial_property type', params: { type: 'commercial_property' }, expectedMinCount: 1 },
    { name: 'Filter by non-existent status', params: { status: 'nonexistent' }, expectedMinCount: 0 },
  ],

  policyTypes: ['commercial_property', 'general_liability', 'workers_comp', 'professional_liability', 'cyber', 'auto_fleet'],
  policyStatuses: ['submitted', 'under_review', 'approved', 'declined', 'referred', 'pending_info'],
};

// ===== Risk Assessment Test Data =====
export const riskTestCases = {
  assessmentRequests: [
    { name: 'Low risk policy assessment', policyId: 'POL-004', expectedScoreRange: [0, 100] },
    { name: 'High risk policy assessment', policyId: 'POL-005', expectedScoreRange: [0, 100] },
    { name: 'New policy assessment', policyId: 'POL-NEW', expectedScoreRange: [0, 100] },
  ],

  riskLevels: ['very_low', 'low', 'moderate', 'high', 'very_high'],
  
  riskScoreBoundaries: [
    { score: 0, expectedLevel: 'very_low' },
    { score: 19, expectedLevel: 'very_low' },
    { score: 20, expectedLevel: 'low' },
    { score: 39, expectedLevel: 'low' },
    { score: 40, expectedLevel: 'moderate' },
    { score: 59, expectedLevel: 'moderate' },
    { score: 60, expectedLevel: 'high' },
    { score: 79, expectedLevel: 'high' },
    { score: 80, expectedLevel: 'very_high' },
    { score: 100, expectedLevel: 'very_high' },
  ],

  expectedFactorNames: ['Industry Risk', 'Financial Stability', 'Claims History', 'Location Risk', 'Compliance Record'],
};

// ===== Claims Test Data =====
export const claimsTestCases = {
  validClaims: [
    {
      name: 'Property damage claim',
      input: {
        policyId: 'POL-001',
        policyNumber: 'CP-2026-00142',
        claimantName: 'Test Claimant',
        type: 'Property Damage',
        amount: 50000,
        description: 'Water damage to commercial property',
        assignedAdjuster: 'Test Adjuster',
      },
      expectedStatus: 201,
    },
    {
      name: 'Workers comp injury claim',
      input: {
        policyId: 'POL-004',
        policyNumber: 'WC-2026-00391',
        claimantName: 'Injured Worker',
        type: 'Workers Compensation - Injury',
        amount: 25000,
        description: 'Workplace injury on manufacturing floor',
        assignedAdjuster: 'WC Adjuster',
      },
      expectedStatus: 201,
    },
    {
      name: 'Zero amount claim edge case',
      input: {
        policyId: 'POL-002',
        policyNumber: 'GL-2026-00287',
        claimantName: 'Edge Case Claimant',
        type: 'General Liability',
        amount: 0,
        description: 'Incident report - no damages',
        assignedAdjuster: 'Test Adjuster',
      },
      expectedStatus: 201,
    },
  ],

  claimStatuses: ['open', 'investigating', 'approved', 'denied', 'closed', 'in_litigation'],
};

// ===== Document Test Data =====
export const documentTestCases = {
  validDocuments: [
    {
      name: 'PDF application form',
      input: { name: 'Application Form.pdf', policyId: 'POL-001', uploadedBy: 'Test User', fileSize: 1024000, mimeType: 'application/pdf' },
      expectedClassification: 'General Document',
    },
    {
      name: 'Legal correspondence',
      input: { name: 'Legal Notice.pdf', policyId: 'POL-005', uploadedBy: 'Legal Team', fileSize: 512000, mimeType: 'application/pdf' },
      expectedClassification: 'Legal Document',
    },
    {
      name: 'Financial statement spreadsheet',
      input: { name: 'Financial Report Q1.xlsx', policyId: 'POL-002', uploadedBy: 'Finance', fileSize: 256000, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
      expectedClassification: 'Financial Statement',
    },
    {
      name: 'Inspection report',
      input: { name: 'Inspection Report 2026.pdf', policyId: 'POL-001', uploadedBy: 'Inspector', fileSize: 2048000, mimeType: 'application/pdf' },
      expectedClassification: 'Inspection Report',
    },
  ],

  documentCategories: ['application', 'endorsement', 'loss_run', 'financial', 'inspection', 'correspondence', 'legal'],
};

// ===== Compliance Test Data =====
export const complianceTestCases = {
  complianceRequests: [
    {
      name: 'State filing compliance check',
      input: { policyId: 'POL-001', regulation: 'State Filing Requirements', jurisdiction: 'California' },
    },
    {
      name: 'Federal regulation check',
      input: { policyId: 'POL-003', regulation: 'Federal Insurance Standard', jurisdiction: 'Federal' },
    },
    {
      name: 'Multi-state compliance check',
      input: { policyId: 'POL-006', regulation: 'Multi-State Insurance Regulation', jurisdiction: 'Multi-State' },
    },
  ],

  complianceStatuses: ['compliant', 'non_compliant', 'pending_review', 'waiver_granted'],
};

// ===== Pricing Test Data =====
export const pricingTestCases = {
  premiumCalculations: [
    {
      name: 'Standard premium calculation',
      input: { policyId: 'POL-001', basePremium: 50000 },
      expectedDiscountCount: 2,
    },
    {
      name: 'High value premium with surcharges',
      input: { policyId: 'POL-003', basePremium: 75000 },
      expectedDiscountCount: 2,
      expectsSurcharges: true,
    },
    {
      name: 'Low value premium without surcharges',
      input: { policyId: 'POL-002', basePremium: 30000 },
      expectedDiscountCount: 2,
      expectsSurcharges: false,
    },
    {
      name: 'Minimum premium edge case',
      input: { policyId: 'POL-NEW', basePremium: 1000 },
      expectedDiscountCount: 2,
      expectsSurcharges: false,
    },
    {
      name: 'Boundary premium for surcharges (at 60000)',
      input: { policyId: 'POL-BOUNDARY', basePremium: 60000 },
      expectedDiscountCount: 2,
      expectsSurcharges: false,
    },
    {
      name: 'Boundary premium for surcharges (at 60001)',
      input: { policyId: 'POL-BOUNDARY-HIGH', basePremium: 60001 },
      expectedDiscountCount: 2,
      expectsSurcharges: true,
    },
  ],
};

// ===== Fraud Detection Test Data =====
export const fraudTestCases = {
  scanRequests: [
    { name: 'Standard policy fraud scan', policyId: 'POL-001' },
    { name: 'High risk policy fraud scan', policyId: 'POL-005' },
    { name: 'New submission fraud scan', policyId: 'POL-007' },
  ],

  severityLevels: ['critical', 'high', 'medium', 'low'],
  alertTypes: ['high_risk', 'suspicious_pattern', 'watchlist_match', 'anomaly'],
};

// ===== Customer Test Data =====
export const customerTestCases = {
  searchQueries: [
    { name: 'Search by company name', query: 'Mitchell', expectedMinResults: 1 },
    { name: 'Search by person name', query: 'Emily', expectedMinResults: 1 },
    { name: 'Search by email domain', query: 'techventures', expectedMinResults: 1 },
    { name: 'Search with no results', query: 'xyznonexistent123', expectedMinResults: 0 },
    { name: 'Empty search returns all', query: '', expectedMinResults: 1 },
  ],

  segments: ['enterprise', 'mid_market', 'small_business', 'individual'],
};

// ===== Notification Test Data =====
export const notificationTestCases = {
  validNotifications: [
    {
      name: 'Policy update notification',
      input: { title: 'Test Notification', message: 'Test policy update', type: 'policy_update', priority: 'normal', channels: ['in_app'] },
    },
    {
      name: 'Urgent fraud alert notification',
      input: { title: 'Fraud Alert', message: 'Critical fraud detected', type: 'fraud_alert', priority: 'urgent', channels: ['in_app', 'email', 'sms'] },
    },
    {
      name: 'System notification',
      input: { title: 'System Update', message: 'Scheduled maintenance', type: 'system', priority: 'low', channels: ['in_app'] },
    },
  ],

  priorities: ['urgent', 'high', 'normal', 'low'],
  channels: ['email', 'sms', 'in_app', 'push'],
};

// ===== Utility Test Data =====
export const utilityTestCases = {
  currencyFormatting: [
    { input: 0, expected: '$0' },
    { input: 1000, expected: '$1,000' },
    { input: 50000, expected: '$50,000' },
    { input: 1234567, expected: '$1,234,567' },
    { input: -5000, expected: '-$5,000' },
  ],

  riskColorMapping: [
    { score: 0, expectedClass: 'text-green-600' },
    { score: 39, expectedClass: 'text-green-600' },
    { score: 40, expectedClass: 'text-yellow-600' },
    { score: 59, expectedClass: 'text-yellow-600' },
    { score: 60, expectedClass: 'text-orange-600' },
    { score: 79, expectedClass: 'text-orange-600' },
    { score: 80, expectedClass: 'text-red-600' },
    { score: 100, expectedClass: 'text-red-600' },
  ],

  statusColorMapping: [
    { status: 'submitted', expectedContains: 'bg-blue' },
    { status: 'approved', expectedContains: 'bg-green' },
    { status: 'declined', expectedContains: 'bg-red' },
    { status: 'under_review', expectedContains: 'bg-yellow' },
    { status: 'referred', expectedContains: 'bg-purple' },
    { status: 'unknown_status', expectedContains: 'bg-gray' },
  ],
};

// ===== Event Stream Test Data =====
export const eventStreamTestCases = {
  expectedEventTypes: [
    'policy.submitted', 'policy.updated', 'policy.approved', 'policy.declined',
    'risk.assessed', 'risk.alert', 'claim.filed', 'claim.updated',
    'document.uploaded', 'document.classified', 'compliance.check',
    'compliance.alert', 'pricing.calculated', 'fraud.detected', 'notification.sent',
  ],

  expectedSources: [
    'kafka://underwriting-events',
    'kafka://claims-events',
    'kafka://compliance-events',
    'kafka://fraud-detection',
    'eventhubs://uw-stream',
    'eventhubs://risk-engine',
  ],
};

// ===== Cross-API Integration Test Scenarios =====
export const integrationTestScenarios = [
  {
    name: 'New policy full workflow',
    description: 'Submit policy -> Risk Assessment -> Compliance Check -> Pricing -> Notification',
    steps: ['create_policy', 'assess_risk', 'check_compliance', 'calculate_pricing', 'send_notification'],
  },
  {
    name: 'Fraud detection workflow',
    description: 'Submit policy -> Fraud Scan -> Risk Assessment (if clean) -> Notification',
    steps: ['create_policy', 'scan_fraud', 'assess_risk', 'send_notification'],
  },
  {
    name: 'Claims processing workflow',
    description: 'File claim -> Upload documents -> Fraud check -> Notification',
    steps: ['file_claim', 'upload_document', 'scan_fraud', 'send_notification'],
  },
];
