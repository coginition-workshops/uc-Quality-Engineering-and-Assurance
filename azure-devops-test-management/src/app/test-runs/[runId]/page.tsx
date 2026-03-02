"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import type { TestRun, TestResult } from "@/lib/types";

export default function TestRunDetailPage() {
  const params = useParams();
  const runId = params.runId as string;

  const [run, setRun] = useState<TestRun | null>(null);
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [runRes, resultsRes] = await Promise.all([
        fetch(`/api/azure-devops/test-runs/${runId}`),
        fetch(`/api/azure-devops/test-runs/${runId}/results`),
      ]);

      if (!runRes.ok) {
        const data = await runRes.json();
        throw new Error(data.error ?? "Failed to fetch test run");
      }
      const runData: TestRun = await runRes.json();
      setRun(runData);

      if (resultsRes.ok) {
        const resultsData = await resultsRes.json();
        setResults(resultsData.value ?? []);
      } else {
        setResults([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [runId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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

  if (loading) return <LoadingSpinner message="Loading test run details..." />;

  return (
    <div>
      <div className="mb-6">
        <Link href="/test-runs" className="text-sm text-blue-600 hover:underline">
          ← Back to Test Runs
        </Link>
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchData} />}

      {run && (
        <>
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold">{run.name}</h1>
              <p className="text-slate-500 mt-1">Test Run #{run.id}</p>
            </div>
            <StatusBadge status={run.state} size="md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500 uppercase font-semibold">
                Total Tests
              </p>
              <p className="text-2xl font-bold mt-1">{run.totalTests}</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="text-xs text-green-600 uppercase font-semibold">
                Passed
              </p>
              <p className="text-2xl font-bold text-green-700 mt-1">
                {run.passedTests ?? 0}
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-xs text-red-600 uppercase font-semibold">
                Failed
              </p>
              <p className="text-2xl font-bold text-red-700 mt-1">
                {run.failedTests ?? 0}
              </p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-xs text-yellow-600 uppercase font-semibold">
                Not Completed
              </p>
              <p className="text-2xl font-bold text-yellow-700 mt-1">
                {run.incompleteTests ?? 0}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold mb-4">Run Details</h2>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-slate-500 uppercase font-semibold">
                  Started
                </dt>
                <dd className="text-sm mt-1">
                  {formatDate(run.startedDate)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 uppercase font-semibold">
                  Completed
                </dt>
                <dd className="text-sm mt-1">
                  {formatDate(run.completedDate)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 uppercase font-semibold">
                  Owner
                </dt>
                <dd className="text-sm mt-1">
                  {run.owner?.displayName ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 uppercase font-semibold">
                  Test Plan
                </dt>
                <dd className="text-sm mt-1">
                  {run.plan ? (
                    <Link
                      href={`/test-plans/${run.plan.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {run.plan.name}
                    </Link>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {/* Test Results Section */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Test Results</h2>
            {results.length === 0 ? (
              <p className="text-sm text-slate-400">
                Test results are available via the Azure DevOps API. Connect
                with valid credentials to view detailed results.
              </p>
            ) : (
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                      Test Case
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                      Outcome
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                      Duration
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                      Error
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.map((result) => (
                    <tr
                      key={result.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium">
                        {result.testCaseTitle}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={result.outcome} />
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">
                        {result.duration
                          ? `${(result.duration / 1000).toFixed(1)}s`
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-sm text-red-500 max-w-xs truncate">
                        {result.errorMessage ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {!run && !loading && !error && (
        <p className="text-slate-400">Test run not found.</p>
      )}
    </div>
  );
}
