"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import type { TestPlan, TestRun } from "@/lib/types";

export default function DashboardPage() {
  const [plans, setPlans] = useState<TestPlan[]>([]);
  const [runs, setRuns] = useState<TestRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [plansRes, runsRes] = await Promise.all([
        fetch("/api/azure-devops/test-plans"),
        fetch("/api/azure-devops/test-runs"),
      ]);

      if (!plansRes.ok || !runsRes.ok) {
        const errData = !plansRes.ok
          ? await plansRes.json()
          : await runsRes.json();
        throw new Error(errData.error ?? "Failed to fetch data");
      }

      const plansData = await plansRes.json();
      const runsData = await runsRes.json();
      setPlans(plansData.value ?? []);
      setRuns(runsData.value ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalTests = runs.reduce((sum, r) => sum + (r.totalTests ?? 0), 0);
  const totalPassed = runs.reduce((sum, r) => sum + (r.passedTests ?? 0), 0);
  const totalFailed = runs.reduce((sum, r) => sum + (r.failedTests ?? 0), 0);
  const passRate = totalTests > 0 ? Math.round((totalPassed / totalTests) * 100) : 0;
  const recentRuns = [...runs]
    .sort(
      (a, b) =>
        new Date(b.startedDate ?? "").getTime() -
        new Date(a.startedDate ?? "").getTime()
    )
    .slice(0, 5);

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  if (error) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        <ErrorMessage message={error} onRetry={fetchData} />
        <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-800">Getting Started</h3>
          <p className="text-blue-600 mt-2 text-sm">
            Configure your Azure DevOps connection in{" "}
            <Link href="/settings" className="underline font-medium">
              Settings
            </Link>{" "}
            to start managing test plans, suites, cases, and runs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Azure DevOps Test Management Overview
          </p>
        </div>
        <button
          onClick={fetchData}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Test Plans" value={plans.length} icon="📋" color="blue" />
        <StatCard title="Test Runs" value={runs.length} icon="▶️" color="purple" />
        <StatCard
          title="Pass Rate"
          value={`${passRate}%`}
          subtitle={`${totalPassed} passed / ${totalTests} total`}
          icon="✅"
          color="green"
        />
        <StatCard title="Failed Tests" value={totalFailed} icon="❌" color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Test Plans</h2>
            <Link href="/test-plans" className="text-sm text-blue-600 hover:underline">
              View All
            </Link>
          </div>
          {plans.length === 0 ? (
            <p className="text-sm text-slate-400">No test plans found.</p>
          ) : (
            <ul className="space-y-3">
              {plans.slice(0, 5).map((plan) => (
                <li
                  key={plan.id}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                >
                  <Link
                    href={`/test-plans/${plan.id}`}
                    className="text-sm font-medium text-slate-800 hover:text-blue-600"
                  >
                    {plan.name}
                  </Link>
                  <StatusBadge status={plan.state} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Test Runs</h2>
            <Link href="/test-runs" className="text-sm text-blue-600 hover:underline">
              View All
            </Link>
          </div>
          {recentRuns.length === 0 ? (
            <p className="text-sm text-slate-400">No test runs found.</p>
          ) : (
            <ul className="space-y-3">
              {recentRuns.map((run) => (
                <li
                  key={run.id}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                >
                  <div>
                    <Link
                      href={`/test-runs/${run.id}`}
                      className="text-sm font-medium text-slate-800 hover:text-blue-600"
                    >
                      {run.name}
                    </Link>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {run.passedTests ?? 0}/{run.totalTests} passed
                    </p>
                  </div>
                  <StatusBadge status={run.state} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
