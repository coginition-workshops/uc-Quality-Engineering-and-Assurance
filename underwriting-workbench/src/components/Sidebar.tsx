"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Shield,
  AlertTriangle,
  DollarSign,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Users,
  BarChart3,
  FileWarning,
  ListChecks,
  Repeat2,
  ShieldAlert,
  UserCircle,
} from "lucide-react";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  notificationCount: number;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "submissions", label: "Submissions", icon: FileText },
  { id: "policy-queue", label: "Policy Queue", icon: ListChecks },
  { id: "claims", label: "Claims", icon: FileWarning },
  { id: "risk-assessment", label: "Risk Assessment", icon: Shield },
  { id: "fraud-detection", label: "Fraud Detection", icon: ShieldAlert },
  { id: "compliance", label: "Compliance", icon: AlertTriangle },
  { id: "reinsurance", label: "Reinsurance", icon: Repeat2 },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "customer-360", label: "Customer 360", icon: UserCircle },
  { id: "event-stream", label: "Event Stream", icon: Activity },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "team", label: "Team", icon: Users },
];

export default function Sidebar({ activeView, onViewChange, notificationCount }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-slate-900 text-white flex flex-col transition-all duration-300 h-full`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        {!collapsed && (
          <div>
            <h1 className="text-lg font-bold text-blue-400">UW Workbench</h1>
            <p className="text-xs text-slate-400">Underwriting Platform</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-2 border-t border-slate-700 space-y-1">
        <button
          onClick={() => onViewChange("notifications")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 relative ${
            activeView === "notifications"
              ? "bg-blue-600 text-white"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Bell size={20} className="shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Notifications</span>}
          {notificationCount > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </button>
        <button
          onClick={() => onViewChange("settings")}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
            activeView === "settings"
              ? "bg-blue-600 text-white"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Settings size={20} className="shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Settings</span>}
        </button>
      </div>
    </aside>
  );
}
