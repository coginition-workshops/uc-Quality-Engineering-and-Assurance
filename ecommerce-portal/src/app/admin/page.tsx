"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface DashboardStats {
  totalTests: number;
  passed: number;
  failed: number;
  running: number;
  agents: { name: string; status: string; lastRun: string }[];
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalTests: 24,
    passed: 18,
    failed: 4,
    running: 2,
    agents: [
      { name: "Agent 1: Semantic Code Analysis", status: "active", lastRun: "2 min ago" },
      { name: "Agent 2: Failure Diagnosis", status: "active", lastRun: "5 min ago" },
      { name: "Agent 3: E2E Test Runner", status: "idle", lastRun: "10 min ago" },
      { name: "Agent 4: Test Case Generator", status: "active", lastRun: "1 min ago" },
    ],
  });

  const [isRunning, setIsRunning] = useState(false);

  const runAllTests = () => {
    setIsRunning(true);
    setStats((prev) => ({ ...prev, running: prev.running + 5 }));
    setTimeout(() => {
      setStats((prev) => ({
        ...prev,
        totalTests: prev.totalTests + 5,
        passed: prev.passed + 4,
        failed: prev.failed + 1,
        running: prev.running - 5,
      }));
      setIsRunning(false);
    }, 3000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        agents: prev.agents.map((a) => ({
          ...a,
          lastRun: a.status === "active" ? `${Math.floor(Math.random() * 10) + 1} min ago` : a.lastRun,
        })),
      }));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const passRate = stats.totalTests > 0 ? Math.round((stats.passed / stats.totalTests) * 100) : 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold" data-testid="admin-title">
            Testing Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Multi-Agent E2E Testing Control Center</p>
        </div>
        <button
          onClick={runAllTests}
          disabled={isRunning}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-400"
          data-testid="run-all-tests-btn"
        >
          {isRunning ? "Running Tests..." : "Run All Tests"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500 mb-1">Total Tests</p>
          <p className="text-3xl font-bold text-gray-900" data-testid="stat-total">{stats.totalTests}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500 mb-1">Passed</p>
          <p className="text-3xl font-bold text-green-600" data-testid="stat-passed">{stats.passed}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500 mb-1">Failed</p>
          <p className="text-3xl font-bold text-red-600" data-testid="stat-failed">{stats.failed}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500 mb-1">Pass Rate</p>
          <p className="text-3xl font-bold text-primary-600" data-testid="stat-rate">{passRate}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">Agent Status</h2>
          <div className="space-y-4">
            {stats.agents.map((agent, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${agent.status === "active" ? "bg-green-500" : "bg-gray-400"}`} />
                  <span className="font-medium text-sm">{agent.name}</span>
                </div>
                <span className="text-xs text-gray-500">{agent.lastRun}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/agents/agent-1"
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center"
            >
              <p className="font-medium text-blue-700 text-sm">Code Analysis</p>
              <p className="text-xs text-blue-500 mt-1">TF-IDF RAG Search</p>
            </Link>
            <Link
              href="/admin/agents/agent-2"
              className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-center"
            >
              <p className="font-medium text-orange-700 text-sm">Failure Diagnosis</p>
              <p className="text-xs text-orange-500 mt-1">Error Analysis</p>
            </Link>
            <Link
              href="/admin/agents/agent-4"
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center"
            >
              <p className="font-medium text-purple-700 text-sm">Test Generator</p>
              <p className="text-xs text-purple-500 mt-1">User Story to Tests</p>
            </Link>
            <Link
              href="/admin/test-runs"
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center"
            >
              <p className="font-medium text-green-700 text-sm">Test Runs</p>
              <p className="text-xs text-green-500 mt-1">View History</p>
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold mb-4">Recent Test Results</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Test Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Agent</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Duration</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Time</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Home page loads", agent: "Agent 3", status: "passed", duration: "1.2s", time: "2 min ago" },
                { name: "Product search filters", agent: "Agent 3", status: "passed", duration: "2.1s", time: "3 min ago" },
                { name: "Add to cart flow", agent: "Agent 3", status: "failed", duration: "3.5s", time: "4 min ago" },
                { name: "Checkout validation", agent: "Agent 3", status: "passed", duration: "4.0s", time: "5 min ago" },
                { name: "Login authentication", agent: "Agent 3", status: "passed", duration: "1.8s", time: "6 min ago" },
              ].map((test, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{test.name}</td>
                  <td className="py-3 px-4 text-gray-500">{test.agent}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${test.status === "passed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {test.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500">{test.duration}</td>
                  <td className="py-3 px-4 text-gray-500">{test.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
