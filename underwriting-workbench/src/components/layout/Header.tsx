'use client';

import { useState } from 'react';
import type { UserRole } from '@/types';

interface HeaderProps {
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  userName: string;
}

export default function Header({ userRole, onRoleChange, userName }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-900 leading-tight">{userName}</h2>
            <p className="text-xs text-gray-500 capitalize">{userRole}</p>
          </div>
        </div>
        <div className="h-6 w-px bg-gray-200"></div>
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => onRoleChange('underwriter')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
              userRole === 'underwriter'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
            }`}
          >
            Underwriter
          </button>
          <button
            onClick={() => onRoleChange('assistant')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
              userRole === 'assistant'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
            }`}
          >
            Assistant
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search policies, claims..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-56 pl-9 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>
        <div className="h-6 w-px bg-gray-200"></div>
        <div className="flex items-center gap-2 bg-green-50 px-2.5 py-1 rounded-full">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-medium text-green-700">Event Stream: Connected</span>
        </div>
        <div className="text-xs text-gray-400 font-medium">
          {new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
        </div>
      </div>
    </header>
  );
}
