import type {
  Policy,
  RiskAssessment,
  Claim,
  Document,
  ComplianceCheck,
  PricingQuote,
  ReinsuranceTreaty,
  FraudAlert,
  Customer,
  Notification,
  DashboardStats,
  StreamEvent,
} from '@/types';

// ===== Policies =====
export const mockPolicies: Policy[] = [
  {
    id: 'POL-001',
    policyNumber: 'CP-2026-00142',
    applicantName: 'John Mitchell',
    applicantCompany: 'Mitchell Construction LLC',
    type: 'commercial_property',
    status: 'under_review',
    effectiveDate: '2026-04-01',
    expirationDate: '2027-04-01',
    premium: 45000,
    coverageLimit: 5000000,
    deductible: 25000,
    assignedUnderwriter: 'Sunil Bhushan',
    createdAt: '2026-03-10T08:30:00Z',
    updatedAt: '2026-03-13T14:22:00Z',
    riskScore: 72,
    priority: 'high',
  },
  {
    id: 'POL-002',
    policyNumber: 'GL-2026-00287',
    applicantName: 'Emily Rodriguez',
    applicantCompany: 'TechVentures Inc',
    type: 'general_liability',
    status: 'submitted',
    effectiveDate: '2026-05-01',
    expirationDate: '2027-05-01',
    premium: 28000,
    coverageLimit: 2000000,
    deductible: 10000,
    assignedUnderwriter: 'Sunil Bhushan',
    createdAt: '2026-03-12T10:15:00Z',
    updatedAt: '2026-03-12T10:15:00Z',
    riskScore: 45,
    priority: 'medium',
  },
  {
    id: 'POL-003',
    policyNumber: 'CY-2026-00058',
    applicantName: 'David Park',
    applicantCompany: 'CloudSecure Solutions',
    type: 'cyber',
    status: 'pending_info',
    effectiveDate: '2026-04-15',
    expirationDate: '2027-04-15',
    premium: 62000,
    coverageLimit: 10000000,
    deductible: 50000,
    assignedUnderwriter: 'James Wilson',
    createdAt: '2026-03-08T09:00:00Z',
    updatedAt: '2026-03-13T16:45:00Z',
    riskScore: 68,
    priority: 'high',
  },
  {
    id: 'POL-004',
    policyNumber: 'WC-2026-00391',
    applicantName: 'Maria Santos',
    applicantCompany: 'Pacific Logistics Corp',
    type: 'workers_comp',
    status: 'approved',
    effectiveDate: '2026-03-01',
    expirationDate: '2027-03-01',
    premium: 34500,
    coverageLimit: 1000000,
    deductible: 5000,
    assignedUnderwriter: 'Sunil Bhushan',
    createdAt: '2026-02-15T11:30:00Z',
    updatedAt: '2026-02-28T09:00:00Z',
    riskScore: 35,
    priority: 'low',
  },
  {
    id: 'POL-005',
    policyNumber: 'PL-2026-00172',
    applicantName: 'Robert Chang',
    applicantCompany: 'Chang & Associates Law',
    type: 'professional_liability',
    status: 'referred',
    effectiveDate: '2026-06-01',
    expirationDate: '2027-06-01',
    premium: 52000,
    coverageLimit: 3000000,
    deductible: 15000,
    assignedUnderwriter: 'James Wilson',
    createdAt: '2026-03-11T14:00:00Z',
    updatedAt: '2026-03-13T11:30:00Z',
    riskScore: 81,
    priority: 'high',
  },
  {
    id: 'POL-006',
    policyNumber: 'AF-2026-00094',
    applicantName: 'Lisa Thompson',
    applicantCompany: 'National Delivery Services',
    type: 'auto_fleet',
    status: 'under_review',
    effectiveDate: '2026-04-01',
    expirationDate: '2027-04-01',
    premium: 78000,
    coverageLimit: 8000000,
    deductible: 35000,
    assignedUnderwriter: 'Sunil Bhushan',
    createdAt: '2026-03-09T16:20:00Z',
    updatedAt: '2026-03-13T08:00:00Z',
    riskScore: 58,
    priority: 'medium',
  },
  {
    id: 'POL-007',
    policyNumber: 'CP-2026-00143',
    applicantName: 'Andrew Foster',
    applicantCompany: 'Foster Real Estate Group',
    type: 'commercial_property',
    status: 'submitted',
    effectiveDate: '2026-05-15',
    expirationDate: '2027-05-15',
    premium: 91000,
    coverageLimit: 15000000,
    deductible: 75000,
    assignedUnderwriter: 'James Wilson',
    createdAt: '2026-03-13T07:45:00Z',
    updatedAt: '2026-03-13T07:45:00Z',
    riskScore: undefined,
    priority: 'high',
  },
  {
    id: 'POL-008',
    policyNumber: 'GL-2026-00288',
    applicantName: 'Karen White',
    applicantCompany: 'Sunrise Hospitality',
    type: 'general_liability',
    status: 'declined',
    effectiveDate: '2026-04-01',
    expirationDate: '2027-04-01',
    premium: 18000,
    coverageLimit: 1000000,
    deductible: 5000,
    assignedUnderwriter: 'Sunil Bhushan',
    createdAt: '2026-03-05T13:00:00Z',
    updatedAt: '2026-03-12T15:30:00Z',
    riskScore: 92,
    priority: 'low',
  },
];

