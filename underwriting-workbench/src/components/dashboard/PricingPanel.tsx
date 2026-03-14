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

  if (loading) return <div className="p-6 text-gray-500">Loading pricing data...</div>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Pricing Engine</h2>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Calculate New Quote
        </button>
      </div>

      <div className="space-y-6">
        {quotes.map((quote) => (
          <div key={quote.id} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Quote: {quote.id}</h3>
                <p className="text-sm text-gray-500">Policy: {quote.policyId}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">{formatCurrency(quote.totalPremium)}</p>
                <p className="text-xs text-gray-500">Total Premium (incl. taxes)</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-500">Base Premium</p>
                <p className="text-lg font-bold text-gray-700">{formatCurrency(quote.basePremium)}</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <p className="text-xs text-green-600">Adjusted Premium</p>
                <p className="text-lg font-bold text-green-700">{formatCurrency(quote.adjustedPremium)}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <p className="text-xs text-blue-600">Taxes & Fees</p>
                <p className="text-lg font-bold text-blue-700">{formatCurrency(quote.taxes)}</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-3 text-center">
                <p className="text-xs text-yellow-600">Valid Until</p>
                <p className="text-lg font-bold text-yellow-700">{formatDate(quote.validUntil)}</p>
              </div>
            </div>

            {quote.discounts.length > 0 && (
              <div className="mb-3">
                <p className="text-sm font-medium text-gray-700 mb-2">Discounts Applied</p>
                <div className="space-y-1">
                  {quote.discounts.map((d, i) => (
                    <div key={i} className="flex items-center justify-between text-sm bg-green-50 rounded px-3 py-1.5">
                      <span className="text-green-700">{d.name} ({d.value}%)</span>
                      <span className="font-medium text-green-600">{formatCurrency(d.appliedAmount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {quote.surcharges.length > 0 && (
              <div className="mb-3">
                <p className="text-sm font-medium text-gray-700 mb-2">Surcharges</p>
                <div className="space-y-1">
                  {quote.surcharges.map((s, i) => (
                    <div key={i} className="flex items-center justify-between text-sm bg-red-50 rounded px-3 py-1.5">
                      <span className="text-red-700">{s.name} ({s.value}%)</span>
                      <span className="font-medium text-red-600">+{formatCurrency(s.appliedAmount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-xs text-gray-400 mt-2">
              Calculated: {formatDateTime(quote.calculatedAt)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
