"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface AgentReport {
  status: "idle" | "running" | "success" | "error";
  output: string;
  timestamp: string;
  summary: {
    total: number;
    passed: number;
    failed: number;
    errors: string[];
  } | null;
}

interface TestStep {
  step: string;
  expected: string;
}

interface TestCase {
  id: string;
  title: string;
  objective: string;
  type: "positive" | "negative" | "edge";
  priority: "high" | "medium" | "low";
  preconditions: string;
  steps: TestStep[];
  tags: string[];
  selected: boolean;
}

interface PushResult {
  testCaseId: string;
  title: string;
  jiraKey: string;
  status: "success" | "error";
  error?: string;
}

const initialReport: AgentReport = {
  status: "idle",
  output: "",
  timestamp: "",
  summary: null,
};

export default function AdminDashboard() {
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [agent1Report, setAgent1Report] = useState<AgentReport>(initialReport);
  const [agent2Report, setAgent2Report] = useState<AgentReport>(initialReport);
  const [agent3Report, setAgent3Report] = useState<AgentReport>(initialReport);

  const [userStories, setUserStories] = useState("");
  const [generatedTests, setGeneratedTests] = useState<TestCase[]>([]);
  const [generateStatus, setGenerateStatus] = useState<"idle" | "generating" | "done" | "error">("idle");
  const [pushStatus, setPushStatus] = useState<"idle" | "pushing" | "done" | "error">("idle");
  const [pushResults, setPushResults] = useState<PushResult[]>([]);
  const [generateSummary, setGenerateSummary] = useState<{ totalStories: number; totalTestCases: number; positive: number; negative: number; edge: number } | null>(null);
  const [expandedTest, setExpandedTest] = useState<string | null>(null);
  const [editingTest, setEditingTest] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const triggerAgent = (agentNum: 1 | 2 | 3) => {
    const reportSetters = { 1: setAgent1Report, 2: setAgent2Report, 3: setAgent3Report };
    const setReport = reportSetters[agentNum];
    setReport({
      status: "running",
      output: "",
      timestamp: new Date().toISOString(),
      summary: null,
    });

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `/api/agent${agentNum}`);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        setReport({
          status: data.success ? "success" : "error",
          output: data.output,
          timestamp: new Date().toISOString(),
          summary: data.summary,
        });
      } catch {
        setReport({
          status: "error",
          output: "Failed to parse agent response.",
          timestamp: new Date().toISOString(),
          summary: null,
        });
      }
    };
    xhr.onerror = () => {
      setReport({
        status: "error",
        output: "Failed to connect to the agent service.",
        timestamp: new Date().toISOString(),
        summary: null,
      });
    };
    xhr.send();
  };

  const handleGenerateTests = async () => {
    if (!userStories.trim()) return;
    setGenerateStatus("generating");
    setGeneratedTests([]);
    setGenerateSummary(null);
    setPushResults([]);
    setPushStatus("idle");

    try {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/agent4/generate");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText);
          if (data.success) {
            const tests = data.testCases.map((tc: Omit<TestCase, "selected">) => ({ ...tc, selected: true }));
            setGeneratedTests(tests);
            setGenerateSummary(data.summary);
            setGenerateStatus("done");
          } else {
            setGenerateStatus("error");
          }
        } catch {
          setGenerateStatus("error");
        }
      };
      xhr.onerror = () => setGenerateStatus("error");
      xhr.send(JSON.stringify({ userStories }));
    } catch {
      setGenerateStatus("error");
    }
  };

  const handlePushToJira = async () => {
    const selectedTests = generatedTests.filter((tc) => tc.selected);
    if (selectedTests.length === 0) return;
    setPushStatus("pushing");
    setPushResults([]);

    try {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/agent4/push");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.onload = () => {
        try {
          const data = JSON.parse(xhr.responseText);
          setPushResults(data.results || []);
          setPushStatus(data.success ? "done" : "error");
        } catch {
          setPushStatus("error");
        }
      };
      xhr.onerror = () => setPushStatus("error");
      xhr.send(JSON.stringify({ testCases: selectedTests, projectKey: "KAN", issueType: "Task" }));
    } catch {
      setPushStatus("error");
    }
  };

  const toggleTestSelection = (id: string) => {
    setGeneratedTests((prev) => prev.map((tc) => tc.id === id ? { ...tc, selected: !tc.selected } : tc));
  };

  const toggleSelectAll = () => {
    const allSelected = generatedTests.every((tc) => tc.selected);
    setGeneratedTests((prev) => prev.map((tc) => ({ ...tc, selected: !allSelected })));
  };

  const updateTestField = (id: string, field: keyof TestCase, value: string) => {
    setGeneratedTests((prev) =>
      prev.map((tc) => tc.id === id ? { ...tc, [field]: value } : tc)
    );
  };

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const selectedCount = generatedTests.filter((tc) => tc.selected).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 data-testid="admin-dashboard-title" className="text-2xl font-bold text-gray-900">
              Testing Dashboard
            </h1>
            <p className="text-sm text-gray-500">Multi-Agent E2E Testing Portal</p>
          </div>
          <button
            data-testid="admin-logout"
            onClick={handleLogout}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AgentCard
            agentNum={1}
            title="Agent 1: Script Validation & Maintenance"
            description="Validates existing Playwright test scripts, checks for syntax errors, verifies test structure, and reports any issues found. Use this agent for maintenance activities."
            icon={
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            report={agent1Report}
            onTrigger={() => triggerAgent(1)}
            color="blue"
          />

          <AgentCard
            agentNum={2}
            title="Agent 2: E2E Test Execution"
            description="Executes all Playwright E2E test scripts against the ecommerce portal and generates a detailed test execution report with pass/fail results."
            icon={
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            report={agent2Report}
            onTrigger={() => triggerAgent(2)}
            color="emerald"
          />

          <AgentCard
            agentNum={3}
            title="Agent 3: Code Modification & Deploy"
            description="Removes the beforeEach block from checkout.spec.ts (test.describe wrapper, HomePage goto, addProductToCart) and pushes the change to the remote branch."
            icon={
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            }
            report={agent3Report}
            onTrigger={() => triggerAgent(3)}
            color="amber"
          />
        </div>

        <div className="mt-8">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-purple-50 border-b border-purple-200 p-6">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h2 data-testid="agent-4-title" className="text-lg font-bold text-gray-900">
                    Agent 4: Test Case Generator & Jira Push
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Generate detailed positive, negative, and edge test cases from user stories. Review, edit, and push selected test cases directly to Jira.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label htmlFor="user-stories" className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter User Stories
                </label>
                <p className="text-xs text-gray-500 mb-2">
                  Enter one user story per line. Format: &quot;As a [role], I want to [action] so that [benefit]&quot; or plain text descriptions.
                </p>
                <textarea
                  id="user-stories"
                  data-testid="agent4-user-stories"
                  value={userStories}
                  onChange={(e) => setUserStories(e.target.value)}
                  rows={6}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm font-mono focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-y"
                  placeholder={"As a customer, I want to search for products so that I can find what I need\nAs a customer, I want to add items to my cart so that I can purchase them later\nAs a customer, I want to checkout with my cart items so that I can complete my purchase"}
                />
              </div>

              <button
                data-testid="agent4-generate"
                onClick={handleGenerateTests}
                disabled={generateStatus === "generating" || !userStories.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {generateStatus === "generating" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Generating Test Cases...
                  </span>
                ) : (
                  "Generate Test Cases"
                )}
              </button>

              {generateStatus === "error" && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                  Failed to generate test cases. Please try again.
                </div>
              )}

              {generateSummary && generateStatus === "done" && (
                <div className="mt-6">
                  <div className="grid grid-cols-5 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">{generateSummary.totalStories}</p>
                      <p className="text-xs text-gray-500">Stories</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-purple-600">{generateSummary.totalTestCases}</p>
                      <p className="text-xs text-gray-500">Total Tests</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-green-600">{generateSummary.positive}</p>
                      <p className="text-xs text-gray-500">Positive</p>
                    </div>
                    <div className="bg-red-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-red-600">{generateSummary.negative}</p>
                      <p className="text-xs text-gray-500">Negative</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-amber-600">{generateSummary.edge}</p>
                      <p className="text-xs text-gray-500">Edge</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-gray-900">Generated Test Cases</h3>
                      <button
                        onClick={toggleSelectAll}
                        className="text-xs text-purple-600 hover:text-purple-800 font-medium"
                      >
                        {generatedTests.every((tc) => tc.selected) ? "Deselect All" : "Select All"}
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">{selectedCount} of {generatedTests.length} selected</span>
                  </div>

                  <div className="space-y-2 max-h-[600px] overflow-y-auto">
                    {generatedTests.map((tc) => (
                      <div
                        key={tc.id}
                        className={`border rounded-lg transition-colors ${tc.selected ? "border-purple-300 bg-purple-50/30" : "border-gray-200 bg-white"}`}
                      >
                        <div className="flex items-center gap-3 p-3 cursor-pointer" onClick={() => setExpandedTest(expandedTest === tc.id ? null : tc.id)}>
                          <input
                            type="checkbox"
                            checked={tc.selected}
                            onChange={(e) => { e.stopPropagation(); toggleTestSelection(tc.id); }}
                            className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                          />
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            tc.type === "positive" ? "bg-green-100 text-green-800" :
                            tc.type === "negative" ? "bg-red-100 text-red-800" :
                            "bg-amber-100 text-amber-800"
                          }`}>
                            {tc.type}
                          </span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            tc.priority === "high" ? "bg-red-50 text-red-700" :
                            tc.priority === "medium" ? "bg-yellow-50 text-yellow-700" :
                            "bg-gray-100 text-gray-600"
                          }`}>
                            {tc.priority}
                          </span>
                          <span className="text-sm font-medium text-gray-900 flex-1 truncate">{tc.title}</span>
                          <span className="text-xs text-gray-400 font-mono">{tc.id}</span>
                          <svg className={`w-4 h-4 text-gray-400 transition-transform ${expandedTest === tc.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>

                        {expandedTest === tc.id && (
                          <div className="border-t border-gray-200 p-4 bg-white">
                            {editingTest === tc.id ? (
                              <div className="space-y-3">
                                <div>
                                  <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
                                  <input type="text" value={tc.title} onChange={(e) => updateTestField(tc.id, "title", e.target.value)} className="w-full border border-gray-300 rounded p-2 text-sm" />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-gray-500 mb-1">Objective</label>
                                  <textarea value={tc.objective} onChange={(e) => updateTestField(tc.id, "objective", e.target.value)} rows={2} className="w-full border border-gray-300 rounded p-2 text-sm" />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-gray-500 mb-1">Preconditions</label>
                                  <textarea value={tc.preconditions} onChange={(e) => updateTestField(tc.id, "preconditions", e.target.value)} rows={2} className="w-full border border-gray-300 rounded p-2 text-sm" />
                                </div>
                                <button onClick={() => setEditingTest(null)} className="text-sm bg-purple-600 text-white px-3 py-1.5 rounded hover:bg-purple-700">Done Editing</button>
                              </div>
                            ) : (
                              <div>
                                <p className="text-sm text-gray-700 mb-2"><span className="font-medium">Objective:</span> {tc.objective}</p>
                                <p className="text-sm text-gray-700 mb-3"><span className="font-medium">Preconditions:</span> {tc.preconditions}</p>
                                <table className="w-full text-sm mb-3">
                                  <thead>
                                    <tr className="bg-gray-50">
                                      <th className="text-left p-2 text-xs font-medium text-gray-500 w-8">#</th>
                                      <th className="text-left p-2 text-xs font-medium text-gray-500">Step</th>
                                      <th className="text-left p-2 text-xs font-medium text-gray-500">Expected Result</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {tc.steps.map((s, i) => (
                                      <tr key={i} className="border-t border-gray-100">
                                        <td className="p-2 text-gray-400">{i + 1}</td>
                                        <td className="p-2 text-gray-700">{s.step}</td>
                                        <td className="p-2 text-gray-700">{s.expected}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                                <div className="flex items-center gap-2 flex-wrap mb-2">
                                  {tc.tags.map((tag) => (
                                    <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">{tag}</span>
                                  ))}
                                </div>
                                <button onClick={() => setEditingTest(tc.id)} className="text-sm text-purple-600 hover:text-purple-800 font-medium">Edit</button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <button
                      data-testid="agent4-push-jira"
                      onClick={handlePushToJira}
                      disabled={pushStatus === "pushing" || selectedCount === 0}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {pushStatus === "pushing" ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Pushing to Jira...
                        </span>
                      ) : (
                        `Push ${selectedCount} Test Case${selectedCount !== 1 ? "s" : ""} to Jira (KAN)`
                      )}
                    </button>
                  </div>

                  {pushStatus === "done" && pushResults.length > 0 && (
                    <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-2">Push Results</h4>
                      <div className="space-y-1">
                        {pushResults.map((r) => (
                          <div key={r.testCaseId} className={`text-sm flex items-center gap-2 ${r.status === "success" ? "text-green-700" : "text-red-700"}`}>
                            {r.status === "success" ? (
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                            ) : (
                              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                            )}
                            <span className="font-mono text-xs">{r.testCaseId}</span>
                            <span>{r.title}</span>
                            {r.jiraKey && <span className="font-semibold ml-auto">{r.jiraKey}</span>}
                            {r.error && <span className="ml-auto text-xs">{r.error}</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {pushStatus === "error" && pushResults.length === 0 && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                      Failed to push test cases to Jira. Please try again.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentCard({
  agentNum,
  title,
  description,
  icon,
  report,
  onTrigger,
  color,
}: {
  agentNum: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  report: AgentReport;
  onTrigger: () => void;
  color: "blue" | "emerald" | "amber";
}) {
  const colorClasses = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      button: "bg-blue-600 hover:bg-blue-700",
      iconBg: "bg-blue-100",
    },
    emerald: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      button: "bg-emerald-600 hover:bg-emerald-700",
      iconBg: "bg-emerald-100",
    },
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      button: "bg-amber-600 hover:bg-amber-700",
      iconBg: "bg-amber-100",
    },
  };

  const classes = colorClasses[color];

  return (
    <div
      data-testid={`agent-${agentNum}-card`}
      className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
    >
      <div className={`${classes.bg} ${classes.border} border-b p-6`}>
        <div className="flex items-start gap-4">
          <div className={`${classes.iconBg} p-3 rounded-lg`}>{icon}</div>
          <div className="flex-1">
            <h2 data-testid={`agent-${agentNum}-title`} className="text-lg font-bold text-gray-900">
              {title}
            </h2>
            <p className="text-sm text-gray-600 mt-1">{description}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <button
          data-testid={`trigger-agent-${agentNum}`}
          onClick={onTrigger}
          disabled={report.status === "running"}
          className={`w-full ${classes.button} text-white py-3 rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {report.status === "running" ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Running...
            </span>
          ) : (
            `Trigger Agent ${agentNum}`
          )}
        </button>

        {report.status !== "idle" && (
          <div data-testid={`agent-${agentNum}-report`} className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Report</h3>
              {report.timestamp && (
                <span className="text-xs text-gray-500">
                  {new Date(report.timestamp).toLocaleString()}
                </span>
              )}
            </div>

            {report.summary && (
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{report.summary.total}</p>
                  <p className="text-xs text-gray-500">Total</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{report.summary.passed}</p>
                  <p className="text-xs text-gray-500">Passed</p>
                </div>
                <div className={`${report.summary.failed > 0 ? "bg-red-50" : "bg-gray-50"} rounded-lg p-3 text-center`}>
                  <p className={`text-2xl font-bold ${report.summary.failed > 0 ? "text-red-600" : "text-gray-900"}`}>
                    {report.summary.failed}
                  </p>
                  <p className="text-xs text-gray-500">Failed</p>
                </div>
              </div>
            )}

            {report.summary && report.summary.errors.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-sm font-medium text-red-800 mb-1">Issues Found:</p>
                {report.summary.errors.map((err, i) => (
                  <p key={i} className="text-sm text-red-700">- {err}</p>
                ))}
              </div>
            )}

            <div className="bg-gray-900 rounded-lg p-4 max-h-96 overflow-y-auto">
              <pre
                data-testid={`agent-${agentNum}-output`}
                className="text-sm text-green-400 font-mono whitespace-pre-wrap break-words"
              >
                {report.output || "Waiting for output..."}
              </pre>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {report.status === "success" && (
                <span className="inline-flex items-center gap-1 text-sm text-green-600 font-medium">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Completed Successfully
                </span>
              )}
              {report.status === "error" && (
                <span className="inline-flex items-center gap-1 text-sm text-red-600 font-medium">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  Issues Detected
                </span>
              )}
              {report.status === "running" && (
                <span className="inline-flex items-center gap-1 text-sm text-amber-600 font-medium">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  In Progress...
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
