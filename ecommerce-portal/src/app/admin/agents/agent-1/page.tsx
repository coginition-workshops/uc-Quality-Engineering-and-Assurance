"use client";

import { useState } from "react";

interface AnalysisResult {
  filePath: string;
  type: string;
  relevanceScore: number;
  matchedTerms: string[];
}

interface AnalysisResponse {
  agent: string;
  query: string;
  results: AnalysisResult[];
  codeAnalysis: { relevantSections: string[]; analysis: string } | null;
  totalDocumentsIndexed: number;
  timestamp: string;
}

export default function Agent1Page() {
  const [query, setQuery] = useState("");
  const [sourceCode, setSourceCode] = useState("");
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!query.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/agents/code-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, sourceCode: sourceCode || undefined }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Analysis failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="agent1-title">
        Agent 1: Semantic Code Analysis
      </h1>
      <p className="text-gray-500 mb-8">
        TF-IDF based RAG engine for intelligent code search and analysis
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold mb-3">Search Query</h2>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your code search query... e.g., 'cart state management hooks'"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
              data-testid="agent1-query"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold mb-3">Source Code (Optional)</h2>
            <textarea
              value={sourceCode}
              onChange={(e) => setSourceCode(e.target.value)}
              placeholder="Paste source code for detailed section analysis..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none h-32 font-mono text-sm"
              data-testid="agent1-source"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isLoading || !query.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            data-testid="agent1-analyze-btn"
          >
            {isLoading ? "Analyzing..." : "Run Semantic Analysis"}
          </button>
        </div>

        <div className="space-y-4">
          {result && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-bold mb-3">Analysis Results</h2>
                <div className="text-sm text-gray-500 mb-4">
                  {result.totalDocumentsIndexed} documents indexed | Query: &quot;{result.query}&quot;
                </div>
                {result.results.length > 0 ? (
                  <div className="space-y-3">
                    {result.results.map((r, i) => (
                      <div key={i} className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm text-blue-800">{r.filePath}</span>
                          <span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded">
                            Score: {r.relevanceScore}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-xs text-gray-500">Type: {r.type}</span>
                          <span className="text-xs text-gray-400">|</span>
                          <span className="text-xs text-gray-500">
                            Matched: {r.matchedTerms.join(", ")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No matching documents found.</p>
                )}
              </div>

              {result.codeAnalysis && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="font-bold mb-3">Code Section Analysis</h2>
                  <p className="text-sm text-gray-600 mb-3">{result.codeAnalysis.analysis}</p>
                  {result.codeAnalysis.relevantSections.length > 0 && (
                    <div className="space-y-2">
                      {result.codeAnalysis.relevantSections.map((section, i) => (
                        <pre key={i} className="text-xs bg-gray-50 p-3 rounded-lg overflow-x-auto border">
                          {section}
                        </pre>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {!result && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <p>Enter a query and click &quot;Run Semantic Analysis&quot; to search the codebase</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
