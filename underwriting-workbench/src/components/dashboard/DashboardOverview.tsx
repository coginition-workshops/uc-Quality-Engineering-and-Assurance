'use client';

import { useEffect, useState } from 'react';
import type { DashboardStats } from '@/types';
import { formatCurrency } from '@/lib/utils';

const TrendArrow = ({ direction, value }: { direction: 'up' | 'down' | 'flat'; value: string }) => (
  <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${
    direction === 'up' ? 'text-green-600' : direction === 'down' ? 'text-red-600' : 'text-gray-500'
  }`}>
    {direction === 'up' && (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
    )}
    {direction === 'down' && (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
    )}
    {direction === 'flat' && (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
    )}
    {value}
  </span>
);

const MiniBar = ({ values, colors }: { values: number[]; colors: string[] }) => {
  const total = values.reduce((a, b) => a + b, 0);
  return (
    <div className="flex h-1.5 rounded-full overflow-hidden bg-gray-100 mt-2">
      {values.map((v, i) => (
        <div key={i} className={`${colors[i]} transition-all duration-500`} style={{ width: `${(v / total) * 100}%` }} />
      ))}
    </div>
  );
};

const ComplianceRing = ({ rate }: { rate: number }) => {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (rate / 100) * circumference;
  const color = rate >= 80 ? '#10b981' : rate >= 60 ? '#f59e0b' : '#ef4444';
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" className="transform -rotate-90">
      <circle cx="48" cy="48" r={radius} fill="none" stroke="#f3f4f6" strokeWidth="6" />
      <circle cx="48" cy="48" r={radius} fill="none" stroke={color} strokeWidth="6" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-1000" />
    </svg>
  );
};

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
        <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl h-28 border border-gray-100 shadow-sm"></div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl h-72 border border-gray-100 shadow-sm"></div>
          <div className="bg-white rounded-xl h-72 border border-gray-100 shadow-sm"></div>
          <div className="bg-white rounded-xl h-72 border border-gray-100 shadow-sm"></div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    { label: 'Total Policies', value: stats.totalPolicies, icon: '📋', trend: { direction: 'up' as const, value: '+3 this week' }, color: 'from-blue-500 to-blue-600', lightBg: 'bg-blue-50 border-blue-100' },
    { label: 'Pending Review', value: stats.pendingReview, icon: '⏳', trend: { direction: 'up' as const, value: '+2 today' }, color: 'from-amber-500 to-amber-600', lightBg: 'bg-amber-50 border-amber-100' },
    { label: 'Approved', value: stats.approvedToday, icon: '✅', trend: { direction: 'flat' as const, value: 'no change' }, color: 'from-green-500 to-green-600', lightBg: 'bg-green-50 border-green-100' },
    { label: 'Declined', value: stats.declinedToday, icon: '❌', trend: { direction: 'down' as const, value: '-1 vs avg' }, color: 'from-red-500 to-red-600', lightBg: 'bg-red-50 border-red-100' },
    { label: 'Total Premium', value: formatCurrency(stats.totalPremium), icon: '💰', trend: { direction: 'up' as const, value: '+12%' }, color: 'from-emerald-500 to-emerald-600', lightBg: 'bg-emerald-50 border-emerald-100' },
    { label: 'Avg Risk Score', value: stats.avgRiskScore, icon: '📊', trend: { direction: 'down' as const, value: '-3 pts' }, color: 'from-orange-500 to-orange-600', lightBg: 'bg-orange-50 border-orange-100' },
    { label: 'Open Claims', value: stats.openClaims, icon: '📝', trend: { direction: 'up' as const, value: '+1 new' }, color: 'from-purple-500 to-purple-600', lightBg: 'bg-purple-50 border-purple-100' },
    { label: 'Compliance Rate', value: `${stats.complianceRate}%`, icon: '🛡️', trend: { direction: 'up' as const, value: '+2%' }, color: 'from-teal-500 to-teal-600', lightBg: 'bg-teal-50 border-teal-100' },
    { label: 'Fraud Alerts', value: stats.fraudAlerts, icon: '🚨', trend: { direction: 'up' as const, value: '+1 critical' }, color: 'from-rose-500 to-rose-600', lightBg: 'bg-rose-50 border-rose-100' },
    { label: 'Events Processed', value: stats.eventsProcessed.toLocaleString(), icon: '📡', trend: { direction: 'up' as const, value: '+2.4k/hr' }, color: 'from-indigo-500 to-indigo-600', lightBg: 'bg-indigo-50 border-indigo-100' },
  ];

  const policyStatusData = [
    { status: 'Under Review', count: stats.pendingReview, color: 'bg-amber-500', textColor: 'text-amber-700', pct: 35 },
    { status: 'Approved', count: stats.approvedToday, color: 'bg-green-500', textColor: 'text-green-700', pct: 25 },
    { status: 'Submitted', count: 2, color: 'bg-blue-500', textColor: 'text-blue-700', pct: 20 },
    { status: 'Referred', count: 1, color: 'bg-purple-500', textColor: 'text-purple-700', pct: 10 },
    { status: 'Declined', count: stats.declinedToday, color: 'bg-red-500', textColor: 'text-red-700', pct: 5 },
    { status: 'Pending Info', count: 1, color: 'bg-orange-500', textColor: 'text-orange-700', pct: 5 },
  ];

  const recentActivity = [
    { time: '2 min ago', text: 'New policy submission from Foster Real Estate Group', type: 'policy', icon: '📋', iconBg: 'bg-blue-100' },
    { time: '15 min ago', text: 'Risk assessment completed for TechVentures Inc - Score: 45 (Moderate)', type: 'risk', icon: '⚠️', iconBg: 'bg-amber-100' },
    { time: '32 min ago', text: 'Document AI classified: Building Inspection Report (94% confidence)', type: 'document', icon: '📁', iconBg: 'bg-teal-100' },
    { time: '1 hr ago', text: 'Fraud alert: Critical watchlist match for Sunrise Hospitality', type: 'fraud', icon: '🚨', iconBg: 'bg-red-100' },
    { time: '2 hrs ago', text: 'Compliance deadline approaching for Chang & Associates Law', type: 'compliance', icon: '🛡️', iconBg: 'bg-green-100' },
    { time: '3 hrs ago', text: 'Water damage claim filed by Mitchell Construction - $120,000', type: 'claim', icon: '📝', iconBg: 'bg-purple-100' },
    { time: '4 hrs ago', text: 'Reinsurance treaty RE-QS-001 renewed with Swiss Re', type: 'reinsurance', icon: '🔄', iconBg: 'bg-indigo-100' },
  ];

  const quickActions = [
    { label: 'New Policy', desc: 'Start a new submission', icon: '➕' },
    { label: 'Run Assessment', desc: 'AI risk analysis', icon: '🤖' },
    { label: 'Generate Report', desc: 'Monthly summary', icon: '📊' },
    { label: 'Compliance Check', desc: 'Regulatory scan', icon: '✅' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Real-time underwriting metrics and activity feed</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Live data
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className={`rounded-xl border p-4 ${card.lightBg} card-hover cursor-default`}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{card.label}</p>
              <span className="text-lg">{card.icon}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            <div className="mt-1">
              <TrendArrow direction={card.trend.direction} value={card.trend.value} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <span className="text-xs text-gray-400">Last 4 hours</span>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div className={`w-8 h-8 rounded-lg ${activity.iconBg} flex items-center justify-center text-sm shrink-0`}>
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 leading-snug">{activity.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Policy Status Distribution</h3>
            <span className="text-xs text-gray-400">{stats.totalPolicies} total</span>
          </div>
          <div className="space-y-3">
            {policyStatusData.map((item) => (
              <div key={item.status}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                    <span className="text-sm text-gray-600">{item.status}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{item.count}</span>
                </div>
                <div className="flex-1 bg-gray-100 rounded-full h-2 ml-4">
                  <div className={`${item.color} h-2 rounded-full transition-all duration-700`} style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <MiniBar
            values={policyStatusData.map(d => d.count)}
            colors={policyStatusData.map(d => d.color)}
          />
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Compliance Health</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <ComplianceRing rate={stats.complianceRate} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-900">{stats.complianceRate}%</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-gray-600">3 Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="text-gray-600">1 Non-Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="text-gray-600">1 Pending Review</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button key={action.label} className="flex flex-col items-center gap-1 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors text-center">
                  <span className="text-lg">{action.icon}</span>
                  <span className="text-xs font-medium text-gray-700">{action.label}</span>
                  <span className="text-xs text-gray-400">{action.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
