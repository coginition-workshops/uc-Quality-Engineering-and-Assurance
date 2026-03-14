'use client';

import { useEffect, useState } from 'react';
import type { ReinsuranceTreaty } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export default function ReinsurancePanel() {
  const [treaties, setTreaties] = useState<ReinsuranceTreaty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTreaties() {
      try {
        const res = await fetch('/api/reinsurance');
        const data = await res.json();
        setTreaties(data.data || []);
      } catch (error) {
        console.error('Failed to fetch reinsurance:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchTreaties();
  }, []);

  if (loading) return <div className="p-6 text-gray-500">Loading reinsurance data...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Reinsurance Treaties</h2>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Request Placement
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <p className="text-xs text-blue-600 font-medium">Active Treaties</p>
          <p className="text-2xl font-bold text-blue-700">{treaties.filter(t => t.status === 'active').length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-xs text-green-600 font-medium">Total Retention</p>
          <p className="text-2xl font-bold text-green-700">{formatCurrency(treaties.reduce((sum, t) => sum + t.retentionLimit, 0))}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
          <p className="text-xs text-yellow-600 font-medium">Pending</p>
          <p className="text-2xl font-bold text-yellow-700">{treaties.filter(t => t.status === 'pending').length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {treaties.map((treaty) => (
          <div key={treaty.id} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{treaty.name}</h4>
                <p className="text-sm text-gray-500">{treaty.reinsurer}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
                  {treaty.type.replace(/_/g, ' ')}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(treaty.status)}`}>
                  {treaty.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-xs text-gray-500">Retention Limit</p>
                <p className="font-medium text-gray-900">{formatCurrency(treaty.retentionLimit)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Cession %</p>
                <p className="font-medium text-gray-900">{treaty.cessionPercentage > 0 ? `${treaty.cessionPercentage}%` : 'N/A (XOL)'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Effective</p>
                <p className="font-medium text-gray-900">{formatDate(treaty.effectiveDate)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Expiration</p>
                <p className="font-medium text-gray-900">{formatDate(treaty.expirationDate)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
