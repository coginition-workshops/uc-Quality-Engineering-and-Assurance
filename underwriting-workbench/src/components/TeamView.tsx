"use client";

import { Submission } from "@/types";
import { users } from "@/lib/mock-data";
import { User, Mail, Briefcase } from "lucide-react";

interface TeamViewProps {
  submissions: Submission[];
}

export default function TeamView({ submissions }: TeamViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Team</h2>
        <p className="text-sm text-slate-500 mt-1">Underwriting team members and workload</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {users.map((user) => {
          const userSubmissions = submissions.filter((s) => s.assignedTo === user.id);
          const approved = userSubmissions.filter((s) => s.status === "approved").length;
          const pending = userSubmissions.filter((s) => !["approved", "declined"].includes(s.status)).length;

          return (
            <div key={user.id} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{user.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1 capitalize">
                      <Briefcase size={14} />
                      {user.role}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail size={14} />
                      {user.email}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-blue-700">{userSubmissions.length}</p>
                  <p className="text-xs text-blue-500">Assigned</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-amber-700">{pending}</p>
                  <p className="text-xs text-amber-500">Pending</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-emerald-700">{approved}</p>
                  <p className="text-xs text-emerald-500">Approved</p>
                </div>
              </div>

              {userSubmissions.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Active Submissions</p>
                  {userSubmissions.slice(0, 3).map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg text-sm">
                      <span className="text-slate-700 font-medium">{sub.id}</span>
                      <span className="text-xs text-slate-500">{sub.applicantName}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
