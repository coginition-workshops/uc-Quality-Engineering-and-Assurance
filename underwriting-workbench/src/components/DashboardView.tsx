"use client";

import { DashboardMetrics, Submission, StreamEvent } from "@/types";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  DollarSign,
  Shield,
  Timer,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

interface DashboardViewProps {
  metrics: DashboardMetrics;
  submissions: Submission[];
  recentEvents: StreamEvent[];
}

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#84CC16"];

export default function DashboardView({ metrics, submissions, recentEvents }: DashboardViewProps) {
  const metricCards = [
    { label: "Total Submissions", value: metrics.totalSubmissions, icon: FileText, color: "blue", change: "+12%" },
    { label: "Pending Review", value: metrics.pendingReview, icon: Clock, color: "amber", change: "-3%" },
    { label: "Approved", value: metrics.approved, icon: CheckCircle, color: "emerald", change: "+8%" },
    { label: "Declined", value: metrics.declined, icon: XCircle, color: "red", change: "-2%" },
    { label: "Avg Risk Score", value: metrics.averageRiskScore.toFixed(1), icon: TrendingUp, color: "violet", change: "+1.2" },
    { label: "Total Premium", value: `$${(metrics.totalPremium / 1000).toFixed(0)}K`, icon: DollarSign, color: "emerald", change: "+15%" },
    { label: "Compliance Rate", value: `${metrics.complianceRate}%`, icon: Shield, color: "blue", change: "+2%" },
    { label: "Avg Processing", value: `${metrics.avgProcessingTime}d`, icon: Timer, color: "amber", change: "-0.5d" },
  ];

  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    red: "bg-red-50 text-red-600 border-red-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
  };

  const statusData = [
    { name: "New", value: submissions.filter((s) => s.status === "new").length },
    { name: "In Review", value: submissions.filter((s) => s.status === "in_review").length },
    { name: "Risk Assessed", value: submissions.filter((s) => s.status === "risk_assessed").length },
    { name: "Docs Pending", value: submissions.filter((s) => s.status === "documents_pending").length },
    { name: "Compliance", value: submissions.filter((s) => s.status === "compliance_check").length },
    { name: "Approved", value: submissions.filter((s) => s.status === "approved").length },
    { name: "Declined", value: submissions.filter((s) => s.status === "declined").length },
    { name: "Referred", value: submissions.filter((s) => s.status === "referred").length },
  ].filter((d) => d.value > 0);

  const premiumByType = [
    { type: "Cyber", premium: submissions.filter((s) => s.policyType === "cyber").reduce((sum, s) => sum + s.premium, 0) / 1000 },
    { type: "GL", premium: submissions.filter((s) => s.policyType === "general_liability").reduce((sum, s) => sum + s.premium, 0) / 1000 },
    { type: "PL", premium: submissions.filter((s) => s.policyType === "professional_liability").reduce((sum, s) => sum + s.premium, 0) / 1000 },
    { type: "WC", premium: submissions.filter((s) => s.policyType === "workers_comp").reduce((sum, s) => sum + s.premium, 0) / 1000 },
    { type: "Property", premium: submissions.filter((s) => s.policyType === "commercial_property").reduce((sum, s) => sum + s.premium, 0) / 1000 },
  ];

  const riskTrend = [
    { month: "Sep", score: 62 },
    { month: "Oct", score: 58 },
    { month: "Nov", score: 65 },
    { month: "Dec", score: 60 },
    { month: "Jan", score: 55 },
    { month: "Feb", score: 59 },
    { month: "Mar", score: 58.6 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
        <p className="text-sm text-slate-500 mt-1">Underwriting performance overview</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-4 gap-4">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg border ${colorMap[card.color]}`}>
                  <Icon size={18} />
                </div>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {card.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-800">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Status Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Submission Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Premium by Policy Type */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Premium by Policy Type ($K)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={premiumByType}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="type" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="premium" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Score Trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Average Risk Score Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={riskTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis domain={[40, 80]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: "#8B5CF6" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Recent Stream Events (Kafka / Event Hub)</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {recentEvents.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8">Waiting for events from streaming platform...</p>
          ) : (
            recentEvents.slice(0, 10).map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg text-sm"
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    event.type === "fraud_alert"
                      ? "bg-red-500"
                      : event.type === "submission_created"
                      ? "bg-emerald-500"
                      : event.type === "status_changed"
                      ? "bg-blue-500"
                      : "bg-amber-500"
                  }`}
                />
                <span className="font-mono text-xs text-slate-500 w-32 shrink-0">{event.type}</span>
                <span className="text-slate-600 flex-1 truncate">
                  {JSON.stringify(event.payload).substring(0, 80)}...
                </span>
                <span className="text-xs text-slate-400 shrink-0">{event.source}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
