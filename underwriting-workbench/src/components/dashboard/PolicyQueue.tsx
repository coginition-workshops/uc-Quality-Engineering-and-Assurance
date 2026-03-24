'use client';

import { useEffect, useState } from 'react';
import type { Policy, UserRole } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getPriorityColor, getRiskColor } from '@/lib/utils';

interface PolicyQueueProps {
  userRole: UserRole;
}

const statusFilters = [
  { value: 'all', label: 'All Statuses', count: 0 },
  { value: 'submitted', label: 'Submitted', count: 0 },
  { value: 'under_review', label: 'Under Review', count: 0 },
  { value: 'approved', label: 'Approved', count: 0 },
  { value: 'declined', label: 'Declined', count: 0 },
  { value: 'referred', label: 'Referred', count: 0 },
  { value: 'pending_info', label: 'Pending Info', count: 0 },
];

export default function PolicyQueue({ userRole }: PolicyQueueProps) {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [detailTab, setDetailTab] = useState<'details' | 'coverage' | 'history'>('details');

  useEffect(() => {
    async function fetchPolicies() {
      try {
        const url = filter === 'all' ? '/api/policies' : `/api/policies?status=${filter}`;
        const res = await fetch(url);
        const data = await res.json();
        setPolicies(data.data || []);
      } catch (error) {
        console.error('Failed to fetch policies:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPolicies();
  }, [filter]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-64"></div>
          <div className="h-10 bg-gray-100 rounded"></div>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 bg-gray-50 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Policy Submission Queue</h2>
          <p className="text-sm text-gray-500 mt-0.5">{policies.length} policies in queue</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {statusFilters.map(f => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
          {userRole === 'underwriter' && (
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              New Policy
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 overflow-auto bg-white rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Policy #</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Applicant</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Type</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Priority</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Premium</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Risk</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {policies.map((policy) => (
                <tr
                  key={policy.id}
                  onClick={() => { setSelectedPolicy(policy); setDetailTab('details'); }}
                  className={`cursor-pointer transition-all duration-150 ${
                    selectedPolicy?.id === policy.id
                      ? 'bg-blue-50 border-l-2 border-l-blue-500'
                      : 'hover:bg-gray-50/80 border-l-2 border-l-transparent'
                  }`}
                >
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-blue-600 font-medium text-xs">{policy.policyNumber}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-gray-900 text-sm">{policy.applicantName}</div>
                    <div className="text-xs text-gray-500">{policy.applicantCompany}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-gray-600 capitalize text-xs bg-gray-100 px-2 py-0.5 rounded">{policy.type.replace(/_/g, ' ')}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                      {policy.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(policy.priority)}`}>
                      {policy.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="font-semibold text-gray-900">{formatCurrency(policy.premium)}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    {policy.riskScore !== undefined ? (
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${getRiskColor(policy.riskScore)}`}>
                        {policy.riskScore}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-gray-500 text-xs">{formatDate(policy.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedPolicy && (
          <div className="w-96 bg-white border border-gray-200 rounded-xl shadow-sm shrink-0 flex flex-col">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">Policy Details</h3>
                <button onClick={() => setSelectedPolicy(null)} className="text-gray-400 hover:text-gray-600 p-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-blue-600 text-sm font-medium">{selectedPolicy.policyNumber}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedPolicy.status)}`}>
                  {selectedPolicy.status.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="flex border-b border-gray-100 -mx-4 px-4">
                {(['details', 'coverage', 'history'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setDetailTab(tab)}
                    className={`px-3 py-2 text-xs font-medium capitalize transition-colors border-b-2 ${
                      detailTab === tab
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 flex-1 overflow-auto custom-scrollbar">
              {detailTab === 'details' && (
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Applicant</p>
                      <p className="font-semibold text-gray-900 mt-0.5">{selectedPolicy.applicantName}</p>
                      <p className="text-xs text-gray-500">{selectedPolicy.applicantCompany}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Type</p>
                      <p className="font-semibold text-gray-900 mt-0.5 capitalize">{selectedPolicy.type.replace(/_/g, ' ')}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Priority</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(selectedPolicy.priority)}`}>
                        {selectedPolicy.priority}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Risk Score</p>
                      {selectedPolicy.riskScore !== undefined ? (
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold mt-0.5 ${getRiskColor(selectedPolicy.riskScore)}`}>
                          {selectedPolicy.riskScore}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm mt-0.5">Pending</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Effective Period</p>
                    <p className="font-medium text-gray-900 mt-0.5">{formatDate(selectedPolicy.effectiveDate)} — {formatDate(selectedPolicy.expirationDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Assigned Underwriter</p>
                    <p className="font-medium text-gray-900 mt-0.5">{selectedPolicy.assignedUnderwriter}</p>
                  </div>
                </div>
              )}

              {detailTab === 'coverage' && (
                <div className="space-y-4 text-sm">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-xs text-blue-500 font-semibold uppercase tracking-wide">Premium</p>
                    <p className="text-2xl font-bold text-blue-700 mt-1">{formatCurrency(selectedPolicy.premium)}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 font-medium">Coverage Limit</p>
                      <p className="font-bold text-gray-900 mt-0.5">{formatCurrency(selectedPolicy.coverageLimit)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 font-medium">Deductible</p>
                      <p className="font-bold text-gray-900 mt-0.5">{formatCurrency(selectedPolicy.deductible)}</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 font-medium">Loss Ratio</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">35%</span>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'history' && (
                <div className="space-y-4 text-sm">
                  <div className="relative pl-6">
                    {[
                      { date: 'Today', event: 'Under review by Sunil Bhushan', status: 'current' },
                      { date: '1 day ago', event: 'Policy submitted', status: 'done' },
                      { date: '3 days ago', event: 'Application received', status: 'done' },
                      { date: '5 days ago', event: 'Initial inquiry', status: 'done' },
                    ].map((item, i) => (
                      <div key={i} className="relative pb-4">
                        {i < 3 && <span className="absolute left-[-17px] top-3 bottom-0 w-px bg-gray-200"></span>}
                        <span className={`absolute left-[-21px] top-1.5 w-2 h-2 rounded-full ${
                          item.status === 'current' ? 'bg-blue-500 ring-2 ring-blue-200' : 'bg-gray-300'
                        }`}></span>
                        <p className="text-xs text-gray-400">{item.date}</p>
                        <p className="text-sm text-gray-700">{item.event}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {userRole === 'underwriter' && (selectedPolicy.status === 'submitted' || selectedPolicy.status === 'under_review') && (
              <div className="p-4 border-t border-gray-100 flex gap-2">
                <button className="flex-1 bg-green-600 text-white text-xs px-3 py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Approve
                </button>
                <button className="flex-1 bg-red-600 text-white text-xs px-3 py-2.5 rounded-lg hover:bg-red-700 transition-colors font-medium">
                  Decline
                </button>
                <button className="flex-1 bg-purple-600 text-white text-xs px-3 py-2.5 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Refer
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
