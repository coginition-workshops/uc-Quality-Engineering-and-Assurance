'use client';

import { cn } from '@/lib/utils';

interface SidebarProps {
  activePanel: string;
  onPanelChange: (panel: string) => void;
  unreadNotifications: number;
  fraudAlertCount: number;
}

const navSections = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    ],
  },
  {
    title: 'Underwriting',
    items: [
      { id: 'policies', label: 'Policy Queue', icon: '📋' },
      { id: 'risk', label: 'Risk Assessment', icon: '⚠️' },
      { id: 'pricing', label: 'Pricing Engine', icon: '💰' },
      { id: 'reinsurance', label: 'Reinsurance', icon: '🔄' },
    ],
  },
  {
    title: 'Operations',
    items: [
      { id: 'claims', label: 'Claims', icon: '📝' },
      { id: 'documents', label: 'Documents', icon: '📁' },
      { id: 'compliance', label: 'Compliance', icon: '✅' },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { id: 'fraud', label: 'Fraud Detection', icon: '🔍' },
      { id: 'customers', label: 'Customer 360', icon: '👥' },
      { id: 'events', label: 'Event Stream', icon: '📡' },
    ],
  },
];

export default function Sidebar({ activePanel, onPanelChange, unreadNotifications, fraudAlertCount }: SidebarProps) {
  return (
    <aside className="w-60 bg-slate-900 text-white flex flex-col h-full">
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-white">UW Workbench</h1>
            <p className="text-xs text-slate-400 leading-none">Underwriting Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-3 overflow-y-auto custom-scrollbar">
        {navSections.map((section) => (
          <div key={section.title} className="mb-1">
            <p className="px-4 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">{section.title}</p>
            {section.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onPanelChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 text-sm transition-all duration-150 text-left relative',
                  activePanel === item.id
                    ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-600/20'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                )}
              >
                {activePanel === item.id && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-300 rounded-r"></span>
                )}
                <span className="text-base w-5 text-center">{item.icon}</span>
                <span className="flex-1">{item.label}</span>
                {item.id === 'fraud' && fraudAlertCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium animate-pulse">
                    {fraudAlertCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-700/50">
        <button
          onClick={() => onPanelChange('notifications')}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-all duration-150',
            activePanel === 'notifications'
              ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
          )}
        >
          <span className="text-base">🔔</span>
          <span>Notifications</span>
          {unreadNotifications > 0 && (
            <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
              {unreadNotifications}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
