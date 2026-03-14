'use client';

import type { UserRole } from '@/types';

interface HeaderProps {
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  userName: string;
}

export default function Header({ userRole, onRoleChange, userName }: HeaderProps) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-medium text-gray-500">
          Logged in as: <span className="text-gray-900 font-semibold">{userName}</span>
        </h2>
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-0.5">
          <button
            onClick={() => onRoleChange('underwriter')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              userRole === 'underwriter'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Underwriter
          </button>
          <button
            onClick={() => onRoleChange('assistant')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              userRole === 'assistant'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Assistant
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs text-gray-500">Event Stream: Connected</span>
        </div>
        <div className="text-xs text-gray-400">
          {new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
        </div>
      </div>
    </header>
  );
}