// ===== Risk Assessments =====
export const mockRiskAssessments: RiskAssessment[] = [
  {
    id: 'RA-001',
    policyId: 'POL-001',
    overallScore: 72,
    riskLevel: 'high',
    factors: [
      { name: 'Property Age', score: 78, weight: 0.2, description: 'Building constructed in 1985, moderate structural risk', impact: 'negative' },
      { name: 'Location Risk', score: 65, weight: 0.25, description: 'Located in moderate earthquake zone', impact: 'negative' },
      { name: 'Claims History', score: 40, weight: 0.2, description: 'Two prior claims in last 5 years', impact: 'negative' },
      { name: 'Safety Measures', score: 25, weight: 0.15, description: 'Modern fire suppression and security systems', impact: 'positive' },
      { name: 'Financial Stability', score: 30, weight: 0.2, description: 'Strong financials, D&B rating: A', impact: 'positive' },
    ],
    recommendation: 'Approve with conditions: Require updated building inspection and increased deductible for earthquake coverage.',
    assessedAt: '2026-03-13T14:22:00Z',
    modelVersion: 'v3.2.1',
    confidence: 0.87,
  },
  {
    id: 'RA-002',
    policyId: 'POL-002',
    overallScore: 45,
    riskLevel: 'moderate',
    factors: [
      { name: 'Industry Risk', score: 50, weight: 0.25, description: 'Technology sector - moderate liability exposure', impact: 'neutral' },
      { name: 'Company Size', score: 35, weight: 0.2, description: 'Mid-size company with 150 employees', impact: 'neutral' },
      { name: 'Claims History', score: 20, weight: 0.2, description: 'No prior claims', impact: 'positive' },
      { name: 'Revenue', score: 55, weight: 0.15, description: '$25M annual revenue', impact: 'neutral' },
      { name: 'Safety Program', score: 30, weight: 0.2, description: 'Comprehensive safety training program', impact: 'positive' },
    ],
    recommendation: 'Approve at standard rates. Low to moderate risk profile.',
    assessedAt: '2026-03-12T11:00:00Z',
    modelVersion: 'v3.2.1',
    confidence: 0.92,
  },
  {
    id: 'RA-003',
    policyId: 'POL-005',
    overallScore: 81,
    riskLevel: 'very_high',
    factors: [
      { name: 'Practice Area', score: 85, weight: 0.3, description: 'High-risk litigation practice areas', impact: 'negative' },
      { name: 'Prior Claims', score: 75, weight: 0.25, description: 'Three malpractice claims in past 7 years', impact: 'negative' },
      { name: 'Firm Size', score: 60, weight: 0.15, description: 'Small firm with 12 attorneys', impact: 'neutral' },
      { name: 'Client Base', score: 90, weight: 0.2, description: 'High-value corporate clients with complex matters', impact: 'negative' },
      { name: 'Risk Management', score: 45, weight: 0.1, description: 'Basic risk management procedures in place', impact: 'neutral' },
    ],
    recommendation: 'Refer to senior underwriter. High risk profile requires additional review and potential exclusions.',
    assessedAt: '2026-03-13T11:30:00Z',
    modelVersion: 'v3.2.1',
    confidence: 0.79,
  },
];

