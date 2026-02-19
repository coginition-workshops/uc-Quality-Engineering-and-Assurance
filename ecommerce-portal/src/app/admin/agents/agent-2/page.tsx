"use client";

import { useState } from "react";

interface DiagnosisResponse {
  agent: string;
  testName: string;
  errorLog: string;
  diagnosis: string;
  suggestions: string[];
  relatedFiles: { filePath: string; relevanceScore: number; matchedTerms: string[] }[];
  severity: string;
  timestamp: string;
}

export default function Agent2Page() {
  const [errorLog, setErrorLog] = useState("");
  const [testName, setTestName] = useState("");
  const [result, setResult] = useState<DiagnosisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDiagnose = async () => {
    if (!errorLog.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/agents/failure-diagnosis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ errorLog, testName }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Diagnosis failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleErrors = [
    { label: "TypeError", log: "TypeError: Cannot read properties of undefined (reading 'map')\n    at ProductList (src/components/ProductList.tsx:15:23)\n    at renderWithHooks (react-dom.development.js:16305:18)" },
    { label: "Timeout", log: "Error: Timeout 30000ms exceeded.\n    waiting for locator('[data-testid=\"checkout-btn\"]')\n    at tests/e2e/checkout.spec.ts:24:15" },
    { label: "Import Error", log: "Module not found: Can't resolve '@/components/CartContext'\n    Import trace: src/app/cart/page.tsx:2:0" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="agent2-title">
        Agent 2: Intelligent Failure Diagnosis
      </h1>
      <p className="text-gray-500 mb-8">
        TF-IDF RAG powered error analysis and root cause detection
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold mb-3">Test Name (Optional)</h2>
            <input
              type="text"
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              placeholder="e.g., checkout.spec.ts > should complete order"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              data-testid="agent2-testname"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold mb-3">Error Log / Stack Trace</h2>
            <textarea
              value={errorLog}
              onChange={(e) => setErrorLog(e.target.value)}
              placeholder="Paste the error log or stack trace here..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none h-40 font-mono text-sm"
              data-testid="agent2-errorlog"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-bold mb-3">Sample Errors</h2>
            <div className="space-y-2">
              {sampleErrors.map((sample) => (
                <button
                  key={sample.label}
                  onClick={() => { setErrorLog(sample.log); setTestName(`Sample: ${sample.label}`); }}
                  className="w-full text-left p-2 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-sm"
                >
                  <span className="font-medium text-orange-700">{sample.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleDiagnose}
            disabled={isLoading || !errorLog.trim()}
            className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:bg-gray-400"
            data-testid="agent2-diagnose-btn"
          >
            {isLoading ? "Diagnosing..." : "Run Failure Diagnosis"}
          </button>
        </div>

        <div className="space-y-4">
          {result && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold">Diagnosis Report</h2>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${result.severity === "high" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {result.severity} severity
                  </span>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Root Cause</h3>
                    <p className="text-gray-900 font-medium">{result.diagnosis}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Suggestions</h3>
                    <ul className="space-y-2">
                      {result.suggestions.map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-orange-500 mt-0.5">&#8226;</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {result.relatedFiles.length > 0 && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h2 className="font-bold mb-3">Related Source Files</h2>
                  <div className="space-y-2">
                    {result.relatedFiles.map((f, i) => (
                      <div key={i} className="p-3 bg-orange-50 rounded-lg border border-orange-100">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">{f.filePath}</span>
                          <span className="text-xs bg-orange-200 text-orange-800 px-2 py-0.5 rounded">
                            Score: {f.relevanceScore}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          Matched: {f.matchedTerms.join(", ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {!result && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p>Paste an error log and click &quot;Run Failure Diagnosis&quot; to analyze</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
