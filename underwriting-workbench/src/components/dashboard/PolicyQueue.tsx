'use client';

import { useEffect, useState } from 'react';
import type { Policy, UserRole } from '@/types';
import { formatCurrency, formatDate, getStatusColor, getPriorityColor, getRiskColor } from '@/lib/utils';

interface PolicyQueueProps {
  userRole: UserRole;
}

export default function PolicyQueue({ userRole }: PolicyQueueProps) {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);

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
    return <div className="p-6 text-gray-500">Loading policies...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Policy Submission Queue</h2>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
            <option value="referred">Referred</option>
            <option value="pending_info">Pending Info</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Policy #</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Applicant</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Priority</th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">Premium</th>
                <th className="text-center px-4 py-3 font-medium text-gray-600">Risk</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {policies.map((policy) => (
                <tr
                  key={policy.id}
                  onClick={() => setSelectedPolicy(policy)}
                  className={`border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedPolicy?.id === policy.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-blue-600">{policy.policyNumber}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{policy.applicantName}</div>
                    <div className="text-xs text-gray-500">{policy.applicantCompany}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{policy.type.replace(/_/g, ' ')}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                      {policy.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(policy.priority)}`}>
                      {policy.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{formatCurrency(policy.premium)}</td>
                  <td className="px-4 py-3 text-center">
                    {policy.riskScore !== undefined ? (
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${getRiskColor(policy.riskScore)}`}>
                        {policy.riskScore}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(policy.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedPolicy && (
          <div className="w-80 bg-white border border-gray-200 rounded-lg p-4 shrink-0">
            <h3 className="font-semibold text-gray-900 mb-3">Policy Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500">Policy Number</span>
                <p className="font-mono font-medium">{selectedPolicy.policyNumber}</p>
              </div>
              <div>
                <span className="text-gray-500">Applicant</span>
                <p className="font-medium">{selectedPolicy.applicantName}</p>
                <p className="text-xs text-gray-500">{selectedPolicy.applicantCompany}</p>
              </div>
              <div>
                <span className="text-gray-500">Coverage</span>
                <p className="font-medium">{formatCurrency(selectedPolicy.coverageLimit)}</p>
              </div>
              <div>
                <span className="text-gray-500">Deductible</span>
                <p className="font-medium">{formatCurrency(selectedPolicy.deductible)}</p>
              </div>
              <div>
                <span className="text-gray-500">Effective Period</span>
                <p className="font-medium">{formatDate(selectedPolicy.effectiveDate)} - {formatDate(selectedPolicy.expirationDate)}</p>
              </div>
              <div>
                <span className="text-gray-500">Assigned Underwriter</span>
                <p className="font-medium">{selectedPolicy.assignedUnderwriter}</p>
              </div>

              {userRole === 'underwriter' && (selectedPolicy.status === 'submitted' || selectedPolicy.status === 'under_review') && (
                <div className="pt-3 border-t border-gray-200 flex gap-2">
                  <button className="flex-1 bg-green-600 text-white text-xs px-3 py-2 rounded-md hover:bg-green-700 transition-colors">
                    Approve
                  </button>
                  <button className="flex-1 bg-red-600 text-white text-xs px-3 py-2 rounded-md hover:bg-red-700 transition-colors">
                    Decline
                  </button>
                  <button className="flex-1 bg-purple-600 text-white text-xs px-3 py-2 rounded-md hover:bg-purple-700 transition-colors">
                    Refer
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
