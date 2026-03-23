'use client';

import { useEffect, useState } from 'react';
import type { ComplianceCheck } from '@/types';
import { formatDateTime, formatDate, getStatusColor } from '@/lib/utils';

const ComplianceRing = ({ rate }: { rate: number }) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (rate / 100) * circumference;
  const color = rate >= 80 ? '#10b981' : rate >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <div className="relative">
      <svg width="100" height="100" viewBox="0 0 100 100" className="transform -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#f3f4f6" strokeWidth="6" />
        <circle cx="50" cy="50" r={radius} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-1000" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>{rate}%</span>
      </div>
    </div>
  );
};

export default function CompliancePanel() {
  const [checks, setChecks] = useState<ComplianceCheck[]>([]);
  const [loading, setLoading] = useState(true);
  const [complianceRate, setComplianceRate] = useState(0);

  useEffect(() => {
    async function fetchCompliance() {
      try {
        const res = await fetch('/api/compliance');
        const data = await res.json();
        setChecks(data.data || []);
        setComplianceRate(data.complianceRate || 0);
      } catch (error) {
        console.error('Failed to fetch compliance checks:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchCompliance();
  }, []);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-56 mb-4"></div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 bg-gray-100 rounded-xl"></div>)}
      </div>
    </div>
  );

  const compliantCount = checks.filter(c => c.status === 'compliant').length;
  const nonCompliantCount = checks.filter(c => c.status === 'non_compliant').length;
  const pendingCount = checks.filter(c => c.status === 'pending_review').length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compliance & Regulatory</h2>
          <p className="text-sm text-gray-500 mt-0.5">Regulatory compliance monitoring across {checks.length} checks</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Run Compliance Scan
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 card-hover">
          <ComplianceRing rate={complianceRate} />
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Compliance Rate</p>
            <p className="text-sm text-gray-600 mt-1">Overall score</p>
          </div>
        </div>
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">Compliant</p>
            <span className="text-lg">✅</span>
          </div>
          <div className="text-3xl font-bold text-green-600 mt-2">{compliantCount}</div>
          <p className="text-xs text-green-500 mt-1">All requirements met</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-red-600 font-semibold uppercase tracking-wide">Non-Compliant</p>
            <span className="text-lg">❌</span>
          </div>
          <div className="text-3xl font-bold text-red-600 mt-2">{nonCompliantCount}</div>
          <p className="text-xs text-red-500 mt-1">Immediate action needed</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">Pending Review</p>
            <span className="text-lg">⏳</span>
          </div>
          <div className="text-3xl font-bold text-amber-600 mt-2">{pendingCount}</div>
          <p className="text-xs text-amber-500 mt-1">Awaiting assessment</p>
        </div>
      </div>

      <div className="space-y-4">
        {checks.map((check) => (
          <div key={check.id} className={`bg-white border rounded-xl p-5 transition-all duration-150 hover:shadow-sm ${
            check.status === 'non_compliant' ? 'border-red-300 border-l-4 border-l-red-500' :
            check.status === 'pending_review' ? 'border-yellow-300 border-l-4 border-l-yellow-500' :
            'border-gray-200 border-l-4 border-l-green-500'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{check.regulation}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Jurisdiction: {check.jurisdiction}</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">Policy: {check.policyId}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(check.status)}`}>
                {check.status.replace(/_/g, ' ')}
              </span>
            </div>

            {check.findings.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-600 mb-1.5">Findings:</p>
                <ul className="space-y-1">
                  {check.findings.map((finding, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                        check.status === 'compliant' ? 'bg-green-500' : check.status === 'non_compliant' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></span>
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {check.requiredActions.length > 0 && (
              <div className="mb-3 bg-red-50 rounded-lg p-3 border border-red-100">
                <p className="text-xs font-semibold text-red-700 mb-1.5 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
                  Required Actions:
                </p>
                <ul className="space-y-1">
                  {check.requiredActions.map((action, i) => (
                    <li key={i} className="text-sm text-red-600 flex items-start gap-2">
                      <span className="text-red-400 font-bold">-</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-gray-100">
              <span>Checked: {formatDateTime(check.checkedAt)}</span>
              {check.dueDate && (
                <span className="text-red-500 font-medium bg-red-50 px-2 py-0.5 rounded-full">
                  Due: {formatDate(check.dueDate)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
