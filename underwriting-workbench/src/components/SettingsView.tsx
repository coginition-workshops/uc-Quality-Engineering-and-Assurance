"use client";

import { Monitor, Bell, Database, Wifi } from "lucide-react";

export default function SettingsView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
        <p className="text-sm text-slate-500 mt-1">Configure your Underwriting Workbench</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* API Integrations */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database size={20} className="text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-800">API Integrations</h3>
          </div>
          <div className="space-y-3">
            {[
              { name: "Risk Scoring API", status: "active", endpoint: "/api/risk-scoring" },
              { name: "Credit Check API", status: "active", endpoint: "/api/credit-check" },
              { name: "Compliance API", status: "active", endpoint: "/api/compliance" },
              { name: "Document Processing API", status: "active", endpoint: "/api/document-processing" },
              { name: "Fraud Detection API", status: "active", endpoint: "/api/fraud-detection" },
              { name: "Pricing Engine API", status: "active", endpoint: "/api/pricing-engine" },
              { name: "Reinsurance API", status: "active", endpoint: "/api/reinsurance" },
              { name: "Claims History API", status: "active", endpoint: "/api/claims-history" },
              { name: "Geocoding API", status: "active", endpoint: "/api/geocoding" },
              { name: "Notification API", status: "active", endpoint: "/api/notifications" },
            ].map((api) => (
              <div key={api.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-slate-700">{api.name}</p>
                  <p className="text-xs text-slate-400 font-mono">{api.endpoint}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                  {api.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {/* Stream Configuration */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wifi size={20} className="text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-800">Event Stream</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Platform</span>
                <span className="text-sm font-medium text-slate-700">Kafka + Azure Event Hubs</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Protocol</span>
                <span className="text-sm font-medium text-slate-700">Server-Sent Events (SSE)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Endpoint</span>
                <span className="text-sm font-mono text-slate-700">/api/events/stream</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Event Types</span>
                <span className="text-sm font-medium text-slate-700">8 types</span>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Bell size={20} className="text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-800">Notifications</h3>
            </div>
            <div className="space-y-3">
              {["New Submissions", "Risk Alerts", "Compliance Updates", "Fraud Alerts", "Document Updates"].map((pref) => (
                <div key={pref} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">{pref}</span>
                  <div className="w-10 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Display Settings */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Monitor size={20} className="text-blue-600" />
              <h3 className="text-lg font-semibold text-slate-800">Display</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Theme</span>
                <span className="text-sm font-medium text-slate-700">Light</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Density</span>
                <span className="text-sm font-medium text-slate-700">Comfortable</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
