"use client";

import Link from "next/link";

const agents = [
  {
    id: 1,
    name: "Agent 1: Semantic Code Analysis",
    description: "TF-IDF based RAG engine for semantic code search and analysis. Indexes source code, tests, and config files to find relevant code sections based on natural language queries.",
    status: "active",
    capabilities: ["TF-IDF Indexing", "Semantic Search", "Code Section Analysis", "Multi-file Search"],
    href: "/admin/agents/agent-1",
    color: "blue",
  },
  {
    id: 2,
    name: "Agent 2: Intelligent Failure Diagnosis",
    description: "Uses TF-IDF RAG to analyze test failures and error logs. Matches error patterns to source code, provides root cause analysis and actionable fix suggestions.",
    status: "active",
    capabilities: ["Error Pattern Matching", "Root Cause Analysis", "Fix Suggestions", "Code Correlation"],
    href: "/admin/agents/agent-2",
    color: "orange",
  },
  {
    id: 3,
    name: "Agent 3: E2E Test Runner",
    description: "Orchestrates Playwright E2E test execution across the ecommerce portal. Manages test suites, parallel execution, and result collection.",
    status: "idle",
    capabilities: ["Playwright Integration", "Parallel Execution", "Screenshot Capture", "Report Generation"],
    href: "/admin/test-runs",
    color: "green",
  },
  {
    id: 4,
    name: "Agent 4: Test Case Generator",
    description: "Generates comprehensive test cases from user stories. Supports Jira integration for pushing test cases directly to your project board.",
    status: "active",
    capabilities: ["User Story Parsing", "Test Case Generation", "Jira Push", "Priority Assignment"],
    href: "/admin/agents/agent-4",
    color: "purple",
  },
];

const colorMap: Record<string, { bg: string; text: string; light: string }> = {
  blue: { bg: "bg-blue-600", text: "text-blue-700", light: "bg-blue-50" },
  orange: { bg: "bg-orange-600", text: "text-orange-700", light: "bg-orange-50" },
  green: { bg: "bg-green-600", text: "text-green-700", light: "bg-green-50" },
  purple: { bg: "bg-purple-600", text: "text-purple-700", light: "bg-purple-50" },
};

export default function AgentsOverviewPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="agents-title">
        Multi-Agent Testing System
      </h1>
      <p className="text-gray-500 mb-8">
        Four specialized agents working together for comprehensive E2E testing
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {agents.map((agent) => {
          const colors = colorMap[agent.color];
          return (
            <Link
              key={agent.id}
              href={agent.href}
              className={`block ${colors.light} rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow`}
              data-testid={`agent-card-${agent.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className={`text-lg font-bold ${colors.text}`}>{agent.name}</h2>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${agent.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                  {agent.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{agent.description}</p>
              <div className="flex flex-wrap gap-2">
                {agent.capabilities.map((cap) => (
                  <span key={cap} className="px-2 py-1 bg-white rounded text-xs font-medium text-gray-600 border border-gray-200">
                    {cap}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