// ===== Claims =====
export const mockClaims: Claim[] = [
  {
    id: 'CLM-001',
    claimNumber: 'CL-2026-00891',
    policyId: 'POL-004',
    policyNumber: 'WC-2026-00391',
    claimantName: 'James Rivera',
    type: 'Workers Compensation - Injury',
    status: 'investigating',
    amount: 45000,
    reserveAmount: 75000,
    filedDate: '2026-03-10',
    description: 'Employee sustained back injury while lifting heavy equipment at warehouse facility.',
    assignedAdjuster: 'Mark Taylor',
  },
  {
    id: 'CLM-002',
    claimNumber: 'CL-2026-00892',
    policyId: 'POL-001',
    policyNumber: 'CP-2026-00142',
    claimantName: 'Mitchell Construction LLC',
    type: 'Property Damage - Water',
    status: 'open',
    amount: 120000,
    reserveAmount: 150000,
    filedDate: '2026-03-12',
    description: 'Water damage from burst pipe affecting multiple floors of commercial building.',
    assignedAdjuster: 'Susan Park',
  },
  {
    id: 'CLM-003',
    claimNumber: 'CL-2026-00785',
    policyId: 'POL-006',
    policyNumber: 'AF-2026-00094',
    claimantName: 'National Delivery Services',
    type: 'Auto - Collision',
    status: 'approved',
    amount: 28500,
    reserveAmount: 30000,
    filedDate: '2026-02-28',
    description: 'Fleet vehicle collision at intersection. Third party injuries involved.',
    assignedAdjuster: 'Mark Taylor',
  },
  {
    id: 'CLM-004',
    claimNumber: 'CL-2026-00650',
    policyId: 'POL-008',
    policyNumber: 'GL-2026-00288',
    claimantName: 'Guest at Sunrise Hospitality',
    type: 'General Liability - Slip & Fall',
    status: 'in_litigation',
    amount: 250000,
    reserveAmount: 500000,
    filedDate: '2026-01-15',
    description: 'Guest sustained injuries from slip and fall in hotel lobby. Lawsuit filed.',
    assignedAdjuster: 'Susan Park',
  },
];

