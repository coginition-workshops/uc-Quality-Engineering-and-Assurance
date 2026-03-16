"use client";

import { useState } from "react";
import { Customer } from "@/types";
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  DollarSign,
  Shield,
  FileText,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  ChevronRight,
  Star,
} from "lucide-react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

interface Customer360ViewProps {
  customers: Customer[];
}

const segmentColors: Record<Customer["segment"], string> = {
  standard: "bg-slate-100 text-slate-700",
  preferred: "bg-blue-100 text-blue-700",
  vip: "bg-purple-100 text-purple-700",
  high_risk: "bg-red-100 text-red-700",
};

const segmentLabels: Record<Customer["segment"], string> = {
  standard: "Standard",
  preferred: "Preferred",
  vip: "VIP",
  high_risk: "High Risk",
};

const policyStatusColors: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  expired: "bg-slate-100 text-slate-600",
  cancelled: "bg-red-100 text-red-700",
  pending: "bg-amber-100 text-amber-700",
};

export default function Customer360View({ customers }: Customer360ViewProps) {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "policies" | "claims" | "interactions" | "risk">("overview");

  const filteredCustomers = customers.filter(
    (c) =>
      searchTerm === "" ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "improving") return <TrendingUp size={14} className="text-emerald-500" />;
    if (trend === "declining") return <TrendingDown size={14} className="text-red-500" />;
    return <Minus size={14} className="text-slate-400" />;
  };

  const renderCustomerDetail = (customer: Customer) => {
    const riskData = [
      { metric: "Financial", value: customer.riskProfile.financialStability },
      { metric: "Claims", value: customer.riskProfile.claimsHistory },
      { metric: "Compliance", value: customer.riskProfile.complianceRecord },
      { metric: "Payment", value: customer.riskProfile.paymentHistory },
      { metric: "Industry", value: customer.riskProfile.industryRisk },
    ];

    return (
      <div className="space-y-6">
        {/* Customer Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                customer.segment === "vip" ? "bg-purple-100" :
                customer.segment === "high_risk" ? "bg-red-100" :
                customer.segment === "preferred" ? "bg-blue-100" : "bg-slate-100"
              }`}>
                {customer.type === "business" ? (
                  <Building2 size={28} className="text-slate-600" />
                ) : (
                  <User size={28} className="text-slate-600" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-slate-800">{customer.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${segmentColors[customer.segment]}`}>
                    {segmentLabels[customer.segment]}
                  </span>
                  {customer.segment === "vip" && <Star size={14} className="text-amber-400 fill-amber-400" />}
                </div>
                <p className="text-sm text-slate-500">{customer.industry}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Mail size={12} />{customer.email}</span>
                  <span className="flex items-center gap-1"><Phone size={12} />{customer.phone}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} />{customer.city}, {customer.state}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} />Since {new Date(customer.since).getFullYear()}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelectedCustomer(null)}
              className="px-3 py-1 text-sm text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              Back to List
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-slate-800">{customer.overallRiskScore}</p>
              <p className="text-xs text-slate-500">Risk Score</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-slate-800">{customer.creditScore}</p>
              <p className="text-xs text-slate-500">Credit Score</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-slate-800">${(customer.lifetimeValue / 1000).toFixed(0)}K</p>
              <p className="text-xs text-slate-500">Lifetime Value</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-slate-800">{customer.policies.length}</p>
              <p className="text-xs text-slate-500">Policies</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
          {(["overview", "policies", "claims", "interactions", "risk"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-2 gap-6">
            {/* Risk Profile Radar */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Shield size={16} />
                Risk Profile
                <TrendIcon trend={customer.riskProfile.trend} />
                <span className="text-xs text-slate-400 font-normal capitalize">{customer.riskProfile.trend}</span>
              </h4>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={riskData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="Risk" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <MessageSquare size={16} />
                Recent Interactions
              </h4>
              <div className="space-y-3">
                {customer.interactions.slice(0, 4).map((interaction) => (
                  <div key={interaction.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-slate-50">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                      interaction.type === "call" ? "bg-blue-100 text-blue-600" :
                      interaction.type === "email" ? "bg-cyan-100 text-cyan-600" :
                      interaction.type === "meeting" ? "bg-purple-100 text-purple-600" :
                      interaction.type === "document" ? "bg-amber-100 text-amber-600" :
                      "bg-slate-100 text-slate-600"
                    }`}>
                      {interaction.type.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800">{interaction.subject}</p>
                      <p className="text-xs text-slate-500">{interaction.summary}</p>
                      <p className="text-xs text-slate-400 mt-1">{new Date(interaction.date).toLocaleDateString()} | {interaction.agent}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Policy Summary */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 col-span-2">
              <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <FileText size={16} />
                Active Policies
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {customer.policies.filter((p) => p.status === "active" || p.status === "pending").map((policy) => (
                  <div key={policy.id} className="p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-slate-800">{policy.policyNumber}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${policyStatusColors[policy.status]}`}>
                        {policy.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-700">{policy.type}</p>
                    <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
                      <span>${policy.premium.toLocaleString()}/yr</span>
                      <span>${(policy.coverageAmount / 1000000).toFixed(1)}M coverage</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "policies" && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Policy</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Type</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Effective</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Expiration</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Premium</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Coverage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customer.policies.map((policy) => (
                  <tr key={policy.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm font-medium text-slate-800">{policy.policyNumber}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{policy.type}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${policyStatusColors[policy.status]}`}>
                        {policy.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700">{policy.effectiveDate}</td>
                    <td className="px-4 py-3 text-sm text-slate-700">{policy.expirationDate}</td>
                    <td className="px-4 py-3 text-sm text-right text-slate-700">${policy.premium.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-right text-slate-700">${(policy.coverageAmount / 1000000).toFixed(1)}M</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "claims" && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {customer.claims.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                <Shield size={40} className="mx-auto mb-2 text-slate-300" />
                <p>No claims history</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Claim #</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Type</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Status</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Date</th>
                    <th className="text-right text-xs font-semibold text-slate-500 uppercase px-4 py-3">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {customer.claims.map((claim) => (
                    <tr key={claim.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-800">{claim.claimNumber}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{claim.type}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          claim.status === "open" ? "bg-amber-100 text-amber-700" :
                          claim.status === "closed" ? "bg-slate-100 text-slate-600" :
                          "bg-blue-100 text-blue-700"
                        }`}>
                          {claim.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">{claim.date}</td>
                      <td className="px-4 py-3 text-sm text-right text-slate-700">${claim.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === "interactions" && (
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="space-y-4">
              {customer.interactions.map((interaction, idx) => (
                <div key={interaction.id} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      interaction.type === "call" ? "bg-blue-100" :
                      interaction.type === "email" ? "bg-cyan-100" :
                      interaction.type === "meeting" ? "bg-purple-100" :
                      interaction.type === "document" ? "bg-amber-100" :
                      "bg-slate-100"
                    }`}>
                      {interaction.type === "call" ? <Phone size={14} className="text-blue-600" /> :
                       interaction.type === "email" ? <Mail size={14} className="text-cyan-600" /> :
                       interaction.type === "meeting" ? <User size={14} className="text-purple-600" /> :
                       interaction.type === "document" ? <FileText size={14} className="text-amber-600" /> :
                       <MessageSquare size={14} className="text-slate-600" />}
                    </div>
                    {idx < customer.interactions.length - 1 && <div className="w-px h-12 bg-slate-200 mt-1" />}
                  </div>
                  <div className="flex-1 -mt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-800">{interaction.subject}</span>
                      <span className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-500 capitalize">{interaction.type}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{interaction.summary}</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(interaction.date).toLocaleString()} | {interaction.agent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "risk" && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-4">Risk Score Breakdown</h4>
              <div className="space-y-4">
                {[
                  { label: "Financial Stability", value: customer.riskProfile.financialStability },
                  { label: "Claims History", value: customer.riskProfile.claimsHistory },
                  { label: "Compliance Record", value: customer.riskProfile.complianceRecord },
                  { label: "Payment History", value: customer.riskProfile.paymentHistory },
                  { label: "Industry Risk", value: customer.riskProfile.industryRisk },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-700">{item.label}</span>
                      <span className={`text-sm font-bold ${
                        item.value >= 80 ? "text-emerald-600" :
                        item.value >= 60 ? "text-blue-600" :
                        item.value >= 40 ? "text-amber-600" : "text-red-600"
                      }`}>{item.value}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.value >= 80 ? "bg-emerald-500" :
                          item.value >= 60 ? "bg-blue-500" :
                          item.value >= 40 ? "bg-amber-500" : "bg-red-500"
                        }`}
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-4">Risk Radar</h4>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={riskData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="Risk" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-2 mt-2">
                <TrendIcon trend={customer.riskProfile.trend} />
                <span className="text-sm text-slate-600 capitalize">Trend: {customer.riskProfile.trend}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Customer List View
  if (selectedCustomer) {
    return renderCustomerDetail(selectedCustomer);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Customer 360</h2>
        <p className="text-sm text-slate-500 mt-1">Unified customer view with policy history, claims, and risk profile</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search customers by name or industry..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Customer Cards */}
      <div className="grid grid-cols-2 gap-4">
        {filteredCustomers.map((customer) => (
          <button
            key={customer.id}
            onClick={() => { setSelectedCustomer(customer); setActiveTab("overview"); }}
            className="bg-white rounded-xl border border-slate-200 p-5 text-left hover:shadow-md hover:border-blue-200 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  customer.segment === "vip" ? "bg-purple-100" :
                  customer.segment === "high_risk" ? "bg-red-100" :
                  customer.segment === "preferred" ? "bg-blue-100" : "bg-slate-100"
                }`}>
                  <Building2 size={24} className="text-slate-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-800">{customer.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${segmentColors[customer.segment]}`}>
                      {segmentLabels[customer.segment]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{customer.industry} | {customer.city}, {customer.state}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>

            <div className="grid grid-cols-4 gap-3 mt-4">
              <div className="text-center">
                <p className={`text-lg font-bold ${
                  customer.overallRiskScore >= 70 ? "text-emerald-600" :
                  customer.overallRiskScore >= 50 ? "text-amber-600" : "text-red-600"
                }`}>{customer.overallRiskScore}</p>
                <p className="text-xs text-slate-500">Risk Score</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">{customer.policies.length}</p>
                <p className="text-xs text-slate-500">Policies</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">{customer.claims.length}</p>
                <p className="text-xs text-slate-500">Claims</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">${(customer.lifetimeValue / 1000).toFixed(0)}K</p>
                <p className="text-xs text-slate-500">LTV</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
              <DollarSign size={12} />
              <span>RM: {customer.relationshipManager}</span>
              <span className="mx-1">|</span>
              <TrendIcon trend={customer.riskProfile.trend} />
              <span className="capitalize">{customer.riskProfile.trend}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
