'use client';

import { useEffect, useState } from 'react';
import type { PricingQuote } from '@/types';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';

export default function PricingPanel() {
  const [quotes, setQuotes] = useState<PricingQuote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPricing() {
      try {
        const res = await fetch('/api/pricing');
        const data = await res.json();
        setQuotes(data.data || []);
      } catch (error) {
        console.error('Failed to fetch pricing:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPricing();
  }, []);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="space-y-6">{Array.from({ length: 2 }).map((_, i) => <div key={i} className="h-64 bg-gray-100 rounded-xl"></div>)}</div>
    </div>
  );

  const totalPremium = quotes.reduce((sum, q) => sum + q.totalPremium, 0);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Pricing Engine</h2>
          <p className="text-sm text-gray-500 mt-0.5">{quotes.length} active quotes totaling {formatCurrency(totalPremium)}</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          Calculate New Quote
        </button>
      </div>

      <div className="space-y-6">
        {quotes.map((quote) => (
          <div key={quote.id} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Quote: {quote.id}</h3>
                <p className="text-sm text-gray-500">Policy: {quote.policyId}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-600">{formatCurrency(quote.totalPremium)}</p>
                <p className="text-xs text-gray-500 mt-0.5">Total Premium (incl. taxes)</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-5">
              <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                <p className="text-xs text-gray-500 font-medium">Base Premium</p>
                <p className="text-xl font-bold text-gray-700 mt-1">{formatCurrency(quote.basePremium)}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center border border-green-100">
                <p className="text-xs text-green-600 font-medium">Adjusted Premium</p>
                <p className="text-xl font-bold text-green-700 mt-1">{formatCurrency(quote.adjustedPremium)}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
                <p className="text-xs text-blue-600 font-medium">Taxes & Fees</p>
                <p className="text-xl font-bold text-blue-700 mt-1">{formatCurrency(quote.taxes)}</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 text-center border border-amber-100">
                <p className="text-xs text-amber-600 font-medium">Valid Until</p>
                <p className="text-xl font-bold text-amber-700 mt-1">{formatDate(quote.validUntil)}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Premium Breakdown</p>
              <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
                <div className="bg-gray-400" style={{ width: `${(quote.basePremium / quote.totalPremium) * 100}%` }} title="Base"></div>
                <div className="bg-blue-400" style={{ width: `${(quote.taxes / quote.totalPremium) * 100}%` }} title="Taxes"></div>
                {quote.surcharges.length > 0 && (
                  <div className="bg-red-400" style={{ width: `${(quote.surcharges.reduce((s, x) => s + x.appliedAmount, 0) / quote.totalPremium) * 100}%` }} title="Surcharges"></div>
                )}
              </div>
              <div className="flex items-center gap-4 mt-1.5 text-xs text-gray-500">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gray-400"></span>Base</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400"></span>Taxes</span>
                {quote.surcharges.length > 0 && <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400"></span>Surcharges</span>}
                {quote.discounts.length > 0 && <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400"></span>Discounts</span>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {quote.discounts.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    Discounts Applied
                  </p>
                  <div className="space-y-1.5">
                    {quote.discounts.map((d, i) => (
                      <div key={i} className="flex items-center justify-between text-sm bg-green-50 rounded-lg px-3 py-2 border border-green-100">
                        <span className="text-green-700">{d.name} <span className="text-green-500">({d.value}%)</span></span>
                        <span className="font-semibold text-green-600">-{formatCurrency(d.appliedAmount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {quote.surcharges.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Surcharges
                  </p>
                  <div className="space-y-1.5">
                    {quote.surcharges.map((s, i) => (
                      <div key={i} className="flex items-center justify-between text-sm bg-red-50 rounded-lg px-3 py-2 border border-red-100">
                        <span className="text-red-700">{s.name} <span className="text-red-500">({s.value}%)</span></span>
                        <span className="font-semibold text-red-600">+{formatCurrency(s.appliedAmount)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="text-xs text-gray-400 mt-4 pt-3 border-t border-gray-100">
              Calculated: {formatDateTime(quote.calculatedAt)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
