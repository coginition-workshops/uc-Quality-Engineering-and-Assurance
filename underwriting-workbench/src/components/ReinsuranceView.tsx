"use client";

import { ReinsuranceTreatyRecord, ReinsuranceSummary } from "@/types";
import {
  Shield,
  TrendingUp,
  Clock,
  DollarSign,
  BarChart3,
  AlertTriangle,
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
} from "recharts";

interface ReinsuranceViewProps {
  treaties: ReinsuranceTreatyRecord[];
  summary: ReinsuranceSummary;
}

const statusColors: Record<ReinsuranceTreatyRecord["status"], string> = {
  active: "bg-emerald-100 text-emerald-700",
  expired: "bg-slate-100 text-slate-600",
  pending_renewal: "bg-amber-100 text-amber-700",
  terminated: "bg-red-100 text-red-700",
};

const typeColors: Record<ReinsuranceTreatyRecord["type"], string> = {
  quota_share: "bg-blue-100 text-blue-700",
  excess_of_loss: "bg-purple-100 text-purple-700",
  surplus: "bg-cyan-100 text-cyan-700",
  facultative: "bg-amber-100 text-amber-700",
  catastrophe: "bg-red-100 text-red-700",
};

const CHART_COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"];

export default function ReinsuranceView({ treaties, summary }: ReinsuranceViewProps) {
  const capacityData = treaties
    .filter((t) => t.status === "active")
    .map((t) => ({
      name: t.name.length > 20 ? t.name.substring(0, 20) + "..." : t.name,
      used: t.capacityUsed / 1000000,
      available: (t.capacityTotal - t.capacityUsed) / 1000000,
    }));

  const typeDistribution = Object.entries(
    treaties.reduce((acc, t) => {
      const label = t.type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      acc[label] = (acc[label] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Reinsurance Management</h2>
        <p className="text-sm text-slate-500 mt-1">Treaty management, capacity tracking, and cession analysis</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Shield size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.activeTreaties}</p>
              <p className="text-xs text-slate-500">Active Treaties</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">${(summary.totalCapacity / 1000000).toFixed(0)}M</p>
              <p className="text-xs text-slate-500">Total Capacity</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">${(summary.totalCededPremium / 1000000).toFixed(1)}M</p>
              <p className="text-xs text-slate-500">Ceded Premium</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">{summary.pendingRenewals}</p>
              <p className="text-xs text-slate-500">Pending Renewals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <BarChart3 size={16} />
            Capacity Utilization ($M)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={capacityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="used" stackId="a" fill="#3B82F6" name="Used" radius={[0, 0, 0, 0]} />
              <Bar dataKey="available" stackId="a" fill="#E2E8F0" name="Available" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Treaty Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={typeDistribution}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
              >
                {typeDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Overall Capacity Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-700">Overall Capacity Utilization</h3>
          <span className="text-sm text-slate-500">
            ${(summary.usedCapacity / 1000000).toFixed(0)}M / ${(summary.totalCapacity / 1000000).toFixed(0)}M
            ({((summary.usedCapacity / summary.totalCapacity) * 100).toFixed(1)}%)
          </span>
        </div>
        <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all"
            style={{ width: `${(summary.usedCapacity / summary.totalCapacity) * 100}%` }}
          />
        </div>
      </div>

      {/* Treaties Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700">Treaty Portfolio</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Treaty</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Type</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Reinsurer</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Status</th>
                <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Limit</th>
                <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Ceded %</th>
                <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Premium</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Capacity</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Expiration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {treaties.map((treaty) => {
                const capacityPct = (treaty.capacityUsed / treaty.capacityTotal) * 100;
                return (
                  <tr key={treaty.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-slate-800">{treaty.name}</p>
                      <p className="text-xs text-slate-500">{treaty.linesOfBusiness.join(", ")}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[treaty.type]}`}>
                        {treaty.type.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">{treaty.reinsurer}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[treaty.status]}`}>
                        {treaty.status.replace(/_/g, " ")}
                      </span>
                      {treaty.status === "pending_renewal" && (
                        <AlertTriangle size={12} className="inline ml-1 text-amber-500" />
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-slate-700">${(treaty.limit / 1000000).toFixed(0)}M</td>
                    <td className="px-4 py-3 text-sm text-right text-slate-700">{treaty.cededPercentage > 0 ? `${treaty.cededPercentage}%` : "XoL"}</td>
                    <td className="px-4 py-3 text-sm text-right text-slate-700">${(treaty.premium / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3 w-32">
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${capacityPct > 80 ? "bg-red-500" : capacityPct > 50 ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: `${capacityPct}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{capacityPct.toFixed(0)}%</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">{treaty.expirationDate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
