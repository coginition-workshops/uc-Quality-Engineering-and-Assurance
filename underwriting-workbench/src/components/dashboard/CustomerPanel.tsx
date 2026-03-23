'use client';

import { useEffect, useState } from 'react';
import type { Customer } from '@/types';
import { formatCurrency } from '@/lib/utils';

const CreditScoreGauge = ({ score }: { score: number }) => {
  const normalized = Math.min(Math.max((score - 300) / 550, 0), 1);
  const color = score >= 750 ? '#10b981' : score >= 650 ? '#3b82f6' : score >= 550 ? '#f59e0b' : '#ef4444';
  return (
    <div className="relative">
      <svg width="80" height="44" viewBox="0 0 80 44" className="transform -rotate-0">
        <path d="M 6 40 A 34 34 0 0 1 74 40" fill="none" stroke="#f3f4f6" strokeWidth="5" strokeLinecap="round" />
        <path d="M 6 40 A 34 34 0 0 1 74 40" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={`${normalized * 107} 107`} />
      </svg>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <span className="text-lg font-bold" style={{ color }}>{score}</span>
      </div>
    </div>
  );
};

export default function CustomerPanel() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const url = searchTerm ? `/api/customer?search=${encodeURIComponent(searchTerm)}` : '/api/customer';
        const res = await fetch(url);
        const data = await res.json();
        setCustomers(data.data || []);
      } catch (error) {
        console.error('Failed to fetch customers:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchCustomers();
  }, [searchTerm]);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="h-10 bg-gray-100 rounded-lg mb-4"></div>
      <div className="grid grid-cols-2 gap-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 bg-gray-100 rounded-xl"></div>)}</div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customer 360</h2>
          <p className="text-sm text-gray-500 mt-0.5">Complete customer view with {customers.length} profiles</p>
        </div>
      </div>

      <div className="mb-5 relative">
        <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search customers by name, company, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 focus:bg-white transition-colors"
        />
      </div>

      <div className="flex gap-6">
        <div className="flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {customers.map((customer) => (
              <button
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className={`text-left bg-white border rounded-xl p-4 transition-all duration-150 ${
                  selectedCustomer?.id === customer.id
                    ? 'border-blue-500 ring-1 ring-blue-200 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                    customer.segment === 'enterprise' ? 'bg-gradient-to-br from-purple-500 to-indigo-600' :
                    customer.segment === 'mid_market' ? 'bg-gradient-to-br from-blue-500 to-cyan-600' :
                    'bg-gradient-to-br from-gray-400 to-gray-500'
                  }`}>
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900 truncate">{customer.name}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium shrink-0 ml-2 ${
                        customer.segment === 'enterprise' ? 'bg-purple-100 text-purple-700' :
                        customer.segment === 'mid_market' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {customer.segment.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{customer.company}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    {customer.totalPolicies} policies
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                    {formatCurrency(customer.totalPremium)}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                    {customer.claimsHistory} claims
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedCustomer && (
          <div className="w-80 shrink-0 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-5 text-white">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold">Customer Profile</h3>
                <button onClick={() => setSelectedCustomer(null)} className="text-white/70 hover:text-white">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
                  {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-lg">{selectedCustomer.name}</p>
                  <p className="text-sm text-white/80">{selectedCustomer.company}</p>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Email</p>
                  <p className="text-sm text-blue-600 mt-0.5 truncate">{selectedCustomer.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Phone</p>
                  <p className="text-sm text-gray-900 mt-0.5">{selectedCustomer.phone}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Address</p>
                <p className="text-sm text-gray-900 mt-0.5">{selectedCustomer.address}</p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Portfolio Summary</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
                    <p className="text-xl font-bold text-blue-700">{selectedCustomer.totalPolicies}</p>
                    <p className="text-xs text-blue-600 font-medium">Policies</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3 text-center border border-green-100">
                    <p className="text-lg font-bold text-green-700">{formatCurrency(selectedCustomer.totalPremium)}</p>
                    <p className="text-xs text-green-600 font-medium">Premium</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-3 text-center border border-orange-100">
                    <p className="text-xl font-bold text-orange-700">{selectedCustomer.claimsHistory}</p>
                    <p className="text-xs text-orange-600 font-medium">Claims</p>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-3 text-center border border-purple-100">
                    <CreditScoreGauge score={selectedCustomer.creditScore} />
                    <p className="text-xs text-purple-600 font-medium">Credit Score</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-400 pt-2 border-t border-gray-100">
                Customer since {new Date(selectedCustomer.customerSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
