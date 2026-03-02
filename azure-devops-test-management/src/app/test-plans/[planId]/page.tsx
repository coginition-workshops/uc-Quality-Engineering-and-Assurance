"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import type { TestSuite, TestCase } from "@/lib/types";

export default function TestPlanDetailPage() {
  const params = useParams();
  const planId = params.planId as string;

  const [suites, setSuites] = useState<TestSuite[]>([]);
  const [selectedSuiteId, setSelectedSuiteId] = useState<number | null>(null);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [casesLoading, setCasesLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuites = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/azure-devops/test-suites?planId=${planId}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to fetch suites");
      }
      const data = await res.json();
      setSuites(data.value ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [planId]);

  const fetchTestCases = useCallback(
    async (suiteId: number) => {
      setCasesLoading(true);
      try {
        const res = await fetch(
          `/api/azure-devops/test-cases?planId=${planId}&suiteId=${suiteId}`
        );
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? "Failed to fetch test cases");
        }
        const data = await res.json();
        setTestCases(data.value ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setCasesLoading(false);
      }
    },
    [planId]
  );

  useEffect(() => {
    fetchSuites();
  }, [fetchSuites]);

  const handleSuiteClick = (suiteId: number) => {
    setSelectedSuiteId(suiteId);
    fetchTestCases(suiteId);
  };

  if (loading) return <LoadingSpinner message="Loading test plan details..." />;

  return (
    <div>
      <div className="mb-6">
        <Link href="/test-plans" className="text-sm text-blue-600 hover:underline">
          ← Back to Test Plans
        </Link>
      </div>

      <h1 className="text-2xl font-bold mb-2">Test Plan #{planId}</h1>
      <p className="text-slate-500 mb-8">
        View test suites and test cases in this plan
      </p>

      {error && <ErrorMessage message={error} onRetry={fetchSuites} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Suites List */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Test Suites ({suites.length})
          </h2>
          {suites.length === 0 ? (
            <p className="text-sm text-slate-400">No suites found.</p>
          ) : (
            <ul className="space-y-2">
              {suites.map((suite) => (
                <li key={suite.id}>
                  <button
                    onClick={() => handleSuiteClick(suite.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                      selectedSuiteId === suite.id
                        ? "bg-blue-50 border border-blue-200 text-blue-700"
                        : "hover:bg-slate-50 border border-transparent"
                    }`}
                  >
                    <div className="font-medium">{suite.name}</div>
                    <div className="text-xs text-slate-400 mt-1">
                      Type: {suite.suiteType}
                      {suite.testCaseCount !== undefined &&
                        ` • ${suite.testCaseCount} cases`}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Test Cases */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Test Cases
            {selectedSuiteId && ` (Suite #${selectedSuiteId})`}
          </h2>

          {!selectedSuiteId && (
            <p className="text-sm text-slate-400">
              Select a test suite to view its test cases.
            </p>
          )}

          {casesLoading && <LoadingSpinner message="Loading test cases..." />}

          {selectedSuiteId && !casesLoading && (
            <>
              {testCases.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No test cases in this suite.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                          ID
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                          Name
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">
                          Assignments
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {testCases.map((tc) => (
                        <tr
                          key={tc.testCase.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-4 py-3 text-sm text-slate-500">
                            #{tc.testCase.id}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">
                            {tc.testCase.name ?? tc.workItem?.name ?? `Test Case ${tc.testCase.id}`}
                          </td>
                          <td className="px-4 py-3 text-sm text-slate-500">
                            {tc.pointAssignments?.map((pa) => (
                              <span
                                key={pa.id}
                                className="inline-block mr-2 mb-1"
                              >
                                <StatusBadge
                                  status={pa.configurationName}
                                  size="sm"
                                />
                              </span>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
