'use client';

import { useEffect, useState } from 'react';
import type { Claim } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

const claimStatusSteps = ['filed', 'under_investigation', 'in_litigation', 'settled', 'closed'];

const StatusTimeline = ({ currentStatus }: { currentStatus: string }) => {
  const currentIndex = claimStatusSteps.indexOf(currentStatus);
  return (
    <div className="flex items-center gap-1 mt-2">
      {claimStatusSteps.map((step, i) => (
        <div key={step} className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${
            i <= currentIndex ? 'bg-blue-500' : 'bg-gray-200'
          }`}></div>
          {i < claimStatusSteps.length - 1 && (
            <div className={`w-4 h-0.5 ${i < currentIndex ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function ClaimsPanel() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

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

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>)}
      </div>
    </div>
  );

  const totalAmount = claims.reduce((sum, c) => sum + c.amount, 0);
  const totalReserve = claims.reduce((sum, c) => sum + c.reserveAmount, 0);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Claims Overview</h2>
          <p className="text-sm text-gray-500 mt-0.5">{claims.length} active claims across all policies</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          File New Claim
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wide">Total Claims</p>
            <span className="text-lg">📝</span>
          </div>
          <p className="text-2xl font-bold text-blue-700 mt-1">{claims.length}</p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">Total Amount</p>
            <span className="text-lg">💰</span>
          </div>
          <p className="text-2xl font-bold text-amber-700 mt-1">{formatCurrency(totalAmount)}</p>
        </div>
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-orange-600 font-semibold uppercase tracking-wide">Total Reserve</p>
            <span className="text-lg">🏦</span>
          </div>
          <p className="text-2xl font-bold text-orange-700 mt-1">{formatCurrency(totalReserve)}</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 card-hover">
          <div className="flex items-center justify-between">
            <p className="text-xs text-red-600 font-semibold uppercase tracking-wide">In Litigation</p>
            <span className="text-lg">⚖️</span>
          </div>
          <p className="text-2xl font-bold text-red-700 mt-1">{claims.filter(c => c.status === 'in_litigation').length}</p>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Claim #</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Policy</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Claimant</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Type</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Amount</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Reserve</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Filed</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Adjuster</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {claims.map((claim) => (
                <tr key={claim.id} onClick={() => setSelectedClaim(claim)} className={`cursor-pointer transition-all duration-150 ${
                  selectedClaim?.id === claim.id ? 'bg-blue-50 border-l-2 border-l-blue-500' : 'hover:bg-gray-50/80 border-l-2 border-l-transparent'
                }`}>
                  <td className="px-4 py-3 font-mono text-blue-600 text-xs font-medium">{claim.claimNumber}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{claim.policyNumber}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{claim.claimantName}</td>
                  <td className="px-4 py-3"><span className="text-gray-600 text-xs bg-gray-100 px-2 py-0.5 rounded">{claim.type}</span></td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                      {claim.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900">{formatCurrency(claim.amount)}</td>
                  <td className="px-4 py-3 text-right text-gray-500">{formatCurrency(claim.reserveAmount)}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(claim.filedDate)}</td>
                  <td className="px-4 py-3 text-gray-600 text-sm">{claim.assignedAdjuster}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedClaim && (
          <div className="w-80 shrink-0 bg-white border border-gray-200 rounded-xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">Claim Details</h3>
              <button onClick={() => setSelectedClaim(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <span className="font-mono text-blue-600 font-medium">{selectedClaim.claimNumber}</span>
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedClaim.status)}`}>
                  {selectedClaim.status.replace(/_/g, ' ')}
                </span>
                <StatusTimeline currentStatus={selectedClaim.status} />
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Description</p>
                <p className="text-sm text-gray-700">{selectedClaim.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-2.5 text-center">
                  <p className="text-xs text-blue-600">Amount</p>
                  <p className="font-bold text-blue-700">{formatCurrency(selectedClaim.amount)}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-2.5 text-center">
                  <p className="text-xs text-orange-600">Reserve</p>
                  <p className="font-bold text-orange-700">{formatCurrency(selectedClaim.reserveAmount)}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Adjuster</p>
                <p className="font-medium text-gray-900 mt-0.5">{selectedClaim.assignedAdjuster}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Filed Date</p>
                <p className="font-medium text-gray-900 mt-0.5">{formatDate(selectedClaim.filedDate)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
