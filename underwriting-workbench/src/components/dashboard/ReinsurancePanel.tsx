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

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-56 mb-4"></div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>)}
      </div>
      <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-xl"></div>)}</div>
    </div>
  );

  const totalRetention = treaties.reduce((sum, t) => sum + t.retentionLimit, 0);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reinsurance Treaties</h2>
          <p className="text-sm text-gray-500 mt-0.5">{treaties.length} treaties with total retention of {formatCurrency(totalRetention)}</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Request Placement
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Active Treaties</p>
            <span className="text-lg">🔄</span>
          </div>
          <p className="text-3xl font-bold text-blue-700 mt-2">{treaties.filter(t => t.status === 'active').length}</p>
          <p className="text-xs text-blue-500 mt-1">Currently in force</p>
        </div>
        <div className="bg-green-50 border border-green-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-green-600 font-semibold uppercase tracking-wide">Total Retention</p>
            <span className="text-lg">🏦</span>
          </div>
          <p className="text-2xl font-bold text-green-700 mt-2">{formatCurrency(totalRetention)}</p>
          <p className="text-xs text-green-500 mt-1">Across all treaties</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">Pending</p>
            <span className="text-lg">⏳</span>
          </div>
          <p className="text-3xl font-bold text-amber-700 mt-2">{treaties.filter(t => t.status === 'pending').length}</p>
          <p className="text-xs text-amber-500 mt-1">Awaiting placement</p>
        </div>
      </div>

      <div className="space-y-4">
        {treaties.map((treaty) => (
          <div key={treaty.id} className={`bg-white border rounded-xl p-5 transition-all duration-150 hover:shadow-sm ${
            treaty.status === 'active' ? 'border-gray-200 border-l-4 border-l-green-500' :
            treaty.status === 'pending' ? 'border-gray-200 border-l-4 border-l-amber-500' :
            'border-gray-200 border-l-4 border-l-gray-300'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-bold text-gray-900 text-lg">{treaty.name}</h4>
                <p className="text-sm text-gray-500 mt-0.5">{treaty.reinsurer}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 capitalize font-medium">
                  {treaty.type.replace(/_/g, ' ')}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(treaty.status)}`}>
                  {treaty.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 text-sm">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Retention Limit</p>
                <p className="font-bold text-gray-900 mt-1">{formatCurrency(treaty.retentionLimit)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Cession %</p>
                <p className="font-bold text-gray-900 mt-1">{treaty.cessionPercentage > 0 ? `${treaty.cessionPercentage}%` : 'N/A (XOL)'}</p>
                {treaty.cessionPercentage > 0 && (
                  <div className="mt-1.5 bg-gray-200 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${treaty.cessionPercentage}%` }}></div>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Effective</p>
                <p className="font-bold text-gray-900 mt-1">{formatDate(treaty.effectiveDate)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Expiration</p>
                <p className="font-bold text-gray-900 mt-1">{formatDate(treaty.expirationDate)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
