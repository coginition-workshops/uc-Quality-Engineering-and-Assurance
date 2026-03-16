"use client";

import { Notification } from "@/types";
import { Bell, AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react";

interface NotificationsViewProps {
  notifications: Notification[];
}

const iconMap = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: XCircle,
};

const colorMap = {
  info: "bg-blue-50 text-blue-600 border-blue-200",
  warning: "bg-amber-50 text-amber-600 border-amber-200",
  success: "bg-emerald-50 text-emerald-600 border-emerald-200",
  error: "bg-red-50 text-red-600 border-red-200",
};

export default function NotificationsView({ notifications }: NotificationsViewProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Notifications</h2>
        <p className="text-sm text-slate-500 mt-1">
          {notifications.filter((n) => !n.read).length} unread notifications
        </p>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <Bell size={40} className="text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-400">No notifications</p>
          </div>
        ) : (
          notifications.map((notif) => {
            const Icon = iconMap[notif.type];
            return (
              <div
                key={notif.id}
                className={`flex items-start gap-4 p-4 rounded-xl border ${colorMap[notif.type]} ${
                  !notif.read ? "ring-2 ring-offset-1 ring-blue-300" : ""
                }`}
              >
                <Icon size={20} className="shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">{notif.title}</h4>
                    <span className="text-xs opacity-75">{new Date(notif.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="text-sm opacity-80 mt-1">{notif.message}</p>
                  {notif.submissionId && (
                    <span className="inline-block mt-2 text-xs font-mono opacity-60">{notif.submissionId}</span>
                  )}
                </div>
                {!notif.read && <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0 mt-2" />}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
