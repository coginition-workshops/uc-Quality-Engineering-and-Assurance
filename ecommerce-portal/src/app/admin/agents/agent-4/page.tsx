"use client";

import { useState } from "react";
import { GeneratedTestCase } from "@/lib/types";

interface GenerationResponse {
  agent: string;
  userStory: { title: string; description: string; acceptanceCriteria: string[] };
  testCases: GeneratedTestCase[];
  totalGenerated: number;
  timestamp: string;
}

interface JiraPushResponse {
  agent: string;
  projectKey: string;
  pushedIssues: { jiraKey: string; summary: string; priority: string; status: string }[];
  totalPushed: number;
  message: string;
}

export default function Agent4Page() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [criteria, setCriteria] = useState("");
  const [projectKey, setProjectKey] = useState("ECOM");
  const [generationResult, setGenerationResult] = useState<GenerationResponse | null>(null);
  const [jiraResult, setJiraResult] = useState<JiraPushResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPushing, setIsPushing] = useState(false);

  const handleGenerate = async () => {
    if (!title.trim() || !description.trim()) return;
    setIsGenerating(true);
    setJiraResult(null);

    try {
      const res = await fetch("/api/agents/test-generation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          acceptanceCriteria: criteria.split("\n").filter((c) => c.trim()),
        }),
      });
      const data = await res.json();
      setGenerationResult(data);
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePushToJira = async () => {
    if (!generationResult) return;
    setIsPushing(true);

    try {
      const res = await fetch("/api/agents/jira-push", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testCases: generationResult.testCases,
          projectKey,
        }),
      });
      const data = await res.json();
      setJiraResult(data);
    } catch (err) {
      console.error("Jira push failed:", err);
    } finally {
      setIsPushing(false);
    }
  };

  const loadSample = () => {
    setTitle("User can add products to shopping cart");
    setDescription("As a customer, I want to add products to my shopping cart from the product listing page, so that I can purchase multiple items at once.");
    setCriteria("User can click 'Add to Cart' button on any product\nCart icon shows updated item count\nUser can view all added items in cart page\nUser can adjust quantity of items in cart\nUser can remove items from cart");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="agent4-title">
        Agent 4: Test Case Generator
      </h1>
      <p className="text-gray-500 mb-8">
        Generate test cases from user stories with Jira push integration
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold">User Story</h2>
              <button onClick={loadSample} className="text-xs text-purple-600 hover:underline" data-testid="load-sample-btn">
                Load Sample
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="User story title..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  data-testid="agent4-title-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="As a [role], I want [feature], so that [benefit]..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none h-24"
                  data-testid="agent4-description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Acceptance Criteria (one per line)
                </label>
                <textarea
                  value={criteria}
                  onChange={(e) => setCriteria(e.target.value)}
                  placeholder="Enter acceptance criteria, one per line..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none resize-none h-32"
                  data-testid="agent4-criteria"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !title.trim() || !description.trim()}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400"
            data-testid="agent4-generate-btn"
          >
            {isGenerating ? "Generating Test Cases..." : "Generate Test Cases"}
          </button>

          {generationResult && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-bold mb-3">Push to Jira</h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={projectKey}
                  onChange={(e) => setProjectKey(e.target.value)}
                  placeholder="Project Key"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                  data-testid="agent4-jira-project"
                />
                <button
                  onClick={handlePushToJira}
                  disabled={isPushing}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                  data-testid="agent4-jira-push-btn"
                >
                  {isPushing ? "Pushing..." : "Push to Jira"}
                </button>
              </div>
              {jiraResult && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-700 font-medium">{jiraResult.message}</p>
                  <div className="mt-2 space-y-1">
                    {jiraResult.pushedIssues.map((issue) => (
                      <div key={issue.jiraKey} className="text-xs text-green-600 flex items-center gap-2">
                        <span className="font-mono font-bold">{issue.jiraKey}</span>
                        <span>{issue.summary}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4">
          {generationResult && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Generated Test Cases</h2>
                <span className="text-sm text-gray-500">
                  {generationResult.totalGenerated} test cases
                </span>
              </div>
              <div className="space-y-4">
                {generationResult.testCases.map((tc) => (
                  <div key={tc.id} className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-sm text-purple-800">{tc.title}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        tc.priority === "high" ? "bg-red-100 text-red-700" :
                        tc.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-600"
                      }`}>
                        {tc.priority}
                      </span>
                    </div>
                    <div className="mb-2">
                      <p className="text-xs font-medium text-gray-500 mb-1">Steps:</p>
                      <ol className="list-decimal list-inside text-xs text-gray-600 space-y-0.5">
                        {tc.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">Expected:</p>
                      <p className="text-xs text-gray-600">{tc.expectedResult}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!generationResult && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <p>Enter a user story and click &quot;Generate Test Cases&quot;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
