'use client';

import { useEffect, useState } from 'react';
import type { FraudAlert } from '@/types';
import { formatDateTime, getSeverityColor, getStatusColor } from '@/lib/utils';

const FraudScoreBar = ({ score }: { score: number }) => {
  const color = score >= 80 ? 'bg-red-500' : score >= 60 ? 'bg-orange-500' : score >= 40 ? 'bg-yellow-500' : 'bg-green-500';
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 bg-gray-200 rounded-full h-2">
        <div className={`h-2 rounded-full transition-all duration-500 ${color}`} style={{ width: `${score}%` }}></div>
      </div>
      <span className={`text-sm font-bold ${
        score >= 80 ? 'text-red-600' : score >= 60 ? 'text-orange-600' : score >= 40 ? 'text-yellow-600' : 'text-green-600'
      }`}>{score}</span>
    </div>
  );
};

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

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>)}
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fraud Detection</h2>
          <p className="text-sm text-gray-500 mt-0.5">AI-powered fraud monitoring with {alerts.length} active alerts</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          Run Fraud Scan
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-red-600 font-semibold uppercase tracking-wide">Critical</p>
            <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
          </div>
          <p className="text-3xl font-bold text-red-700 mt-2">{alerts.filter(a => a.severity === 'critical').length}</p>
          <p className="text-xs text-red-500 mt-1">Immediate action required</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-orange-600 font-semibold uppercase tracking-wide">High</p>
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
          </div>
          <p className="text-3xl font-bold text-orange-700 mt-2">{alerts.filter(a => a.severity === 'high').length}</p>
          <p className="text-xs text-orange-500 mt-1">Priority investigation</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">Medium</p>
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
          </div>
          <p className="text-3xl font-bold text-amber-700 mt-2">{alerts.filter(a => a.severity === 'medium').length}</p>
          <p className="text-xs text-amber-500 mt-1">Monitor closely</p>
        </div>
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">Low</p>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>
          <p className="text-3xl font-bold text-green-700 mt-2">{alerts.filter(a => a.severity === 'low').length}</p>
          <p className="text-xs text-green-500 mt-1">Informational</p>
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`bg-white border rounded-xl p-5 transition-all duration-150 hover:shadow-sm ${
            alert.severity === 'critical' ? 'border-red-400 border-l-4 border-l-red-500 ring-1 ring-red-100' :
            alert.severity === 'high' ? 'border-red-300 border-l-4 border-l-orange-500' :
            alert.severity === 'medium' ? 'border-gray-200 border-l-4 border-l-amber-500' :
            'border-gray-200 border-l-4 border-l-green-500'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getSeverityColor(alert.severity)}`}>
                  {alert.severity}
                </span>
                <h4 className="font-bold text-gray-900">{alert.alertType.replace(/_/g, ' ')}</h4>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                  {alert.status}
                </span>
                <FraudScoreBar score={alert.fraudScore} />
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
            <p className="text-xs text-gray-500 mb-3 bg-gray-100 px-2 py-0.5 rounded inline-block">Policy: {alert.policyId}</p>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-3 mb-3 border border-red-100">
              <p className="text-xs font-semibold text-red-700 mb-2 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
                Fraud Indicators:
              </p>
              <ul className="space-y-1.5">
                {alert.indicators.map((indicator, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
                    {indicator}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <span className="text-xs text-gray-400">Detected: {formatDateTime(alert.detectedAt)}</span>
              <div className="flex gap-2">
                <button className="text-xs px-4 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                  Investigate
                </button>
                <button className="text-xs px-4 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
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
