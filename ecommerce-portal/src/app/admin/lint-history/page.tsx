"use client";

import { useState } from "react";
import { LintError, LintHistory } from "@/lib/types";

const sampleLintHistory: LintHistory = {
  errors: [
    { file: "src/components/ProductCard.tsx", line: 15, column: 3, message: "React Hook useCallback has a missing dependency: 'product.id'", rule: "react-hooks/exhaustive-deps", severity: "warning", timestamp: "2026-02-19T12:30:00Z" },
    { file: "src/app/products/page.tsx", line: 42, column: 10, message: "Unexpected any. Specify a different type.", rule: "@typescript-eslint/no-explicit-any", severity: "error", timestamp: "2026-02-19T12:31:00Z" },
    { file: "src/context/CartContext.tsx", line: 8, column: 1, message: "Missing return type on function.", rule: "@typescript-eslint/explicit-function-return-type", severity: "warning", timestamp: "2026-02-19T12:32:00Z" },
    { file: "src/app/checkout/page.tsx", line: 67, column: 5, message: "img elements must have an alt prop", rule: "jsx-a11y/alt-text", severity: "error", timestamp: "2026-02-19T12:33:00Z" },
    { file: "src/app/admin/page.tsx", line: 23, column: 8, message: "useEffect has a missing dependency", rule: "react-hooks/exhaustive-deps", severity: "warning", timestamp: "2026-02-19T12:34:00Z" },
    { file: "src/lib/tfidf.ts", line: 45, column: 12, message: "Unexpected any. Specify a different type.", rule: "@typescript-eslint/no-explicit-any", severity: "error", timestamp: "2026-02-19T12:35:00Z" },
    { file: "src/components/Header.tsx", line: 18, column: 7, message: "Anchor used as button. Use button element instead.", rule: "jsx-a11y/anchor-is-valid", severity: "warning", timestamp: "2026-02-19T12:36:00Z" },
    { file: "src/app/login/page.tsx", line: 30, column: 3, message: "Unexpected any. Specify a different type.", rule: "@typescript-eslint/no-explicit-any", severity: "error", timestamp: "2026-02-19T12:37:00Z" },
  ],
  commonMistakes: [
    { rule: "@typescript-eslint/no-explicit-any", count: 3, description: "Using 'any' type instead of specific types. Always define proper interfaces and types." },
    { rule: "react-hooks/exhaustive-deps", count: 2, description: "Missing dependencies in useEffect/useCallback. Include all referenced variables in the dependency array." },
    { rule: "jsx-a11y/alt-text", count: 1, description: "Missing alt attribute on img elements. Always provide descriptive alt text for accessibility." },
    { rule: "jsx-a11y/anchor-is-valid", count: 1, description: "Using anchor tags as buttons. Use semantic HTML elements for their intended purpose." },
    { rule: "@typescript-eslint/explicit-function-return-type", count: 1, description: "Missing return type annotations. Always specify return types for exported functions." },
  ],
};

export default function LintHistoryPage() {
  const [history] = useState<LintHistory>(sampleLintHistory);
  const [filterSeverity, setFilterSeverity] = useState<string>("all");

  const filteredErrors = history.errors.filter(
    (e) => filterSeverity === "all" || e.severity === filterSeverity
  );

  const errorCount = history.errors.filter((e) => e.severity === "error").length;
  const warningCount = history.errors.filter((e) => e.severity === "warning").length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" data-testid="lint-history-title">
        Lint Error History
      </h1>
      <p className="text-gray-500 mb-8">
        Track lint errors and common mistakes across compilation history
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Issues</p>
          <p className="text-2xl font-bold">{history.errors.length}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Errors</p>
          <p className="text-2xl font-bold text-red-600">{errorCount}</p>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <p className="text-sm text-gray-500">Warnings</p>
          <p className="text-2xl font-bold text-yellow-600">{warningCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Lint Errors</h2>
            <div className="flex gap-2">
              {["all", "error", "warning"].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    filterSeverity === sev
                      ? "bg-primary-600 text-white"
                      : "bg-white text-gray-600 border hover:bg-gray-50"
                  }`}
                >
                  {sev.charAt(0).toUpperCase() + sev.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {filteredErrors.map((error: LintError, i: number) => (
              <div key={i} className="bg-white rounded-lg border p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs text-gray-600">
                    {error.file}:{error.line}:{error.column}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    error.severity === "error" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {error.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-800">{error.message}</p>
                <p className="text-xs text-gray-500 mt-1">Rule: {error.rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Common Mistakes</h2>
          <div className="space-y-3">
            {history.commonMistakes.map((mistake, i) => (
              <div key={i} className="bg-white rounded-lg border p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-primary-600">{mistake.rule}</span>
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded font-medium">
                    {mistake.count} occurrence{mistake.count !== 1 ? "s" : ""}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{mistake.description}</p>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${(mistake.count / history.errors.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