// ===== Documents =====
export const mockDocuments: Document[] = [
  { id: 'DOC-001', name: 'Application Form - Mitchell Construction.pdf', category: 'application', policyId: 'POL-001', uploadedBy: 'Sunil Bhushan', uploadedAt: '2026-03-10T08:30:00Z', fileSize: 2456000, mimeType: 'application/pdf', status: 'reviewed', aiClassification: 'Commercial Property Application', aiConfidence: 0.96 },
  { id: 'DOC-002', name: 'Loss Run Report 2021-2025.pdf', category: 'loss_run', policyId: 'POL-001', uploadedBy: 'John Mitchell', uploadedAt: '2026-03-10T09:15:00Z', fileSize: 1234000, mimeType: 'application/pdf', status: 'reviewed', aiClassification: 'Loss Run Report', aiConfidence: 0.98 },
  { id: 'DOC-003', name: 'Building Inspection Report.pdf', category: 'inspection', policyId: 'POL-001', uploadedBy: 'Sunil Bhushan', uploadedAt: '2026-03-11T14:00:00Z', fileSize: 5678000, mimeType: 'application/pdf', status: 'approved', aiClassification: 'Property Inspection', aiConfidence: 0.94 },
  { id: 'DOC-004', name: 'Financial Statements Q4 2025.xlsx', category: 'financial', policyId: 'POL-002', uploadedBy: 'Emily Rodriguez', uploadedAt: '2026-03-12T10:30:00Z', fileSize: 890000, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', status: 'pending_review', aiClassification: 'Financial Statement', aiConfidence: 0.91 },
  { id: 'DOC-005', name: 'Cyber Security Assessment.pdf', category: 'inspection', policyId: 'POL-003', uploadedBy: 'David Park', uploadedAt: '2026-03-09T11:00:00Z', fileSize: 3456000, mimeType: 'application/pdf', status: 'reviewed', aiClassification: 'Security Assessment Report', aiConfidence: 0.89 },
  { id: 'DOC-006', name: 'Fleet Vehicle List.xlsx', category: 'application', policyId: 'POL-006', uploadedBy: 'Lisa Thompson', uploadedAt: '2026-03-09T16:30:00Z', fileSize: 456000, mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', status: 'reviewed', aiClassification: 'Vehicle Schedule', aiConfidence: 0.93 },
  { id: 'DOC-007', name: 'Endorsement - Additional Insured.pdf', category: 'endorsement', policyId: 'POL-004', uploadedBy: 'Sunil Bhushan', uploadedAt: '2026-03-01T10:00:00Z', fileSize: 178000, mimeType: 'application/pdf', status: 'approved', aiClassification: 'Policy Endorsement', aiConfidence: 0.97 },
  { id: 'DOC-008', name: 'Legal Correspondence - Chang Case.pdf', category: 'legal', policyId: 'POL-005', uploadedBy: 'James Wilson', uploadedAt: '2026-03-13T11:00:00Z', fileSize: 567000, mimeType: 'application/pdf', status: 'pending_review', aiClassification: 'Legal Document', aiConfidence: 0.85 },
];

// ===== Compliance Checks =====
export const mockComplianceChecks: ComplianceCheck[] = [
  { id: 'CC-001', policyId: 'POL-001', regulation: 'State Filing Requirements', jurisdiction: 'California', status: 'compliant', checkedAt: '2026-03-13T10:00:00Z', findings: ['All required forms filed', 'Rate filing approved'], requiredActions: [] },
  { id: 'CC-002', policyId: 'POL-003', regulation: 'Cyber Insurance Data Protection', jurisdiction: 'Federal - NIST', status: 'pending_review', checkedAt: '2026-03-13T11:00:00Z', findings: ['Awaiting SOC 2 compliance verification'], requiredActions: ['Request SOC 2 Type II report', 'Verify data encryption standards'], dueDate: '2026-03-20' },
  { id: 'CC-003', policyId: 'POL-005', regulation: 'Professional Liability Standards', jurisdiction: 'New York', status: 'non_compliant', checkedAt: '2026-03-13T12:00:00Z', findings: ['Missing required disclosure forms', 'Prior acts coverage gap identified'], requiredActions: ['Obtain signed disclosure forms', 'Address coverage gap in prior acts', 'File amended application'], dueDate: '2026-03-18' },
  { id: 'CC-004', policyId: 'POL-006', regulation: 'Auto Fleet Safety Standards', jurisdiction: 'Multi-State', status: 'compliant', checkedAt: '2026-03-12T09:00:00Z', findings: ['Fleet meets DOT requirements', 'Driver qualification files current'], requiredActions: [] },
  { id: 'CC-005', policyId: 'POL-004', regulation: 'Workers Compensation Filing', jurisdiction: 'Oregon', status: 'compliant', checkedAt: '2026-03-01T08:00:00Z', findings: ['Compliant with state WC requirements', 'Experience modification factor verified'], requiredActions: [] },
];

// ===== Pricing Quotes =====
export const mockPricingQuotes: PricingQuote[] = [
  {
    id: 'PQ-001',
    policyId: 'POL-001',
    basePremium: 50000,
    adjustedPremium: 47250,
    discounts: [
      { name: 'Multi-policy Discount', type: 'percentage', value: 5, appliedAmount: -2500, reason: 'Customer holds 3+ policies' },
      { name: 'Safety Equipment', type: 'percentage', value: 3, appliedAmount: -1500, reason: 'Modern fire suppression system' },
    ],
    surcharges: [
      { name: 'Earthquake Zone', type: 'percentage', value: 2.5, appliedAmount: 1250, reason: 'Property in seismic zone 3' },
    ],
    taxes: 2362.5,
    totalPremium: 49612.5,
    validUntil: '2026-03-20',
    calculatedAt: '2026-03-13T14:00:00Z',
  },
  {
    id: 'PQ-002',
    policyId: 'POL-002',
    basePremium: 30000,
    adjustedPremium: 27600,
    discounts: [
      { name: 'Claims-free Discount', type: 'percentage', value: 8, appliedAmount: -2400, reason: 'No claims in past 5 years' },
    ],
    surcharges: [],
    taxes: 1380,
    totalPremium: 28980,
    validUntil: '2026-03-25',
    calculatedAt: '2026-03-12T11:30:00Z',
  },
];

// ===== Reinsurance Treaties =====
export const mockReinsuranceTreaties: ReinsuranceTreaty[] = [
  { id: 'RT-001', name: 'Property Quota Share 2026', type: 'quota_share', reinsurer: 'Swiss Re', retentionLimit: 5000000, cessionPercentage: 30, effectiveDate: '2026-01-01', expirationDate: '2026-12-31', status: 'active' },
  { id: 'RT-002', name: 'Casualty Excess of Loss', type: 'excess_of_loss', reinsurer: 'Munich Re', retentionLimit: 2000000, cessionPercentage: 0, effectiveDate: '2026-01-01', expirationDate: '2026-12-31', status: 'active' },
  { id: 'RT-003', name: 'Cyber Surplus Treaty', type: 'surplus', reinsurer: 'Lloyd\'s Syndicate 1234', retentionLimit: 3000000, cessionPercentage: 0, effectiveDate: '2026-01-01', expirationDate: '2026-12-31', status: 'active' },
  { id: 'RT-004', name: 'Facultative - Large Property', type: 'facultative', reinsurer: 'Hannover Re', retentionLimit: 10000000, cessionPercentage: 50, effectiveDate: '2026-03-01', expirationDate: '2027-03-01', status: 'pending' },
];

// ===== Fraud Alerts =====
export const mockFraudAlerts: FraudAlert[] = [
  {
    id: 'FA-001',
    policyId: 'POL-005',
    alertType: 'suspicious_pattern',
    severity: 'high',
    description: 'Multiple claims filed within short timeframe across related entities',
    indicators: ['3 claims in 90 days', 'Related entity connections detected', 'Claim amounts near policy limits'],
    fraudScore: 78,
    detectedAt: '2026-03-13T09:00:00Z',
    status: 'investigating',
  },
  {
    id: 'FA-002',
    policyId: 'POL-008',
    alertType: 'watchlist_match',
    severity: 'critical',
    description: 'Applicant company linked to known fraud network',
    indicators: ['OFAC watchlist partial match', 'Associated address flagged', 'Director linked to prior fraud case'],
    fraudScore: 91,
    detectedAt: '2026-03-12T14:00:00Z',
    status: 'confirmed',
  },
  {
    id: 'FA-003',
    policyId: 'POL-007',
    alertType: 'anomaly',
    severity: 'medium',
    description: 'Property valuation significantly above market average for area',
    indicators: ['Valuation 40% above comparable properties', 'Recent ownership change', 'Limited property history'],
    fraudScore: 55,
    detectedAt: '2026-03-13T15:00:00Z',
    status: 'new',
  },
];

// ===== Customers =====
export const mockCustomers: Customer[] = [
  { id: 'CUST-001', name: 'John Mitchell', company: 'Mitchell Construction LLC', email: 'jmitchell@mitchellconstruction.com', phone: '(555) 123-4567', address: '456 Builder Ave, San Francisco, CA 94102', customerSince: '2019-03-15', totalPolicies: 3, totalPremium: 125000, claimsHistory: 2, creditScore: 740, segment: 'mid_market' },
  { id: 'CUST-002', name: 'Emily Rodriguez', company: 'TechVentures Inc', email: 'erodriguez@techventures.com', phone: '(555) 234-5678', address: '789 Innovation Blvd, Austin, TX 78701', customerSince: '2022-01-10', totalPolicies: 2, totalPremium: 56000, claimsHistory: 0, creditScore: 810, segment: 'mid_market' },
  { id: 'CUST-003', name: 'David Park', company: 'CloudSecure Solutions', email: 'dpark@cloudsecure.io', phone: '(555) 345-6789', address: '321 Cyber Lane, Seattle, WA 98101', customerSince: '2024-06-20', totalPolicies: 1, totalPremium: 62000, claimsHistory: 0, creditScore: 780, segment: 'small_business' },
  { id: 'CUST-004', name: 'Maria Santos', company: 'Pacific Logistics Corp', email: 'msantos@pacificlogistics.com', phone: '(555) 456-7890', address: '654 Harbor Dr, Portland, OR 97201', customerSince: '2018-09-01', totalPolicies: 4, totalPremium: 210000, claimsHistory: 3, creditScore: 720, segment: 'enterprise' },
  { id: 'CUST-005', name: 'Robert Chang', company: 'Chang & Associates Law', email: 'rchang@changlaw.com', phone: '(555) 567-8901', address: '100 Legal Plaza, New York, NY 10001', customerSince: '2021-11-15', totalPolicies: 2, totalPremium: 85000, claimsHistory: 3, creditScore: 695, segment: 'small_business' },
  { id: 'CUST-006', name: 'Lisa Thompson', company: 'National Delivery Services', email: 'lthompson@nationaldelivery.com', phone: '(555) 678-9012', address: '200 Logistics Way, Chicago, IL 60601', customerSince: '2020-04-01', totalPolicies: 5, totalPremium: 320000, claimsHistory: 5, creditScore: 755, segment: 'enterprise' },
];

// ===== Notifications =====
export const mockNotifications: Notification[] = [
  { id: 'NOT-001', title: 'New Policy Submission', message: 'Foster Real Estate Group has submitted a new commercial property application requiring review.', type: 'policy_update', priority: 'high', channels: ['in_app', 'email'], read: false, createdAt: '2026-03-13T07:45:00Z', relatedEntityId: 'POL-007', relatedEntityType: 'policy' },
  { id: 'NOT-002', title: 'Fraud Alert - Critical', message: 'Critical fraud alert detected for Sunrise Hospitality policy. Watchlist match confirmed.', type: 'fraud_alert', priority: 'urgent', channels: ['in_app', 'email', 'sms'], read: false, createdAt: '2026-03-12T14:05:00Z', relatedEntityId: 'FA-002', relatedEntityType: 'fraud_alert' },
  { id: 'NOT-003', title: 'Compliance Deadline Approaching', message: 'Chang & Associates compliance requirements due by March 18, 2026.', type: 'compliance_deadline', priority: 'high', channels: ['in_app', 'email'], read: false, createdAt: '2026-03-13T08:00:00Z', relatedEntityId: 'CC-003', relatedEntityType: 'compliance' },
  { id: 'NOT-004', title: 'Risk Assessment Complete', message: 'AI risk assessment completed for TechVentures Inc policy. Score: 45 (Moderate).', type: 'risk_alert', priority: 'normal', channels: ['in_app'], read: true, createdAt: '2026-03-12T11:00:00Z', relatedEntityId: 'RA-002', relatedEntityType: 'risk_assessment' },
  { id: 'NOT-005', title: 'New Claim Filed', message: 'Water damage claim filed by Mitchell Construction LLC. Amount: $120,000.', type: 'claim_filed', priority: 'high', channels: ['in_app', 'email'], read: true, createdAt: '2026-03-12T09:30:00Z', relatedEntityId: 'CLM-002', relatedEntityType: 'claim' },
  { id: 'NOT-006', title: 'Document Received', message: 'Legal correspondence uploaded for Chang & Associates review.', type: 'document_received', priority: 'normal', channels: ['in_app'], read: false, createdAt: '2026-03-13T11:05:00Z', relatedEntityId: 'DOC-008', relatedEntityType: 'document' },
];

// ===== Dashboard Stats =====
export const mockDashboardStats: DashboardStats = {
  totalPolicies: 847,
  pendingReview: 23,
  approvedToday: 7,
  declinedToday: 2,
  totalPremium: 12450000,
  avgRiskScore: 54,
  openClaims: 156,
  complianceRate: 94.5,
  fraudAlerts: 8,
  eventsProcessed: 45230,
};

// ===== Event Stream Generator =====
const eventTypes: StreamEvent['type'][] = [
  'policy.submitted', 'policy.updated', 'policy.approved', 'policy.declined',
  'risk.assessed', 'risk.alert', 'claim.filed', 'claim.updated',
  'document.uploaded', 'document.classified', 'compliance.check',
  'compliance.alert', 'pricing.calculated', 'fraud.detected', 'notification.sent',
];

const eventSources = [
  'kafka://underwriting-events/partition-0',
  'kafka://underwriting-events/partition-1',
  'kafka://claims-events/partition-0',
  'kafka://compliance-events/partition-0',
  'kafka://fraud-detection/partition-0',
  'eventhubs://uw-stream/consumer-group-1',
  'eventhubs://risk-engine/consumer-group-1',
];

let eventCounter = 45230;

export function generateStreamEvent(): StreamEvent {
  eventCounter++;
  const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
  const source = eventSources[Math.floor(Math.random() * eventSources.length)];
  const policyIndex = Math.floor(Math.random() * mockPolicies.length);
  const policy = mockPolicies[policyIndex];

  const eventData: Record<string, unknown> = {
    policyId: policy.id,
    policyNumber: policy.policyNumber,
    applicant: policy.applicantCompany,
  };

  switch (type) {
    case 'policy.submitted':
    case 'policy.updated':
      eventData.status = policy.status;
      eventData.premium = policy.premium;
      break;
    case 'risk.assessed':
    case 'risk.alert': {
      const riskScore = Math.floor(Math.random() * 100);
      eventData.riskScore = riskScore;
      eventData.riskLevel = riskScore > 75 ? 'high' : riskScore > 50 ? 'moderate' : 'low';
      break;
    }
    case 'claim.filed':
    case 'claim.updated':
      eventData.claimAmount = Math.floor(Math.random() * 200000) + 10000;
      eventData.claimType = 'Property Damage';
      break;
    case 'fraud.detected':
      eventData.fraudScore = Math.floor(Math.random() * 40) + 60;
      eventData.alertType = 'suspicious_pattern';
      break;
    case 'pricing.calculated':
      eventData.premium = policy.premium;
      eventData.adjustedPremium = policy.premium * (0.85 + Math.random() * 0.3);
      break;
    default:
      eventData.detail = `Event processed for ${policy.applicantCompany}`;
  }

  return {
    id: `EVT-${eventCounter.toString().padStart(8, '0')}`,
    type,
    source,
    timestamp: new Date().toISOString(),
    data: eventData,
    metadata: {
      correlationId: `corr-${Math.random().toString(36).substring(2, 10)}`,
      partition: Math.floor(Math.random() * 4),
      offset: eventCounter,
      topic: source.split('://')[1]?.split('/')[0] || 'unknown',
    },
  };
}
