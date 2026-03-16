"use client";

import { StreamEvent } from "@/types";
import { Activity, Pause, Play, Trash2 } from "lucide-react";

interface EventStreamViewProps {
  events: StreamEvent[];
  streamConnected: boolean;
  onToggleStream: () => void;
  onClearEvents: () => void;
}

const eventTypeColors: Record<string, string> = {
  submission_created: "bg-emerald-100 text-emerald-700 border-emerald-200",
  status_changed: "bg-blue-100 text-blue-700 border-blue-200",
  risk_assessed: "bg-violet-100 text-violet-700 border-violet-200",
  document_uploaded: "bg-cyan-100 text-cyan-700 border-cyan-200",
  compliance_updated: "bg-amber-100 text-amber-700 border-amber-200",
  fraud_alert: "bg-red-100 text-red-700 border-red-200",
  pricing_updated: "bg-pink-100 text-pink-700 border-pink-200",
  notification: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function EventStreamView({ events, streamConnected, onToggleStream, onClearEvents }: EventStreamViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Event Stream</h2>
          <p className="text-sm text-slate-500 mt-1">
            Real-time events from Kafka / Azure Event Hubs ({events.length} events received)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onClearEvents}
            className="flex items-center gap-2 px-3 py-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
          >
            <Trash2 size={16} />
            Clear
          </button>
          <button
            onClick={onToggleStream}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              streamConnected
                ? "bg-red-50 text-red-600 hover:bg-red-100"
                : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
            }`}
          >
            {streamConnected ? <Pause size={16} /> : <Play size={16} />}
            {streamConnected ? "Pause Stream" : "Resume Stream"}
          </button>
        </div>
      </div>

      {/* Stream Visualization */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
          <Activity size={20} className={streamConnected ? "text-emerald-500 animate-pulse" : "text-slate-400"} />
          <div>
            <p className="text-sm font-medium text-slate-700">
              Stream Status: {streamConnected ? "Connected" : "Disconnected"}
            </p>
            <p className="text-xs text-slate-400">
              Brokers: kafka-broker-1, kafka-broker-2, eventhub-ns-1, eventhub-ns-2
            </p>
          </div>
        </div>

        {/* Event Cards */}
        <div className="space-y-2 max-h-[600px] overflow-y-auto">
          {events.length === 0 ? (
            <div className="text-center py-12">
              <Activity size={40} className="text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-400">No events received yet. Stream is {streamConnected ? "active" : "paused"}.</p>
            </div>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className={`p-4 rounded-lg border ${eventTypeColors[event.type] || "bg-slate-50 border-slate-200"} transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-white/60 rounded">
                      {event.type}
                    </span>
                    <span className="text-xs opacity-75">Source: {event.source}</span>
                  </div>
                  <span className="text-xs opacity-75">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <pre className="text-xs font-mono opacity-80 whitespace-pre-wrap break-words">
                  {JSON.stringify(event.payload, null, 2)}
                </pre>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Stream Statistics */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(
          events.reduce((acc, e) => {
            acc[e.type] = (acc[e.type] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        ).map(([type, count]) => (
          <div key={type} className="bg-white rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500 capitalize">{type.replace(/_/g, " ")}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
