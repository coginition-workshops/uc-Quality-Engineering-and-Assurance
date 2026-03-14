'use client';

import { useEffect, useState } from 'react';
import type { Claim } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export default function ClaimsPanel() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchClaims() {
      try {
        const res = await fetch('/api/claims');
        const data = await res.json();
        setClaims(data.data || []);
      } catch (error) {
        console.error('Failed to fetch claims:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchClaims();
  }, []);

  if (loading) return <div className="p-6 text-gray-500">Loading claims...</div>;

  const totalAmount = claims.reduce((sum, c) => sum + c.amount, 0);
  const totalReserve = claims.reduce((sum, c) => sum + c.reserveAmount, 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Claims Overview</h2>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-xs text-blue-600 font-medium">Total Claims</p>
          <p className="text-2xl font-bold text-blue-700">{claims.length}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-xs text-yellow-600 font-medium">Total Amount</p>
          <p className="text-2xl font-bold text-yellow-700">{formatCurrency(totalAmount)}</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <p className="text-xs text-orange-600 font-medium">Total Reserve</p>
          <p className="text-2xl font-bold text-orange-700">{formatCurrency(totalReserve)}</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-xs text-red-600 font-medium">In Litigation</p>
          <p className="text-2xl font-bold text-red-700">{claims.filter(c => c.status === 'in_litigation').length}</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-gray-600">Claim #</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Policy</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Claimant</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Type</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Amount</th>
              <th className="text-right px-4 py-3 font-medium text-gray-600">Reserve</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Filed</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Adjuster</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-blue-600">{claim.claimNumber}</td>
                <td className="px-4 py-3 font-mono text-xs text-gray-600">{claim.policyNumber}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{claim.claimantName}</td>
                <td className="px-4 py-3 text-gray-600">{claim.type}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                    {claim.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(claim.amount)}</td>
                <td className="px-4 py-3 text-right text-gray-500">{formatCurrency(claim.reserveAmount)}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(claim.filedDate)}</td>
                <td className="px-4 py-3 text-gray-600">{claim.assignedAdjuster}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 space-y-3">
        <h3 className="font-semibold text-gray-900">Claim Details</h3>
        {claims.map((claim) => (
          <div key={claim.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">{claim.claimNumber} - {claim.type}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                {claim.status.replace(/_/g, ' ')}
              </span>
            </div>
            <p className="text-sm text-gray-600">{claim.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
