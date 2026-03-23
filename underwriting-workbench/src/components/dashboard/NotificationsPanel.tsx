'use client';

import { useEffect, useState } from 'react';
import type { Notification } from '@/types';
import { formatDateTime, getPriorityColor } from '@/lib/utils';

const typeIcons: Record<string, string> = {
  policy_update: '📋',
  risk_alert: '⚠️',
  compliance_deadline: '📅',
  claim_filed: '📝',
  document_received: '📁',
  fraud_alert: '🔍',
  system: '⚙️',
};

const channelIcons: Record<string, string> = {
  email: '✉️',
  sms: '📱',
  in_app: '🔔',
  slack: '💬',
};

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  useEffect(() => {
    async function fetchNotifications() {
      try {
        const url = showUnreadOnly ? '/api/notifications?unread=true' : '/api/notifications';
        const res = await fetch(url);
        const data = await res.json();
        setNotifications(data.data || []);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchNotifications();
  }, [showUnreadOnly]);

  if (loading) return (
    <div className="p-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
      <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-xl"></div>)}</div>
    </div>
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
            <p className="text-sm text-gray-500 mt-0.5">{notifications.length} notifications, {unreadCount} unread</p>
          </div>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-semibold animate-pulse">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <input
              type="checkbox"
              checked={showUnreadOnly}
              onChange={(e) => setShowUnreadOnly(e.target.checked)}
              className="rounded border-gray-300"
            />
            Unread only
          </label>
          <button className="text-xs px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Mark All Read
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white border rounded-xl p-4 transition-all duration-150 hover:shadow-sm ${
              !notification.read
                ? 'border-blue-300 bg-blue-50/30 border-l-4 border-l-blue-500'
                : 'border-gray-200 border-l-4 border-l-transparent'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                !notification.read ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                {typeIcons[notification.type] || '🔔'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-semibold text-sm ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>{notification.title}</h4>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                      {notification.priority}
                    </span>
                    {!notification.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                    )}
                  </div>
                </div>
                <p className={`text-sm ${!notification.read ? 'text-gray-700' : 'text-gray-500'}`}>{notification.message}</p>
                <div className="flex items-center gap-3 mt-2.5">
                  <span className="text-xs text-gray-400">{formatDateTime(notification.createdAt)}</span>
                  <div className="flex items-center gap-1.5">
                    {notification.channels.map((ch) => (
                      <span key={ch} className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded flex items-center gap-0.5" title={ch}>
                        {channelIcons[ch] || '📨'} {ch.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                  {notification.relatedEntityId && (
                    <span className="text-xs text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded font-mono">Ref: {notification.relatedEntityId}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
