// ===== Policy Types =====
export type PolicyStatus = 'submitted' | 'under_review' | 'approved' | 'declined' | 'referred' | 'pending_info';
export type PolicyType = 'commercial_property' | 'general_liability' | 'workers_comp' | 'professional_liability' | 'cyber' | 'auto_fleet';

export interface Policy {
  id: string;
  policyNumber: string;
  applicantName: string;
  applicantCompany: string;
  type: PolicyType;
  status: PolicyStatus;
  effectiveDate: string;
  expirationDate: string;
  premium: number;
  coverageLimit: number;
  deductible: number;
  assignedUnderwriter: string;
  createdAt: string;
  updatedAt: string;
  riskScore?: number;
  priority: 'high' | 'medium' | 'low';
}

// ===== Risk Assessment Types =====
export type RiskLevel = 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';

export interface RiskAssessment {
  id: string;
  policyId: string;
  overallScore: number;
  riskLevel: RiskLevel;
  factors: RiskFactor[];
  recommendation: string;
  assessedAt: string;
  modelVersion: string;
  confidence: number;
}

export interface RiskFactor {
  name: string;
  score: number;
  weight: number;
  description: string;
  impact: 'positive' | 'negative' | 'neutral';
}

// ===== Claims Types =====
export type ClaimStatus = 'open' | 'investigating' | 'approved' | 'denied' | 'closed' | 'in_litigation';

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyNumber: string;
  claimantName: string;
  type: string;
  status: ClaimStatus;
  amount: number;
  reserveAmount: number;
  filedDate: string;
  description: string;
  assignedAdjuster: string;
}

// ===== Document Types =====
export type DocumentCategory = 'application' | 'endorsement' | 'loss_run' | 'financial' | 'inspection' | 'correspondence' | 'legal';

export interface Document {
  id: string;
  name: string;
  category: DocumentCategory;
  policyId: string;
  uploadedBy: string;
  uploadedAt: string;
  fileSize: number;
  mimeType: string;
  status: 'pending_review' | 'reviewed' | 'approved' | 'rejected';
  aiClassification?: string;
  aiConfidence?: number;
}

// ===== Compliance Types =====
export type ComplianceStatus = 'compliant' | 'non_compliant' | 'pending_review' | 'waiver_granted';

export interface ComplianceCheck {
  id: string;
  policyId: string;
  regulation: string;
  jurisdiction: string;
  status: ComplianceStatus;
  checkedAt: string;
  findings: string[];
  requiredActions: string[];
  dueDate?: string;
}

// ===== Pricing Types =====
export interface PricingQuote {
  id: string;
  policyId: string;
  basePremium: number;
  adjustedPremium: number;
  discounts: PricingAdjustment[];
  surcharges: PricingAdjustment[];
  taxes: number;
  totalPremium: number;
  validUntil: string;
  calculatedAt: string;
}

export interface PricingAdjustment {
  name: string;
  type: 'percentage' | 'flat';
  value: number;
  appliedAmount: number;
  reason: string;
}

// ===== Reinsurance Types =====
export interface ReinsuranceTreaty {
  id: string;
  name: string;
  type: 'quota_share' | 'excess_of_loss' | 'surplus' | 'facultative';
  reinsurer: string;
  retentionLimit: number;
  cessionPercentage: number;
  effectiveDate: string;
  expirationDate: string;
  status: 'active' | 'expired' | 'pending';
}

// ===== Fraud Detection Types =====
export interface FraudAlert {
  id: string;
  policyId: string;
  alertType: 'high_risk' | 'suspicious_pattern' | 'watchlist_match' | 'anomaly';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  indicators: string[];
  fraudScore: number;
  detectedAt: string;
  status: 'new' | 'investigating' | 'confirmed' | 'dismissed';
}

// ===== Customer Types =====
export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  customerSince: string;
  totalPolicies: number;
  totalPremium: number;
  claimsHistory: number;
  creditScore: number;
  segment: 'enterprise' | 'mid_market' | 'small_business' | 'individual';
}

// ===== Notification Types =====
export type NotificationChannel = 'email' | 'sms' | 'in_app' | 'push';
export type NotificationPriority = 'urgent' | 'high' | 'normal' | 'low';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'policy_update' | 'risk_alert' | 'compliance_deadline' | 'claim_filed' | 'document_received' | 'fraud_alert' | 'system';
  priority: NotificationPriority;
  channels: NotificationChannel[];
  read: boolean;
  createdAt: string;
  relatedEntityId?: string;
  relatedEntityType?: string;
}

// ===== Event Stream Types =====
export type EventType =
  | 'policy.submitted'
  | 'policy.updated'
  | 'policy.approved'
  | 'policy.declined'
  | 'risk.assessed'
  | 'risk.alert'
  | 'claim.filed'
  | 'claim.updated'
  | 'document.uploaded'
  | 'document.classified'
  | 'compliance.check'
  | 'compliance.alert'
  | 'pricing.calculated'
  | 'fraud.detected'
  | 'notification.sent';

export interface StreamEvent {
  id: string;
  type: EventType;
  source: string;
  timestamp: string;
  data: Record<string, unknown>;
  metadata: {
    correlationId: string;
    partition: number;
    offset: number;
    topic: string;
  };
}

// ===== Dashboard Types =====
export interface DashboardStats {
  totalPolicies: number;
  pendingReview: number;
  approvedToday: number;
  declinedToday: number;
  totalPremium: number;
  avgRiskScore: number;
  openClaims: number;
  complianceRate: number;
  fraudAlerts: number;
  eventsProcessed: number;
}

export type UserRole = 'underwriter' | 'assistant';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
}
