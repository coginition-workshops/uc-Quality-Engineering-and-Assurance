"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import type { TestRun } from "@/lib/types";

export default function TestRunsPage() {
  const [runs, setRuns] = useState<TestRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRuns = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/azure-devops/test-runs");
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to fetch test runs");
      }
      const data = await res.json();
      setRuns(data.value ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRuns();
  }, [fetchRuns]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Test Runs</h1>
          <p className="text-slate-500 mt-1">View and manage test execution runs</p>
        </div>
        <button
          onClick={fetchRuns}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
        >
          Refresh
        </button>
      </div>

      {loading && <LoadingSpinner message="Loading test runs..." />}
      {error && <ErrorMessage message={error} onRetry={fetchRuns} />}

      {!loading && !error && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {runs.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              No test runs found.
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    ID
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Name
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    State
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Results
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Started
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {runs.map((run) => {
                  const passPercent =
                    run.totalTests > 0
                      ? Math.round(((run.passedTests ?? 0) / run.totalTests) * 100)
                      : 0;
                  return (
                    <tr key={run.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-500">
                        #{run.id}
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/test-runs/${run.id}`}
                          className="text-sm font-medium text-blue-600 hover:underline"
                        >
                          {run.name}
                        </Link>
                        {run.plan && (
                          <p className="text-xs text-slate-400 mt-1">
                            Plan: {run.plan.name}
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={run.state} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: `${passPercent}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">
                            {run.passedTests ?? 0}/{run.totalTests}
                          </span>
                        </div>
                        {(run.failedTests ?? 0) > 0 && (
                          <p className="text-xs text-red-500 mt-1">
                            {run.failedTests} failed
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {formatDate(run.startedDate)}
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/test-runs/${run.id}`}
                          className="text-sm text-blue-600 hover:underline"
                        >
                          View Results
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
