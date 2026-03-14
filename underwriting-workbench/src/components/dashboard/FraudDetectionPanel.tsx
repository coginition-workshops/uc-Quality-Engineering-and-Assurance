'use client';

import { useEffect, useState } from 'react';
import type { FraudAlert } from '@/types';
import { formatDateTime, getSeverityColor, getStatusColor } from '@/lib/utils';

export default function FraudDetectionPanel() {
  const [alerts, setAlerts] = useState<FraudAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const res = await fetch('/api/fraud-detection');
        const data = await res.json();
        setAlerts(data.data || []);
      } catch (error) {
        console.error('Failed to fetch fraud alerts:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchAlerts();
  }, []);

  if (loading) return <div className="p-6 text-gray-500">Loading fraud detection data...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Fraud Detection</h2>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Run Fraud Scan
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-xs text-red-600 font-medium">Critical</p>
          <p className="text-2xl font-bold text-red-700">{alerts.filter(a => a.severity === 'critical').length}</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
          <p className="text-xs text-orange-600 font-medium">High</p>
          <p className="text-2xl font-bold text-orange-700">{alerts.filter(a => a.severity === 'high').length}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
          <p className="text-xs text-yellow-600 font-medium">Medium</p>
          <p className="text-2xl font-bold text-yellow-700">{alerts.filter(a => a.severity === 'medium').length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-xs text-green-600 font-medium">Low</p>
          <p className="text-2xl font-bold text-green-700">{alerts.filter(a => a.severity === 'low').length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`bg-white border rounded-lg p-5 ${
            alert.severity === 'critical' ? 'border-red-400 ring-1 ring-red-200' :
            alert.severity === 'high' ? 'border-red-300' : 'border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                  {alert.severity}
                </span>
                <h4 className="font-semibold text-gray-900">{alert.alertType.replace(/_/g, ' ')}</h4>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                  {alert.status}
                </span>
                <div className={`px-3 py-1 rounded-lg text-sm font-bold ${
                  alert.fraudScore >= 80 ? 'bg-red-100 text-red-700' :
                  alert.fraudScore >= 60 ? 'bg-orange-100 text-orange-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  Score: {alert.fraudScore}
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-3">{alert.description}</p>
            <p className="text-xs text-gray-500 mb-2">Policy: {alert.policyId}</p>

            <div className="bg-gray-50 rounded-lg p-3 mb-3">
              <p className="text-xs font-medium text-gray-600 mb-1">Fraud Indicators:</p>
              <ul className="space-y-1">
                {alert.indicators.map((indicator, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-red-400 text-xs">&#x26A0;</span>
                    {indicator}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Detected: {formatDateTime(alert.detectedAt)}</span>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700">
                  Investigate
                </button>
                <button className="text-xs px-3 py-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
