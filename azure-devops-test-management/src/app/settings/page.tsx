"use client";

import { useState } from "react";
import type { ConnectionStatus } from "@/lib/types";

export default function SettingsPage() {
  const [orgUrl, setOrgUrl] = useState("");
  const [project, setProject] = useState("");
  const [pat, setPat] = useState("");
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState<ConnectionStatus | null>(null);

  const handleTestConnection = async (e: React.FormEvent) => {
    e.preventDefault();
    setTesting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/azure-devops/connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationUrl: orgUrl,
          project,
          pat,
        }),
      });
      const data: ConnectionStatus = await res.json();
      setStatus(data);
    } catch (err) {
      setStatus({
        connected: false,
        message: err instanceof Error ? err.message : "Connection test failed",
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">Settings</h1>
      <p className="text-slate-500 mb-8">
        Configure your Azure DevOps connection
      </p>

      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Connection Settings</h2>
        <form onSubmit={handleTestConnection} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Organization URL
            </label>
            <input
              type="url"
              value={orgUrl}
              onChange={(e) => setOrgUrl(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://dev.azure.com/your-organization"
              required
            />
            <p className="text-xs text-slate-400 mt-1">
              Your Azure DevOps organization URL
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Project Name
            </label>
            <input
              type="text"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="My Project"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Personal Access Token (PAT)
            </label>
            <input
              type="password"
              value={pat}
              onChange={(e) => setPat(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your PAT"
              required
            />
            <p className="text-xs text-slate-400 mt-1">
              Create a PAT with &quot;Test Management (Read & Write)&quot;
              permissions in Azure DevOps
            </p>
          </div>

          <button
            type="submit"
            disabled={testing}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {testing ? "Testing..." : "Test Connection"}
          </button>
        </form>

        {status && (
          <div
            className={`mt-4 p-4 rounded-lg ${
              status.connected
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
            }`}
          >
            <p
              className={`text-sm font-medium ${
                status.connected ? "text-green-800" : "text-red-800"
              }`}
            >
              {status.connected ? "Connected" : "Connection Failed"}
            </p>
            <p
              className={`text-xs mt-1 ${
                status.connected ? "text-green-600" : "text-red-600"
              }`}
            >
              {status.message}
            </p>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Environment Variables</h2>
        <p className="text-sm text-slate-500 mb-4">
          For production use, set these environment variables in your{" "}
          <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">
            .env.local
          </code>{" "}
          file:
        </p>
        <pre className="bg-slate-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
          {`AZURE_DEVOPS_ORG_URL=https://dev.azure.com/your-organization
AZURE_DEVOPS_PROJECT=your-project-name
AZURE_DEVOPS_PAT=your-personal-access-token`}
        </pre>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          PAT Permissions Required
        </h2>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">●</span>
            <span>
              <strong>Test Management</strong> — Read & Write (for test plans,
              suites, cases)
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">●</span>
            <span>
              <strong>Work Items</strong> — Read (for test case work item
              details)
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">●</span>
            <span>
              <strong>Project and Team</strong> — Read (for project validation)
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
