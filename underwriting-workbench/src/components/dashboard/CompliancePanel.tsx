'use client';

import { useEffect, useState } from 'react';
import type { ComplianceCheck } from '@/types';
import { formatDateTime, formatDate, getStatusColor } from '@/lib/utils';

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

  if (loading) return <div className="p-6 text-gray-500">Loading compliance data...</div>;

  const compliantCount = checks.filter(c => c.status === 'compliant').length;
  const nonCompliantCount = checks.filter(c => c.status === 'non_compliant').length;
  const pendingCount = checks.filter(c => c.status === 'pending_review').length;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Compliance & Regulatory</h2>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{complianceRate}%</div>
          <p className="text-xs text-gray-500 mt-1">Overall Compliance Rate</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-green-600">{compliantCount}</div>
          <p className="text-xs text-green-600 mt-1">Compliant</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-red-600">{nonCompliantCount}</div>
          <p className="text-xs text-red-600 mt-1">Non-Compliant</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-yellow-600">{pendingCount}</div>
          <p className="text-xs text-yellow-600 mt-1">Pending Review</p>
        </div>
      </div>

      <div className="space-y-4">
        {checks.map((check) => (
          <div key={check.id} className={`bg-white border rounded-lg p-5 ${
            check.status === 'non_compliant' ? 'border-red-300' : check.status === 'pending_review' ? 'border-yellow-300' : 'border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{check.regulation}</h4>
                <p className="text-sm text-gray-500">Jurisdiction: {check.jurisdiction} | Policy: {check.policyId}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(check.status)}`}>
                {check.status.replace(/_/g, ' ')}
              </span>
            </div>

            {check.findings.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-600 mb-1">Findings:</p>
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
              <div className="mb-3 bg-red-50 rounded-md p-3">
                <p className="text-xs font-medium text-red-700 mb-1">Required Actions:</p>
                <ul className="space-y-1">
                  {check.requiredActions.map((action, i) => (
                    <li key={i} className="text-sm text-red-600 flex items-start gap-2">
                      <span className="text-red-400">-</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Checked: {formatDateTime(check.checkedAt)}</span>
              {check.dueDate && <span className="text-red-500 font-medium">Due: {formatDate(check.dueDate)}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
