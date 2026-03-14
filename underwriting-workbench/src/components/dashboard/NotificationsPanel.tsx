'use client';

import { useEffect, useState } from 'react';
import type { Notification } from '@/types';
import { formatDateTime, getPriorityColor } from '@/lib/utils';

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

  if (loading) return <div className="p-6 text-gray-500">Loading notifications...</div>;

  const unreadCount = notifications.filter(n => !n.read).length;

  const typeIcons: Record<string, string> = {
    policy_update: '📋',
    risk_alert: '⚠️',
    compliance_deadline: '📅',
    claim_filed: '📝',
    document_received: '📁',
    fraud_alert: '🔍',
    system: '⚙️',
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {unreadCount} unread
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={showUnreadOnly}
              onChange={(e) => setShowUnreadOnly(e.target.checked)}
              className="rounded border-gray-300"
            />
            Unread only
          </label>
          <button className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Mark All Read
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white border rounded-lg p-4 transition-colors ${
              !notification.read ? 'border-blue-300 bg-blue-50/30' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl mt-0.5">{typeIcons[notification.type] || '🔔'}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-gray-900 text-sm">{notification.title}</h4>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)}`}>
                      {notification.priority}
                    </span>
                    {!notification.read && (
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{notification.message}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span>{formatDateTime(notification.createdAt)}</span>
                  <span>Channels: {notification.channels.join(', ')}</span>
                  {notification.relatedEntityId && (
                    <span>Ref: {notification.relatedEntityId}</span>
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
