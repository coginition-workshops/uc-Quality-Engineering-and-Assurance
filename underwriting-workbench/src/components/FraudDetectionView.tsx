"use client";

import { useState } from "react";
import { FraudCase, FraudSummary } from "@/types";
import {
  ShieldAlert,
  Search,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface FraudDetectionViewProps {
  cases: FraudCase[];
  summary: FraudSummary;
}

const riskColors: Record<FraudCase["riskLevel"], string> = {
  low: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700",
};

const statusColors: Record<FraudCase["status"], string> = {
  new: "bg-blue-100 text-blue-700",
  under_review: "bg-cyan-100 text-cyan-700",
  investigating: "bg-amber-100 text-amber-700",
  confirmed_fraud: "bg-red-100 text-red-700",
  cleared: "bg-emerald-100 text-emerald-700",
  referred_to_siu: "bg-purple-100 text-purple-700",
};

const statusLabels: Record<FraudCase["status"], string> = {
  new: "New",
  under_review: "Under Review",
  investigating: "Investigating",
  confirmed_fraud: "Confirmed Fraud",
  cleared: "Cleared",
  referred_to_siu: "Referred to SIU",
};

export default function FraudDetectionView({ cases, summary }: FraudDetectionViewProps) {
  const [expandedCase, setExpandedCase] = useState<string | null>(null);
  const [filterRisk, setFilterRisk] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCases = cases
    .filter((c) => {
      const matchesRisk = filterRisk === "all" || c.riskLevel === filterRisk;
      const matchesSearch =
        searchTerm === "" ||
        c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.applicantName.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesRisk && matchesSearch;
    })
    .sort((a, b) => {
      const riskOrder: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };
      return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
    });

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-red-600";
    if (score >= 60) return "text-orange-600";
    if (score >= 40) return "text-amber-600";
    return "text-emerald-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-red-500";
    if (score >= 60) return "bg-orange-500";
    if (score >= 40) return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Fraud Detection</h2>
        <p className="text-sm text-slate-500 mt-1">AI-powered fraud alerts, investigation tracking, and risk assessment</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShieldAlert size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.totalAlerts}</p>
              <p className="text-xs text-slate-500">Total Alerts</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{summary.highRiskAlerts}</p>
              <p className="text-xs text-slate-500">High/Critical Risk</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Eye size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">{summary.underInvestigation}</p>
              <p className="text-xs text-slate-500">Under Investigation</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{summary.confirmedFraud}</p>
              <p className="text-xs text-slate-500">Confirmed Fraud</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">${(summary.totalExposure / 1000000).toFixed(1)}M</p>
              <p className="text-xs text-slate-500">Total Exposure</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Types Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Fraud Indicator Distribution</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={summary.alertsByType} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="type" type="category" tick={{ fontSize: 11 }} width={140} />
            <Tooltip />
            <Bar dataKey="count" fill="#EF4444" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search cases..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={filterRisk}
          onChange={(e) => setFilterRisk(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Risk Levels</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Fraud Cases */}
      <div className="space-y-3">
        {filteredCases.map((fraudCase) => {
          const isExpanded = expandedCase === fraudCase.id;
          return (
            <div key={fraudCase.id} className={`bg-white rounded-xl border overflow-hidden ${
              fraudCase.riskLevel === "critical" ? "border-red-300" :
              fraudCase.riskLevel === "high" ? "border-orange-200" : "border-slate-200"
            }`}>
              <button
                onClick={() => setExpandedCase(isExpanded ? null : fraudCase.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    fraudCase.riskLevel === "critical" ? "bg-red-100" :
                    fraudCase.riskLevel === "high" ? "bg-orange-100" :
                    fraudCase.riskLevel === "medium" ? "bg-amber-100" : "bg-emerald-100"
                  }`}>
                    <Target size={20} className={getScoreColor(fraudCase.score)} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">{fraudCase.caseNumber}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${riskColors[fraudCase.riskLevel]}`}>
                        {fraudCase.riskLevel}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[fraudCase.status]}`}>
                        {statusLabels[fraudCase.status]}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">{fraudCase.applicantName} | {fraudCase.submissionId}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  {/* Score Gauge */}
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${getScoreBg(fraudCase.score)}`} style={{ width: `${fraudCase.score}%` }} />
                    </div>
                    <span className={`text-sm font-bold ${getScoreColor(fraudCase.score)}`}>{fraudCase.score}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">${fraudCase.estimatedExposure.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Exposure</p>
                  </div>
                  <span className="text-xs text-slate-500">{fraudCase.indicators.length} indicators</span>
                  {isExpanded ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Assigned To</p>
                      <p className="text-sm text-slate-800">{fraudCase.assignedTo}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Detected</p>
                      <p className="text-sm text-slate-800">{new Date(fraudCase.detectedAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Related Cases</p>
                      <p className="text-sm text-slate-800">{fraudCase.relatedCases.length > 0 ? fraudCase.relatedCases.join(", ") : "None"}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Investigation Notes</p>
                    <p className="text-sm text-slate-700">{fraudCase.notes}</p>
                  </div>

                  {/* Indicators */}
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Fraud Indicators</p>
                    <div className="space-y-2">
                      {fraudCase.indicators.map((indicator, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-slate-800">{indicator.type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                indicator.severity === "high" ? "bg-red-100 text-red-700" :
                                indicator.severity === "medium" ? "bg-amber-100 text-amber-700" :
                                "bg-emerald-100 text-emerald-700"
                              }`}>
                                {indicator.severity}
                              </span>
                            </div>
                            <span className="text-xs text-slate-500">Confidence: {(indicator.confidence * 100).toFixed(0)}%</span>
                          </div>
                          <p className="text-xs text-slate-600">{indicator.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    {fraudCase.status === "new" && (
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                        Assign Investigator
                      </button>
                    )}
                    {(fraudCase.status === "under_review" || fraudCase.status === "investigating") && (
                      <>
                        <button className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors">
                          Confirm Fraud
                        </button>
                        <button className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-1">
                          <CheckCircle size={14} />
                          Clear
                        </button>
                        <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors">
                          Refer to SIU
                        </button>
                      </>
                    )}
                    <button className="px-4 py-2 border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors">
                      View Submission
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
