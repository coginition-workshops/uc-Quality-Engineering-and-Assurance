'use client';

import { useEffect, useState } from 'react';
import type { DashboardStats } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [policiesRes, claimsRes, complianceRes, fraudRes, notificationsRes] = await Promise.all([
          fetch('/api/policies'),
          fetch('/api/claims'),
          fetch('/api/compliance'),
          fetch('/api/fraud-detection'),
          fetch('/api/notifications'),
        ]);

        const [policies, claims, compliance, fraud, notifications] = await Promise.all([
          policiesRes.json(),
          claimsRes.json(),
          complianceRes.json(),
          fraudRes.json(),
          notificationsRes.json(),
        ]);

        setStats({
          totalPolicies: policies.total || 0,
          pendingReview: policies.data?.filter((p: { status: string }) => p.status === 'submitted' || p.status === 'under_review').length || 0,
          approvedToday: policies.data?.filter((p: { status: string }) => p.status === 'approved').length || 0,
          declinedToday: policies.data?.filter((p: { status: string }) => p.status === 'declined').length || 0,
          totalPremium: policies.data?.reduce((sum: number, p: { premium: number }) => sum + p.premium, 0) || 0,
          avgRiskScore: 54,
          openClaims: claims.data?.filter((c: { status: string }) => c.status !== 'closed').length || 0,
          complianceRate: compliance.complianceRate || 0,
          fraudAlerts: fraud.total || 0,
          eventsProcessed: 45230,
        });
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="p-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-lg h-24"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    { label: 'Total Policies', value: stats.totalPolicies, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { label: 'Pending Review', value: stats.pendingReview, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { label: 'Approved Today', value: stats.approvedToday, color: 'bg-green-50 text-green-700 border-green-200' },
    { label: 'Declined Today', value: stats.declinedToday, color: 'bg-red-50 text-red-700 border-red-200' },
    { label: 'Total Premium', value: formatCurrency(stats.totalPremium), color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { label: 'Avg Risk Score', value: stats.avgRiskScore, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { label: 'Open Claims', value: stats.openClaims, color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { label: 'Compliance Rate', value: `${stats.complianceRate}%`, color: 'bg-teal-50 text-teal-700 border-teal-200' },
    { label: 'Fraud Alerts', value: stats.fraudAlerts, color: 'bg-red-50 text-red-700 border-red-200' },
    { label: 'Events Processed', value: stats.eventsProcessed.toLocaleString(), color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className={`rounded-lg border p-4 ${card.color}`}>
            <p className="text-xs font-medium opacity-75">{card.label}</p>
            <p className="text-2xl font-bold mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { time: '2 min ago', text: 'New policy submission from Foster Real Estate Group', type: 'policy' },
              { time: '15 min ago', text: 'Risk assessment completed for TechVentures Inc', type: 'risk' },
              { time: '1 hr ago', text: 'Fraud alert: Critical watchlist match for Sunrise Hospitality', type: 'fraud' },
              { time: '2 hrs ago', text: 'Compliance deadline approaching for Chang & Associates', type: 'compliance' },
              { time: '3 hrs ago', text: 'Water damage claim filed by Mitchell Construction', type: 'claim' },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="text-xs text-gray-400 w-16 shrink-0 mt-0.5">{activity.time}</span>
                <span className="text-gray-700">{activity.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-3">Policy Status Distribution</h3>
          <div className="space-y-3">
            {[
              { status: 'Under Review', count: stats.pendingReview, color: 'bg-yellow-500', pct: 35 },
              { status: 'Approved', count: stats.approvedToday, color: 'bg-green-500', pct: 25 },
              { status: 'Submitted', count: 2, color: 'bg-blue-500', pct: 20 },
              { status: 'Referred', count: 1, color: 'bg-purple-500', pct: 10 },
              { status: 'Declined', count: stats.declinedToday, color: 'bg-red-500', pct: 5 },
              { status: 'Pending Info', count: 1, color: 'bg-orange-500', pct: 5 },
            ].map((item) => (
              <div key={item.status} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-28">{item.status}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }}></div>
                </div>
                <span className="text-sm font-medium text-gray-700 w-8 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
