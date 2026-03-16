"use client";

import { Bell, Search, User, Wifi, WifiOff } from "lucide-react";
import { currentUser } from "@/lib/mock-data";

interface HeaderProps {
  streamConnected: boolean;
  eventCount: number;
  onSearch: (query: string) => void;
}

export default function Header({ streamConnected, eventCount, onSearch }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search submissions, applicants..."
            className="w-80 pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Stream Status */}
        <div className="flex items-center gap-2">
          {streamConnected ? (
            <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
              <Wifi size={14} />
              <span className="text-xs font-medium">Stream Active</span>
              <span className="text-xs bg-emerald-200 text-emerald-800 px-1.5 rounded-full">{eventCount}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1.5 rounded-full">
              <WifiOff size={14} />
              <span className="text-xs font-medium">Disconnected</span>
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-700">{currentUser.name}</p>
            <p className="text-xs text-slate-400 capitalize">{currentUser.role}</p>
          </div>
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
            <User size={18} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}
