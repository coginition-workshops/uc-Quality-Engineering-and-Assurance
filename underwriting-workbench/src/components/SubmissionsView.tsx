"use client";

import { useState } from "react";
import { Submission } from "@/types";
import {
  FileText,
  Filter,
  ArrowUpDown,
  Eye,
} from "lucide-react";

interface SubmissionsViewProps {
  submissions: Submission[];
  onSelectSubmission: (submission: Submission) => void;
  searchQuery: string;
}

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

const priorityColors: Record<string, string> = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-100 text-blue-600",
  high: "bg-amber-100 text-amber-700",
  urgent: "bg-red-100 text-red-700",
};

const policyTypeLabels: Record<string, string> = {
  commercial_property: "Commercial Property",
  general_liability: "General Liability",
  professional_liability: "Professional Liability",
  workers_comp: "Workers Comp",
  cyber: "Cyber",
};

export default function SubmissionsView({ submissions, onSelectSubmission, searchQuery }: SubmissionsViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "priority" | "premium">("date");

  const filtered = submissions
    .filter((s) => {
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          s.applicantName.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.businessType.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "date") return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
      if (sortBy === "priority") {
        const order = { urgent: 0, high: 1, medium: 2, low: 3 };
        return order[a.priority] - order[b.priority];
      }
      return b.premium - a.premium;
    });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Submissions</h2>
          <p className="text-sm text-slate-500 mt-1">{filtered.length} submissions found</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="in_review">In Review</option>
              <option value="risk_assessed">Risk Assessed</option>
              <option value="documents_pending">Documents Pending</option>
              <option value="compliance_check">Compliance Check</option>
              <option value="approved">Approved</option>
              <option value="declined">Declined</option>
              <option value="referred">Referred</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={16} className="text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Date</option>
              <option value="priority">Priority</option>
              <option value="premium">Premium</option>
            </select>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Submission</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Policy Type</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Coverage</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Premium</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Priority</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Risk Score</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((submission) => (
              <tr
                key={submission.id}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                onClick={() => onSelectSubmission(submission)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <FileText size={18} className="text-slate-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{submission.applicantName}</p>
                      <p className="text-xs text-slate-400">{submission.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{policyTypeLabels[submission.policyType]}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-700">
                    ${submission.coverageAmount.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-700">
                    ${submission.premium.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[submission.status]}`}>
                    {submission.status.replace(/_/g, " ")}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${priorityColors[submission.priority]}`}>
                    {submission.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {submission.riskScore !== undefined ? (
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            submission.riskScore >= 70 ? "bg-emerald-500" : submission.riskScore >= 50 ? "bg-amber-500" : "bg-red-500"
                          }`}
                          style={{ width: `${submission.riskScore}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{submission.riskScore}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">Pending</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
