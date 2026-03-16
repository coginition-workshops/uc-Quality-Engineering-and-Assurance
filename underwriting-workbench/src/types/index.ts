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
