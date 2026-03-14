'use client';

import { cn } from '@/lib/utils';

interface SidebarProps {
  activePanel: string;
  onPanelChange: (panel: string) => void;
  unreadNotifications: number;
  fraudAlertCount: number;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'policies', label: 'Policy Queue', icon: '📋' },
  { id: 'risk', label: 'Risk Assessment', icon: '⚠️' },
  { id: 'claims', label: 'Claims', icon: '📝' },
  { id: 'documents', label: 'Documents', icon: '📁' },
  { id: 'compliance', label: 'Compliance', icon: '✅' },
  { id: 'pricing', label: 'Pricing Engine', icon: '💰' },
  { id: 'reinsurance', label: 'Reinsurance', icon: '🔄' },
  { id: 'fraud', label: 'Fraud Detection', icon: '🔍' },
  { id: 'customers', label: 'Customer 360', icon: '👥' },
  { id: 'events', label: 'Event Stream', icon: '📡' },
];

export default function Sidebar({ activePanel, onPanelChange, unreadNotifications, fraudAlertCount }: SidebarProps) {
  return (
    <aside className="w-60 bg-slate-900 text-white flex flex-col h-full">
      <div className="p-4 border-b border-slate-700">
        <h1 className="text-lg font-bold text-blue-400">UW Workbench</h1>
        <p className="text-xs text-slate-400 mt-1">Underwriting Platform</p>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPanelChange(item.id)}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left',
              activePanel === item.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            )}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'fraud' && fraudAlertCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {fraudAlertCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button
          onClick={() => onPanelChange('notifications')}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded transition-colors',
            activePanel === 'notifications'
              ? 'bg-blue-600 text-white'
              : 'text-slate-300 hover:bg-slate-800'
          )}
        >
          <span className="text-base">🔔</span>
          <span>Notifications</span>
          {unreadNotifications > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {unreadNotifications}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
