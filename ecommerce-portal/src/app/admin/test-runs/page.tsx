"use client";

import { useState } from "react";
import { TestRun } from "@/lib/types";

const initialTestRuns: TestRun[] = [
  { id: "TR-001", name: "Home Page Load Test", status: "passed", duration: 1.2, timestamp: "2026-02-19T13:00:00Z", agent: "Agent 3", details: "All assertions passed. Page loaded within 2s threshold." },
  { id: "TR-002", name: "Product Search & Filter", status: "passed", duration: 2.1, timestamp: "2026-02-19T13:01:00Z", agent: "Agent 3", details: "Search returns correct results. Category filter works." },
  { id: "TR-003", name: "Add to Cart Flow", status: "failed", duration: 3.5, timestamp: "2026-02-19T13:02:00Z", agent: "Agent 3", details: "Timeout waiting for cart update animation. Element not visible within 5s." },
  { id: "TR-004", name: "Checkout Form Validation", status: "passed", duration: 4.0, timestamp: "2026-02-19T13:03:00Z", agent: "Agent 3", details: "All form validations trigger correctly." },
  { id: "TR-005", name: "User Login", status: "passed", duration: 1.8, timestamp: "2026-02-19T13:04:00Z", agent: "Agent 3", details: "Login with valid credentials succeeds." },
  { id: "TR-006", name: "User Registration", status: "passed", duration: 2.3, timestamp: "2026-02-19T13:05:00Z", agent: "Agent 3", details: "New user registration completes successfully." },
  { id: "TR-007", name: "Cart Quantity Update", status: "failed", duration: 2.8, timestamp: "2026-02-19T13:06:00Z", agent: "Agent 3", details: "Cart total not recalculated after quantity change." },
  { id: "TR-008", name: "Product Detail View", status: "passed", duration: 1.5, timestamp: "2026-02-19T13:07:00Z", agent: "Agent 3", details: "Product details render correctly with all fields." },
  { id: "TR-009", name: "Empty Cart State", status: "passed", duration: 0.8, timestamp: "2026-02-19T13:08:00Z", agent: "Agent 3", details: "Empty cart message displays correctly." },
  { id: "TR-010", name: "Responsive Layout", status: "passed", duration: 3.2, timestamp: "2026-02-19T13:09:00Z", agent: "Agent 3", details: "Layout adapts correctly to mobile, tablet, and desktop." },
];

export default function TestRunsPage() {
  const [testRuns] = useState<TestRun[]>(initialTestRuns);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedRun, setSelectedRun] = useState<TestRun | null>(null);

  const filtered = testRuns.filter(
    (run) => filterStatus === "all" || run.status === filterStatus
  );

  const passed = testRuns.filter((r) => r.status === "passed").length;
  const failed = testRuns.filter((r) => r.status === "failed").length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="test-runs-title">
        Test Run History
      </h1>
      <p className="text-gray-500 mb-8">
        View and manage E2E test execution results
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Runs</p>
          <p className="text-2xl font-bold">{testRuns.length}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Passed</p>
          <p className="text-2xl font-bold text-green-600">{passed}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Failed</p>
          <p className="text-2xl font-bold text-red-600">{failed}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Pass Rate</p>
          <p className="text-2xl font-bold text-primary-600">
            {Math.round((passed / testRuns.length) * 100)}%
          </p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {["all", "passed", "failed", "running"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === status
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-600 border hover:bg-gray-50"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 font-medium text-gray-500">ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Test Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500">Duration</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((run) => (
                <tr
                  key={run.id}
                  onClick={() => setSelectedRun(run)}
                  className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${selectedRun?.id === run.id ? "bg-primary-50" : ""}`}
                >
                  <td className="py-3 px-4 font-mono text-xs">{run.id}</td>
                  <td className="py-3 px-4 font-medium">{run.name}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      run.status === "passed" ? "bg-green-100 text-green-700" :
                      run.status === "failed" ? "bg-red-100 text-red-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>
                      {run.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500">{run.duration}s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-bold mb-4">Test Details</h2>
          {selectedRun ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500">Test ID</p>
                <p className="font-mono text-sm">{selectedRun.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-medium">{selectedRun.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  selectedRun.status === "passed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}>
                  {selectedRun.status}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500">Agent</p>
                <p className="text-sm">{selectedRun.agent}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Duration</p>
                <p className="text-sm">{selectedRun.duration}s</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Details</p>
                <p className="text-sm text-gray-600">{selectedRun.details}</p>
              </div>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">Click a test run to view details</p>
          )}
        </div>
      </div>
    </div>
  );
}
