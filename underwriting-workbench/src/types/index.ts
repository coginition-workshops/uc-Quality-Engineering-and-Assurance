// Core types for the Underwriting Workbench application

export interface Submission {
  id: string;
  applicantName: string;
  applicantEmail: string;
  businessType: string;
  policyType: "commercial_property" | "general_liability" | "professional_liability" | "workers_comp" | "cyber";
  coverageAmount: number;
  premium: number;
  status: "new" | "in_review" | "risk_assessed" | "documents_pending" | "compliance_check" | "approved" | "declined" | "referred";
  priority: "low" | "medium" | "high" | "urgent";
  assignedTo: string;
  submittedAt: string;
  updatedAt: string;
  location: {
    address: string;
    city: string;
    state: string;
    zip: string;
    lat?: number;
    lng?: number;
  };
  riskScore?: number;
  creditScore?: number;
  complianceStatus?: "pending" | "passed" | "failed" | "review_required";
  fraudRisk?: "low" | "medium" | "high";
  documents: Document[];
  notes: Note[];
}

export interface Document {
  id: string;
  name: string;
  type: "application" | "financial_statement" | "loss_run" | "inspection_report" | "certificate" | "endorsement";
  status: "uploaded" | "processing" | "verified" | "rejected";
  uploadedAt: string;
  size: number;
  url?: string;
}

export interface Note {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  type: "general" | "risk" | "compliance" | "system";
}

export interface RiskAssessment {
  submissionId: string;
  overallScore: number;
  factors: RiskFactor[];
  recommendation: "approve" | "decline" | "refer" | "request_more_info";
  assessedAt: string;
}

export interface RiskFactor {
  name: string;
  score: number;
  weight: number;
  category: "financial" | "operational" | "environmental" | "historical" | "compliance";
  details: string;
}

export interface CreditCheckResult {
  submissionId: string;
  score: number;
  rating: "excellent" | "good" | "fair" | "poor";
  delinquencies: number;
  bankruptcies: number;
  liens: number;
  checkedAt: string;
}

export interface ComplianceResult {
  submissionId: string;
  status: "passed" | "failed" | "review_required";
  checks: ComplianceCheck[];
  checkedAt: string;
}

export interface ComplianceCheck {
  name: string;
  status: "passed" | "failed" | "warning";
  details: string;
  regulation: string;
}

export interface FraudDetectionResult {
  submissionId: string;
  riskLevel: "low" | "medium" | "high";
  score: number;
  indicators: FraudIndicator[];
  checkedAt: string;
}

export interface FraudIndicator {
  type: string;
  severity: "low" | "medium" | "high";
  description: string;
  confidence: number;
}

export interface PricingResult {
  submissionId: string;
  basePremium: number;
  adjustedPremium: number;
  adjustments: PricingAdjustment[];
  calculatedAt: string;
}

export interface PricingAdjustment {
  factor: string;
  impact: number;
  reason: string;
}

export interface ReinsuranceResult {
  submissionId: string;
  required: boolean;
  treaties: ReinsuranceTreaty[];
  totalCeded: number;
  netRetention: number;
  evaluatedAt: string;
}

export interface ReinsuranceTreaty {
  name: string;
  type: "quota_share" | "excess_of_loss" | "surplus";
  cededPercentage: number;
  limit: number;
}

export interface ClaimsHistoryResult {
  submissionId: string;
  totalClaims: number;
  totalPaid: number;
  openClaims: number;
  claims: Claim[];
  retrievedAt: string;
}

export interface Claim {
  id: string;
  date: string;
  type: string;
  amount: number;
  status: "open" | "closed" | "pending";
  description: string;
}

export interface GeocodingResult {
  submissionId: string;
  lat: number;
  lng: number;
  riskZone: string;
  naturalDisasterRisk: "low" | "medium" | "high";
  floodZone: boolean;
  earthquakeZone: boolean;
  geocodedAt: string;
}

export interface Notification {
  id: string;
  type: "info" | "warning" | "error" | "success";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  submissionId?: string;
}

export interface StreamEvent {
  id: string;
  type: "submission_created" | "status_changed" | "risk_assessed" | "document_uploaded" | "compliance_updated" | "fraud_alert" | "pricing_updated" | "notification";
  payload: Record<string, unknown>;
  timestamp: string;
  source: string;
}

export interface DashboardMetrics {
  totalSubmissions: number;
  pendingReview: number;
  approved: number;
  declined: number;
  averageRiskScore: number;
  totalPremium: number;
  complianceRate: number;
  avgProcessingTime: number;
}

export interface User {
  id: string;
  name: string;
  role: "underwriter" | "assistant" | "manager";
  email: string;
}

