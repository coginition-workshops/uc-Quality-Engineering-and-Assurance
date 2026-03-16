"use client";

import { Submission } from "@/types";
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
  AreaChart,
  Area,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

interface AnalyticsViewProps {
  submissions: Submission[];
}

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#84CC16"];

export default function AnalyticsView({ submissions }: AnalyticsViewProps) {
  const riskDistribution = [
    { range: "0-20", count: submissions.filter((s) => s.riskScore !== undefined && s.riskScore <= 20).length },
    { range: "21-40", count: submissions.filter((s) => s.riskScore !== undefined && s.riskScore > 20 && s.riskScore <= 40).length },
    { range: "41-60", count: submissions.filter((s) => s.riskScore !== undefined && s.riskScore > 40 && s.riskScore <= 60).length },
    { range: "61-80", count: submissions.filter((s) => s.riskScore !== undefined && s.riskScore > 60 && s.riskScore <= 80).length },
    { range: "81-100", count: submissions.filter((s) => s.riskScore !== undefined && s.riskScore > 80).length },
  ];

  const stateData = Object.entries(
    submissions.reduce((acc, s) => {
      acc[s.location.state] = (acc[s.location.state] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([state, count]) => ({ state, count }));

  const monthlyTrend = [
    { month: "Jan", submissions: 12, approved: 8, declined: 2, premium: 450 },
    { month: "Feb", submissions: 15, approved: 10, declined: 3, premium: 620 },
    { month: "Mar", submissions: 8, approved: 3, declined: 1, premium: 690 },
  ];

  const policyMix = [
    { name: "Cyber", value: submissions.filter((s) => s.policyType === "cyber").length },
    { name: "General Liability", value: submissions.filter((s) => s.policyType === "general_liability").length },
    { name: "Professional Liability", value: submissions.filter((s) => s.policyType === "professional_liability").length },
    { name: "Workers Comp", value: submissions.filter((s) => s.policyType === "workers_comp").length },
    { name: "Commercial Property", value: submissions.filter((s) => s.policyType === "commercial_property").length },
  ].filter((d) => d.value > 0);

  const performanceRadar = [
    { metric: "Speed", value: 78 },
    { metric: "Accuracy", value: 85 },
    { metric: "Compliance", value: 92 },
    { metric: "Customer Sat", value: 88 },
    { metric: "Loss Ratio", value: 72 },
    { metric: "Hit Rate", value: 65 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Analytics</h2>
        <p className="text-sm text-slate-500 mt-1">Underwriting portfolio analysis and trends</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Risk Score Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Risk Score Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={riskDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="range" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Policy Mix */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Policy Type Mix</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={policyMix} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                {policyMix.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Monthly Submission Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="submissions" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
              <Area type="monotone" dataKey="approved" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
              <Area type="monotone" dataKey="declined" stackId="3" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Radar */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Underwriting Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={performanceRadar}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Radar name="Performance" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 col-span-2">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Submissions by State</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stateData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="state" type="category" tick={{ fontSize: 12 }} width={40} />
              <Tooltip />
              <Bar dataKey="count" fill="#06B6D4" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
