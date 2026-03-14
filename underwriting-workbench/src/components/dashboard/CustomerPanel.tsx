'use client';

import { useEffect, useState } from 'react';
import type { Customer } from '@/types';
import { formatCurrency } from '@/lib/utils';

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

  if (loading) return <div className="p-6 text-gray-500">Loading customer data...</div>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Customer 360</h2>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search customers by name, company, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="flex gap-6">
        <div className="flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {customers.map((customer) => (
              <button
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className={`text-left bg-white border rounded-lg p-4 transition-colors ${
                  selectedCustomer?.id === customer.id ? 'border-blue-500 ring-1 ring-blue-200' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{customer.name}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                    customer.segment === 'enterprise' ? 'bg-purple-100 text-purple-700' :
                    customer.segment === 'mid_market' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {customer.segment.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{customer.company}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  <span>{customer.totalPolicies} policies</span>
                  <span>{formatCurrency(customer.totalPremium)} premium</span>
                  <span>{customer.claimsHistory} claims</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedCustomer && (
          <div className="w-80 shrink-0 bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Customer Profile</h3>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-medium text-gray-900">{selectedCustomer.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Company</p>
                <p className="font-medium text-gray-900">{selectedCustomer.company}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm text-blue-600">{selectedCustomer.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm text-gray-900">{selectedCustomer.phone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm text-gray-900">{selectedCustomer.address}</p>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <p className="text-xs font-medium text-gray-600 mb-2">Portfolio Summary</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-blue-700">{selectedCustomer.totalPolicies}</p>
                    <p className="text-xs text-blue-600">Policies</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-green-700">{formatCurrency(selectedCustomer.totalPremium)}</p>
                    <p className="text-xs text-green-600">Premium</p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-orange-700">{selectedCustomer.claimsHistory}</p>
                    <p className="text-xs text-orange-600">Claims</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-2 text-center">
                    <p className="text-lg font-bold text-purple-700">{selectedCustomer.creditScore}</p>
                    <p className="text-xs text-purple-600">Credit Score</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-400">
                Customer since {new Date(selectedCustomer.customerSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