// Claims Management types
export interface ClaimRecord {
  id: string;
  claimNumber: string;
  policyId: string;
  policyHolder: string;
  type: "property_damage" | "bodily_injury" | "professional_error" | "cyber_breach" | "workers_comp" | "product_liability" | "environmental";
  status: "reported" | "under_investigation" | "approved" | "denied" | "settled" | "closed" | "reopened";
  priority: "low" | "medium" | "high" | "critical";
  dateReported: string;
  dateOfLoss: string;
  reserveAmount: number;
  paidAmount: number;
  claimantName: string;
  claimantContact: string;
  adjuster: string;
  description: string;
  location: string;
  documents: Document[];
  timeline: ClaimTimelineEvent[];
}

export interface ClaimTimelineEvent {
  id: string;
  date: string;
  action: string;
  actor: string;
  details: string;
}

export interface ClaimsSummary {
  totalClaims: number;
  openClaims: number;
  underInvestigation: number;
  settledThisMonth: number;
  totalReserves: number;
  totalPaid: number;
  avgSettlementTime: number;
  claimsByType: { type: string; count: number }[];
}

// Policy Queue types
export interface PolicyQueueItem {
  id: string;
  submissionId: string;
  policyNumber: string;
  applicantName: string;
  policyType: Submission["policyType"];
  coverageAmount: number;
  premium: number;
  queueStatus: "pending_review" | "in_progress" | "pending_approval" | "pending_documents" | "escalated" | "ready_to_bind";
  priority: "low" | "medium" | "high" | "urgent";
  assignedTo: string;
  enteredQueueAt: string;
  slaDeadline: string;
  slaBreached: boolean;
  completionPercentage: number;
  requiredActions: PolicyAction[];
  notes: string;
}

export interface PolicyAction {
  id: string;
  action: string;
  status: "pending" | "completed" | "skipped";
  assignedTo: string;
  dueDate: string;
}

export interface PolicyQueueSummary {
  totalInQueue: number;
  pendingReview: number;
  inProgress: number;
  escalated: number;
  slaBreached: number;
  avgTimeInQueue: number;
  readyToBind: number;
}

// Reinsurance Management types
export interface ReinsuranceTreatyRecord {
  id: string;
  name: string;
  type: "quota_share" | "excess_of_loss" | "surplus" | "facultative" | "catastrophe";
  status: "active" | "expired" | "pending_renewal" | "terminated";
  reinsurer: string;
  effectiveDate: string;
  expirationDate: string;
  limit: number;
  retention: number;
  cededPercentage: number;
  premium: number;
  commissionRate: number;
  linesOfBusiness: string[];
  capacityUsed: number;
  capacityTotal: number;
}

export interface ReinsuranceSummary {
  activeTreaties: number;
  totalCapacity: number;
  usedCapacity: number;
  totalCededPremium: number;
  pendingRenewals: number;
  expiringIn30Days: number;
}

// Fraud Detection Management types
export interface FraudCase {
  id: string;
  caseNumber: string;
  submissionId: string;
  applicantName: string;
  riskLevel: "low" | "medium" | "high" | "critical";
  score: number;
  status: "new" | "under_review" | "investigating" | "confirmed_fraud" | "cleared" | "referred_to_siu";
  detectedAt: string;
  assignedTo: string;
  indicators: FraudIndicator[];
  estimatedExposure: number;
  notes: string;
  relatedCases: string[];
}

export interface FraudSummary {
  totalAlerts: number;
  highRiskAlerts: number;
  underInvestigation: number;
  confirmedFraud: number;
  cleared: number;
  totalExposure: number;
  avgDetectionScore: number;
  alertsByType: { type: string; count: number }[];
}

// Customer 360 types
export interface Customer {
  id: string;
  name: string;
  type: "individual" | "business";
  industry: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  since: string;
  segment: "standard" | "preferred" | "vip" | "high_risk";
  relationshipManager: string;
  overallRiskScore: number;
  creditScore: number;
  lifetimeValue: number;
  policies: CustomerPolicy[];
  claims: CustomerClaim[];
  interactions: CustomerInteraction[];
  riskProfile: CustomerRiskProfile;
}

export interface CustomerPolicy {
  id: string;
  policyNumber: string;
  type: string;
  status: "active" | "expired" | "cancelled" | "pending";
  effectiveDate: string;
  expirationDate: string;
  premium: number;
  coverageAmount: number;
}

export interface CustomerClaim {
  id: string;
  claimNumber: string;
  policyId: string;
  type: string;
  amount: number;
  status: "open" | "closed" | "pending";
  date: string;
}

export interface CustomerInteraction {
  id: string;
  date: string;
  type: "call" | "email" | "meeting" | "document" | "system";
  subject: string;
  summary: string;
  agent: string;
}

export interface CustomerRiskProfile {
  overallScore: number;
  financialStability: number;
  claimsHistory: number;
  complianceRecord: number;
  paymentHistory: number;
  industryRisk: number;
  trend: "improving" | "stable" | "declining";
}
