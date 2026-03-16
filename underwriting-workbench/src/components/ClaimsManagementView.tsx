"use client";

import { useState } from "react";
import { ClaimRecord, ClaimsSummary } from "@/types";
import {
  FileWarning,
  Clock,
  CheckCircle,
  DollarSign,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Search,
  Filter,
} from "lucide-react";

interface ClaimsManagementViewProps {
  claims: ClaimRecord[];
  summary: ClaimsSummary;
}

const statusColors: Record<ClaimRecord["status"], string> = {
  reported: "bg-blue-100 text-blue-700",
  under_investigation: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  denied: "bg-red-100 text-red-700",
  settled: "bg-purple-100 text-purple-700",
  closed: "bg-slate-100 text-slate-600",
  reopened: "bg-orange-100 text-orange-700",
};

const priorityColors: Record<ClaimRecord["priority"], string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-amber-100 text-amber-700",
  critical: "bg-red-100 text-red-700",
};

const typeLabels: Record<ClaimRecord["type"], string> = {
  property_damage: "Property Damage",
  bodily_injury: "Bodily Injury",
  professional_error: "Professional Error",
  cyber_breach: "Cyber Breach",
  workers_comp: "Workers Comp",
  product_liability: "Product Liability",
  environmental: "Environmental",
};

export default function ClaimsManagementView({ claims, summary }: ClaimsManagementViewProps) {
  const [expandedClaim, setExpandedClaim] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClaims = claims.filter((c) => {
    const matchesStatus = filterStatus === "all" || c.status === filterStatus;
    const matchesSearch =
      searchTerm === "" ||
      c.claimNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.policyHolder.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.claimantName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Claims Management</h2>
        <p className="text-sm text-slate-500 mt-1">Track, investigate, and resolve insurance claims</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileWarning size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.totalClaims}</p>
              <p className="text-xs text-slate-500">Total Claims</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.openClaims}</p>
              <p className="text-xs text-slate-500">Open Claims</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.settledThisMonth}</p>
              <p className="text-xs text-slate-500">Settled This Month</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">${(summary.totalReserves / 1000000).toFixed(1)}M</p>
              <p className="text-xs text-slate-500">Total Reserves</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search claims..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="reported">Reported</option>
            <option value="under_investigation">Under Investigation</option>
            <option value="approved">Approved</option>
            <option value="settled">Settled</option>
            <option value="closed">Closed</option>
            <option value="denied">Denied</option>
          </select>
        </div>
      </div>

      {/* Claims List */}
      <div className="space-y-3">
        {filteredClaims.map((claim) => {
          const isExpanded = expandedClaim === claim.id;
          return (
            <div key={claim.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              {/* Claim Header Row */}
              <button
                onClick={() => setExpandedClaim(isExpanded ? null : claim.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-bold text-slate-800">{claim.claimNumber}</span>
                    <span className="text-xs text-slate-500">{claim.policyHolder}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[claim.status]}`}>
                    {claim.status.replace(/_/g, " ")}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[claim.priority]}`}>
                    {claim.priority}
                  </span>
                  <span className="text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded">
                    {typeLabels[claim.type]}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">${claim.reserveAmount.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Reserve</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-emerald-600">${claim.paidAmount.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Paid</p>
                  </div>
                  {isExpanded ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                </div>
              </button>

              {/* Expanded Detail */}
              {isExpanded && (
                <div className="border-t border-slate-100 p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Claimant</p>
                      <p className="text-sm text-slate-800">{claim.claimantName}</p>
                      <p className="text-xs text-slate-500">{claim.claimantContact}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Adjuster</p>
                      <p className="text-sm text-slate-800">{claim.adjuster}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Location</p>
                      <p className="text-sm text-slate-800">{claim.location}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Description</p>
                    <p className="text-sm text-slate-700">{claim.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Date of Loss</p>
                      <p className="text-sm text-slate-800">{new Date(claim.dateOfLoss).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Date Reported</p>
                      <p className="text-sm text-slate-800">{new Date(claim.dateReported).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Documents */}
                  {claim.documents.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Documents ({claim.documents.length})</p>
                      <div className="flex flex-wrap gap-2">
                        {claim.documents.map((doc) => (
                          <span key={doc.id} className="px-3 py-1 bg-slate-50 rounded-lg text-xs text-slate-700 border border-slate-200">
                            {doc.name}
                            <span className={`ml-2 ${doc.status === "verified" ? "text-emerald-500" : "text-amber-500"}`}>
                              {doc.status}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Timeline */}
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Timeline</p>
                    <div className="space-y-3">
                      {claim.timeline.map((event, idx) => (
                        <div key={event.id} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? "bg-blue-500" : "bg-slate-300"}`} />
                            {idx < claim.timeline.length - 1 && <div className="w-px h-8 bg-slate-200" />}
                          </div>
                          <div className="flex-1 -mt-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-slate-800">{event.action}</p>
                              <span className="text-xs text-slate-400">{new Date(event.date).toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-slate-500">{event.details}</p>
                            <p className="text-xs text-slate-400">By: {event.actor}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    {claim.status === "reported" && (
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                        Assign Adjuster
                      </button>
                    )}
                    {claim.status === "under_investigation" && (
                      <>
                        <button className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors">
                          Approve Claim
                        </button>
                        <button className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors">
                          Deny Claim
                        </button>
                      </>
                    )}
                    {claim.status === "approved" && (
                      <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors">
                        Process Payment
                      </button>
                    )}
                    <button className="px-4 py-2 border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1">
                      <AlertCircle size={14} />
                      Add Note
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
