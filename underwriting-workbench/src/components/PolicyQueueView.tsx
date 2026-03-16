"use client";

import { useState } from "react";
import { PolicyQueueItem, PolicyQueueSummary } from "@/types";
import {
  ListChecks,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Timer,
  CircleAlert,
} from "lucide-react";

interface PolicyQueueViewProps {
  queue: PolicyQueueItem[];
  summary: PolicyQueueSummary;
}

const queueStatusColors: Record<PolicyQueueItem["queueStatus"], string> = {
  pending_review: "bg-blue-100 text-blue-700",
  in_progress: "bg-cyan-100 text-cyan-700",
  pending_approval: "bg-amber-100 text-amber-700",
  pending_documents: "bg-orange-100 text-orange-700",
  escalated: "bg-red-100 text-red-700",
  ready_to_bind: "bg-emerald-100 text-emerald-700",
};

const queueStatusLabels: Record<PolicyQueueItem["queueStatus"], string> = {
  pending_review: "Pending Review",
  in_progress: "In Progress",
  pending_approval: "Pending Approval",
  pending_documents: "Pending Documents",
  escalated: "Escalated",
  ready_to_bind: "Ready to Bind",
};

const priorityOrder: Record<string, number> = { urgent: 0, high: 1, medium: 2, low: 3 };

export default function PolicyQueueView({ queue, summary }: PolicyQueueViewProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"priority" | "sla" | "completion">("priority");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredQueue = queue
    .filter((item) => filterStatus === "all" || item.queueStatus === filterStatus)
    .sort((a, b) => {
      if (sortBy === "priority") return priorityOrder[a.priority] - priorityOrder[b.priority];
      if (sortBy === "sla") return new Date(a.slaDeadline).getTime() - new Date(b.slaDeadline).getTime();
      return b.completionPercentage - a.completionPercentage;
    });

  const [currentTime] = useState(() => Date.now());
  const getDaysUntilSla = (deadline: string) => {
    const diff = new Date(deadline).getTime() - currentTime;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Policy Queue</h2>
        <p className="text-sm text-slate-500 mt-1">Manage underwriting workflow and policy processing pipeline</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <ListChecks size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.totalInQueue}</p>
              <p className="text-xs text-slate-500">In Queue</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.inProgress}</p>
              <p className="text-xs text-slate-500">In Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{summary.slaBreached}</p>
              <p className="text-xs text-slate-500">SLA Breached</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 size={20} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-600">{summary.readyToBind}</p>
              <p className="text-xs text-slate-500">Ready to Bind</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
              <Timer size={20} className="text-slate-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{summary.avgTimeInQueue}d</p>
              <p className="text-xs text-slate-500">Avg Time in Queue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending_review">Pending Review</option>
            <option value="in_progress">In Progress</option>
            <option value="pending_approval">Pending Approval</option>
            <option value="pending_documents">Pending Documents</option>
            <option value="escalated">Escalated</option>
            <option value="ready_to_bind">Ready to Bind</option>
          </select>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <ArrowUpDown size={14} />
          <span>Sort:</span>
          {(["priority", "sla", "completion"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                sortBy === s ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s === "sla" ? "SLA Deadline" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Queue Items */}
      <div className="space-y-3">
        {filteredQueue.map((item) => {
          const isExpanded = expandedItem === item.id;
          const daysUntilSla = getDaysUntilSla(item.slaDeadline);
          const completedActions = item.requiredActions.filter((a) => a.status === "completed").length;

          return (
            <div key={item.id} className={`bg-white rounded-xl border overflow-hidden ${item.slaBreached ? "border-red-300" : "border-slate-200"}`}>
              <button
                onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-start">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">{item.policyNumber}</span>
                      {item.slaBreached && <CircleAlert size={14} className="text-red-500" />}
                    </div>
                    <span className="text-xs text-slate-500">{item.applicantName}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${queueStatusColors[item.queueStatus]}`}>
                    {queueStatusLabels[item.queueStatus]}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.priority === "urgent" ? "bg-red-100 text-red-700" :
                    item.priority === "high" ? "bg-amber-100 text-amber-700" :
                    item.priority === "medium" ? "bg-blue-100 text-blue-700" :
                    "bg-slate-100 text-slate-600"
                  }`}>
                    {item.priority}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  {/* Progress Bar */}
                  <div className="w-32">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-500">{completedActions}/{item.requiredActions.length} steps</span>
                      <span className="font-medium text-slate-700">{item.completionPercentage}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          item.completionPercentage >= 90 ? "bg-emerald-500" :
                          item.completionPercentage >= 50 ? "bg-blue-500" :
                          "bg-amber-500"
                        }`}
                        style={{ width: `${item.completionPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right w-20">
                    <p className={`text-sm font-semibold ${daysUntilSla <= 0 ? "text-red-600" : daysUntilSla <= 2 ? "text-amber-600" : "text-slate-700"}`}>
                      {daysUntilSla <= 0 ? "Overdue" : `${daysUntilSla}d left`}
                    </p>
                    <p className="text-xs text-slate-500">SLA</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">${item.premium.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Premium</p>
                  </div>
                  {isExpanded ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 p-4 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Assigned To</p>
                      <p className="text-sm text-slate-800">{item.assignedTo}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Coverage Amount</p>
                      <p className="text-sm text-slate-800">${item.coverageAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Entered Queue</p>
                      <p className="text-sm text-slate-800">{new Date(item.enteredQueueAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {item.notes && (
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Notes</p>
                      <p className="text-sm text-slate-700">{item.notes}</p>
                    </div>
                  )}

                  {/* Required Actions Checklist */}
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Required Actions</p>
                    <div className="space-y-2">
                      {item.requiredActions.map((action) => (
                        <div key={action.id} className="flex items-center gap-3 p-2 rounded-lg bg-slate-50">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                            action.status === "completed" ? "bg-emerald-500 text-white" :
                            action.status === "skipped" ? "bg-slate-300 text-white" :
                            "border-2 border-slate-300"
                          }`}>
                            {action.status === "completed" && "✓"}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${action.status === "completed" ? "text-slate-500 line-through" : "text-slate-800"}`}>
                              {action.action}
                            </p>
                            <p className="text-xs text-slate-400">{action.assignedTo} | Due: {new Date(action.dueDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    {item.queueStatus === "pending_review" && (
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                        Start Review
                      </button>
                    )}
                    {item.queueStatus === "ready_to_bind" && (
                      <button className="px-4 py-2 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-colors">
                        Bind Policy
                      </button>
                    )}
                    {item.queueStatus === "escalated" && (
                      <button className="px-4 py-2 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-colors">
                        Reassign
                      </button>
                    )}
                    <button className="px-4 py-2 border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors">
                      View Submission
                    </button>
                    <button className="px-4 py-2 border border-red-200 text-red-600 text-sm rounded-lg hover:bg-red-50 transition-colors">
                      Escalate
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
