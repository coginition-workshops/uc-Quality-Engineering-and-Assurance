"use client";

import { useState } from "react";
import { Submission, RiskAssessment, CreditCheckResult, ComplianceResult, FraudDetectionResult, PricingResult, ClaimsHistoryResult, GeocodingResult, ReinsuranceResult } from "@/types";
import {
  ArrowLeft,
  Shield,
  CreditCard,
  AlertTriangle,
  FileText,
  DollarSign,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  RefreshCw,
  Building,
  Scale,
} from "lucide-react";

interface SubmissionDetailProps {
  submission: Submission;
  onBack: () => void;
}

type TabId = "overview" | "risk" | "credit" | "compliance" | "fraud" | "pricing" | "claims" | "location" | "documents" | "reinsurance";

export default function SubmissionDetail({ submission, onBack }: SubmissionDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [riskData, setRiskData] = useState<RiskAssessment | null>(null);
  const [creditData, setCreditData] = useState<CreditCheckResult | null>(null);
  const [complianceData, setComplianceData] = useState<ComplianceResult | null>(null);
  const [fraudData, setFraudData] = useState<FraudDetectionResult | null>(null);
  const [pricingData, setPricingData] = useState<PricingResult | null>(null);
  const [claimsData, setClaimsData] = useState<ClaimsHistoryResult | null>(null);
  const [geocodingData, setGeocodingData] = useState<GeocodingResult | null>(null);
  const [reinsuranceData, setReinsuranceData] = useState<ReinsuranceResult | null>(null);

  const callApi = async <T,>(endpoint: string, setter: React.Dispatch<React.SetStateAction<T | null>>, key: string) => {
    setLoading((prev) => ({ ...prev, [key]: true }));
    try {
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: submission.id, state: submission.location.state }),
      });
      const data: T = await res.json();
      setter(data);
    } catch (err) {
      console.error(`API call to ${endpoint} failed:`, err);
    } finally {
      setLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const runAllAssessments = async () => {
    await Promise.all([
      callApi<RiskAssessment>("risk-scoring", setRiskData, "risk"),
      callApi<CreditCheckResult>("credit-check", setCreditData, "credit"),
      callApi<ComplianceResult>("compliance", setComplianceData, "compliance"),
      callApi<FraudDetectionResult>("fraud-detection", setFraudData, "fraud"),
      callApi<PricingResult>("pricing-engine", setPricingData, "pricing"),
      callApi<ClaimsHistoryResult>("claims-history", setClaimsData, "claims"),
      callApi<GeocodingResult>("geocoding", setGeocodingData, "geocoding"),
      callApi<ReinsuranceResult>("reinsurance", setReinsuranceData, "reinsurance"),
    ]);
  };

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: FileText },
    { id: "risk", label: "Risk", icon: Shield },
    { id: "credit", label: "Credit", icon: CreditCard },
    { id: "compliance", label: "Compliance", icon: AlertTriangle },
    { id: "fraud", label: "Fraud", icon: AlertTriangle },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "claims", label: "Claims", icon: Clock },
    { id: "reinsurance", label: "Reinsurance", icon: Scale },
    { id: "location", label: "Location", icon: MapPin },
    { id: "documents", label: "Documents", icon: FileText },
  ];

  const statusColors: Record<string, string> = {
    new: "bg-blue-100 text-blue-700",
    in_review: "bg-amber-100 text-amber-700",
    risk_assessed: "bg-violet-100 text-violet-700",
    documents_pending: "bg-orange-100 text-orange-700",
    compliance_check: "bg-cyan-100 text-cyan-700",
    approved: "bg-emerald-100 text-emerald-700",
    declined: "bg-red-100 text-red-700",
    referred: "bg-pink-100 text-pink-700",
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-800">{submission.applicantName}</h2>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[submission.status]}`}>
                {submission.status.replace(/_/g, " ")}
              </span>
            </div>
            <p className="text-sm text-slate-500">{submission.id} | {submission.businessType} | {submission.location.city}, {submission.location.state}</p>
          </div>
        </div>
        <button
          onClick={runAllAssessments}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          <RefreshCw size={16} />
          Run All Assessments
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon size={16} />
              {tab.label}
              {loading[tab.id] && <Loader2 size={14} className="animate-spin" />}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 min-h-96">
        {activeTab === "overview" && (
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Applicant Details</h3>
              <div className="space-y-3">
                <InfoRow label="Business Name" value={submission.applicantName} />
                <InfoRow label="Email" value={submission.applicantEmail} />
                <InfoRow label="Business Type" value={submission.businessType} />
                <InfoRow label="Policy Type" value={submission.policyType.replace(/_/g, " ")} />
                <InfoRow label="Coverage Amount" value={`$${submission.coverageAmount.toLocaleString()}`} />
                <InfoRow label="Premium" value={`$${submission.premium.toLocaleString()}`} />
                <InfoRow label="Priority" value={submission.priority} />
                <InfoRow label="Assigned To" value={submission.assignedTo} />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Location & Status</h3>
              <div className="space-y-3">
                <InfoRow label="Address" value={submission.location.address} />
                <InfoRow label="City" value={submission.location.city} />
                <InfoRow label="State" value={submission.location.state} />
                <InfoRow label="ZIP" value={submission.location.zip} />
                <InfoRow label="Risk Score" value={submission.riskScore?.toString() ?? "Pending"} />
                <InfoRow label="Credit Score" value={submission.creditScore?.toString() ?? "Pending"} />
                <InfoRow label="Compliance" value={submission.complianceStatus ?? "Pending"} />
                <InfoRow label="Fraud Risk" value={submission.fraudRisk ?? "Pending"} />
              </div>
            </div>
            {submission.notes.length > 0 && (
              <div className="col-span-2 space-y-3">
                <h3 className="text-lg font-semibold text-slate-800">Notes</h3>
                {submission.notes.map((note) => (
                  <div key={note.id} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{note.author}</span>
                      <span className="text-xs text-slate-400">{new Date(note.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-slate-600">{note.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "risk" && (
          <ApiPanel
            title="Risk Assessment"
            icon={Shield}
            loading={loading.risk}
            data={riskData}
            onFetch={() => callApi<RiskAssessment>("risk-scoring", setRiskData, "risk")}
          >
            {riskData && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-slate-800">{riskData.overallScore}</p>
                    <p className="text-sm text-slate-500">Overall Score</p>
                  </div>
                  <div className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    riskData.recommendation === "approve" ? "bg-emerald-100 text-emerald-700" :
                    riskData.recommendation === "decline" ? "bg-red-100 text-red-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>
                    Recommendation: {riskData.recommendation.replace(/_/g, " ")}
                  </div>
                </div>
                <div className="space-y-3">
                  {riskData.factors.map((factor, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">{factor.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400">Weight: {(factor.weight * 100).toFixed(0)}%</span>
                          <span className="text-sm font-semibold text-slate-800">{factor.score}</span>
                        </div>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2 mb-1">
                        <div className={`h-2 rounded-full ${factor.score >= 70 ? "bg-emerald-500" : factor.score >= 50 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${factor.score}%` }} />
                      </div>
                      <p className="text-xs text-slate-500">{factor.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "credit" && (
          <ApiPanel title="Credit Check" icon={CreditCard} loading={loading.credit} data={creditData} onFetch={() => callApi<CreditCheckResult>("credit-check", setCreditData, "credit")}>
            {creditData && (
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <MetricCard label="Credit Score" value={creditData.score.toString()} color={creditData.score >= 700 ? "emerald" : creditData.score >= 600 ? "amber" : "red"} />
                  <MetricCard label="Rating" value={creditData.rating} color="blue" />
                  <MetricCard label="Delinquencies" value={creditData.delinquencies.toString()} color={creditData.delinquencies === 0 ? "emerald" : "red"} />
                  <MetricCard label="Bankruptcies" value={creditData.bankruptcies.toString()} color={creditData.bankruptcies === 0 ? "emerald" : "red"} />
                </div>
                <InfoRow label="Liens" value={creditData.liens.toString()} />
                <InfoRow label="Checked At" value={new Date(creditData.checkedAt).toLocaleString()} />
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "compliance" && (
          <ApiPanel title="Compliance Verification" icon={AlertTriangle} loading={loading.compliance} data={complianceData} onFetch={() => callApi<ComplianceResult>("compliance", setComplianceData, "compliance")}>
            {complianceData && (
              <div className="space-y-4">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  complianceData.status === "passed" ? "bg-emerald-100 text-emerald-700" :
                  complianceData.status === "failed" ? "bg-red-100 text-red-700" :
                  "bg-amber-100 text-amber-700"
                }`}>
                  {complianceData.status === "passed" ? <CheckCircle size={16} /> : <XCircle size={16} />}
                  Overall: {complianceData.status.replace(/_/g, " ")}
                </div>
                <div className="space-y-2">
                  {complianceData.checks.map((check, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{check.name}</p>
                        <p className="text-xs text-slate-500">{check.regulation} - {check.details}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        check.status === "passed" ? "bg-emerald-100 text-emerald-700" :
                        check.status === "failed" ? "bg-red-100 text-red-700" :
                        "bg-amber-100 text-amber-700"
                      }`}>{check.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "fraud" && (
          <ApiPanel title="Fraud Detection" icon={AlertTriangle} loading={loading.fraud} data={fraudData} onFetch={() => callApi<FraudDetectionResult>("fraud-detection", setFraudData, "fraud")}>
            {fraudData && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <MetricCard label="Risk Level" value={fraudData.riskLevel} color={fraudData.riskLevel === "low" ? "emerald" : fraudData.riskLevel === "medium" ? "amber" : "red"} />
                  <MetricCard label="Score" value={fraudData.score.toString()} color="blue" />
                  <MetricCard label="Indicators" value={fraudData.indicators.length.toString()} color={fraudData.indicators.length === 0 ? "emerald" : "amber"} />
                </div>
                {fraudData.indicators.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700">Fraud Indicators</h4>
                    {fraudData.indicators.map((ind, i) => (
                      <div key={i} className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-slate-700">{ind.type.replace(/_/g, " ")}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs ${
                            ind.severity === "high" ? "bg-red-100 text-red-700" :
                            ind.severity === "medium" ? "bg-amber-100 text-amber-700" :
                            "bg-slate-100 text-slate-600"
                          }`}>{ind.severity}</span>
                        </div>
                        <p className="text-xs text-slate-500">{ind.description}</p>
                        <p className="text-xs text-slate-400 mt-1">Confidence: {(ind.confidence * 100).toFixed(0)}%</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "pricing" && (
          <ApiPanel title="Pricing Engine" icon={DollarSign} loading={loading.pricing} data={pricingData} onFetch={() => callApi<PricingResult>("pricing-engine", setPricingData, "pricing")}>
            {pricingData && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <MetricCard label="Base Premium" value={`$${pricingData.basePremium.toLocaleString()}`} color="blue" />
                  <MetricCard label="Adjusted Premium" value={`$${pricingData.adjustedPremium.toLocaleString()}`} color="emerald" />
                  <MetricCard label="Net Change" value={`${pricingData.adjustedPremium > pricingData.basePremium ? "+" : ""}$${(pricingData.adjustedPremium - pricingData.basePremium).toLocaleString()}`} color={pricingData.adjustedPremium <= pricingData.basePremium ? "emerald" : "red"} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-slate-700">Premium Adjustments</h4>
                  {pricingData.adjustments.map((adj, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{adj.factor}</p>
                        <p className="text-xs text-slate-500">{adj.reason}</p>
                      </div>
                      <span className={`text-sm font-semibold ${adj.impact < 0 ? "text-emerald-600" : "text-red-600"}`}>
                        {adj.impact < 0 ? "-" : "+"}${Math.abs(adj.impact).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "claims" && (
          <ApiPanel title="Claims History" icon={Clock} loading={loading.claims} data={claimsData} onFetch={() => callApi<ClaimsHistoryResult>("claims-history", setClaimsData, "claims")}>
            {claimsData && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <MetricCard label="Total Claims" value={claimsData.totalClaims.toString()} color="blue" />
                  <MetricCard label="Total Paid" value={`$${claimsData.totalPaid.toLocaleString()}`} color="amber" />
                  <MetricCard label="Open Claims" value={claimsData.openClaims.toString()} color={claimsData.openClaims === 0 ? "emerald" : "red"} />
                </div>
                {claimsData.claims.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700">Claims Detail</h4>
                    {claimsData.claims.map((claim) => (
                      <div key={claim.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-slate-700">{claim.type}</p>
                          <p className="text-xs text-slate-500">{claim.date} - {claim.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-slate-700">${claim.amount.toLocaleString()}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            claim.status === "closed" ? "bg-slate-100 text-slate-600" :
                            claim.status === "open" ? "bg-red-100 text-red-700" :
                            "bg-amber-100 text-amber-700"
                          }`}>{claim.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "reinsurance" && (
          <ApiPanel title="Reinsurance Evaluation" icon={Scale} loading={loading.reinsurance} data={reinsuranceData} onFetch={() => callApi<ReinsuranceResult>("reinsurance", setReinsuranceData, "reinsurance")}>
            {reinsuranceData && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <MetricCard label="Required" value={reinsuranceData.required ? "Yes" : "No"} color={reinsuranceData.required ? "amber" : "emerald"} />
                  <MetricCard label="Total Ceded" value={`$${reinsuranceData.totalCeded.toLocaleString()}`} color="blue" />
                  <MetricCard label="Net Retention" value={`$${reinsuranceData.netRetention.toLocaleString()}`} color="emerald" />
                </div>
                {reinsuranceData.treaties.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700">Applicable Treaties</h4>
                    {reinsuranceData.treaties.map((treaty, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-slate-700">{treaty.name}</p>
                          <p className="text-xs text-slate-500">Type: {treaty.type.replace(/_/g, " ")} | Limit: ${treaty.limit.toLocaleString()}</p>
                        </div>
                        <span className="text-sm font-semibold text-blue-600">{treaty.cededPercentage}% ceded</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "location" && (
          <ApiPanel title="Location & Geocoding" icon={MapPin} loading={loading.geocoding} data={geocodingData} onFetch={() => callApi<GeocodingResult>("geocoding", setGeocodingData, "geocoding")}>
            {geocodingData && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <MetricCard label="Risk Zone" value={geocodingData.riskZone} color="blue" />
                  <MetricCard label="Disaster Risk" value={geocodingData.naturalDisasterRisk} color={geocodingData.naturalDisasterRisk === "low" ? "emerald" : geocodingData.naturalDisasterRisk === "medium" ? "amber" : "red"} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InfoRow label="Latitude" value={geocodingData.lat.toFixed(4)} />
                  <InfoRow label="Longitude" value={geocodingData.lng.toFixed(4)} />
                  <InfoRow label="Flood Zone" value={geocodingData.floodZone ? "Yes" : "No"} />
                  <InfoRow label="Earthquake Zone" value={geocodingData.earthquakeZone ? "Yes" : "No"} />
                </div>
              </div>
            )}
          </ApiPanel>
        )}

        {activeTab === "documents" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">Documents ({submission.documents.length})</h3>
            </div>
            {submission.documents.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">No documents uploaded yet</p>
            ) : (
              <div className="space-y-2">
                {submission.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">{doc.name}</p>
                        <p className="text-xs text-slate-400">{doc.type.replace(/_/g, " ")} | {(doc.size / 1000).toFixed(0)} KB | {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      doc.status === "verified" ? "bg-emerald-100 text-emerald-700" :
                      doc.status === "processing" ? "bg-amber-100 text-amber-700" :
                      doc.status === "rejected" ? "bg-red-100 text-red-700" :
                      "bg-slate-100 text-slate-600"
                    }`}>{doc.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-700 capitalize">{value}</span>
    </div>
  );
}

function MetricCard({ label, value, color }: { label: string; value: string; color: string }) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 border-blue-100",
    emerald: "bg-emerald-50 border-emerald-100",
    amber: "bg-amber-50 border-amber-100",
    red: "bg-red-50 border-red-100",
  };
  return (
    <div className={`p-4 rounded-lg border ${colorMap[color] || colorMap.blue}`}>
      <p className="text-2xl font-bold text-slate-800 capitalize">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{label}</p>
    </div>
  );
}

function ApiPanel({
  title,
  icon: Icon,
  loading,
  data,
  onFetch,
  children,
}: {
  title: string;
  icon: React.ElementType;
  loading: boolean;
  data: unknown;
  onFetch: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={20} className="text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
        </div>
        <button
          onClick={onFetch}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium disabled:opacity-50"
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
          {loading ? "Loading..." : data ? "Refresh" : "Fetch Data"}
        </button>
      </div>
      {loading && !data && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 size={32} className="animate-spin text-blue-500 mx-auto mb-3" />
            <p className="text-sm text-slate-500">Calling {title} API...</p>
          </div>
        </div>
      )}
      {!loading && !data && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Building size={32} className="text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-500">Click &ldquo;Fetch Data&rdquo; to call the {title} API</p>
          </div>
        </div>
      )}
      {data ? children : null}
    </div>
  );
}
