'use client';

import { useEffect, useState, useRef } from 'react';
import type { StreamEvent } from '@/types';
import { formatDateTime } from '@/lib/utils';

export default function EventStreamPanel() {
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const eventSourceRef = useRef<EventSource | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const es = new EventSource('/api/events/stream');
    eventSourceRef.current = es;

    es.onopen = () => setConnected(true);
    es.onmessage = (event) => {
      if (!paused) {
        try {
          const data: StreamEvent = JSON.parse(event.data);
          setEvents(prev => [data, ...prev].slice(0, 100));
        } catch (e) {
          console.error('Failed to parse event:', e);
        }
      }
    };
    es.onerror = () => setConnected(false);

    return () => {
      es.close();
      setConnected(false);
    };
  }, [paused]);

  const filteredEvents = filter === 'all'
    ? events
    : events.filter(e => e.type.startsWith(filter));

  const eventTypeColors: Record<string, string> = {
    'policy': 'bg-blue-100 text-blue-700',
    'risk': 'bg-orange-100 text-orange-700',
    'claim': 'bg-purple-100 text-purple-700',
    'document': 'bg-teal-100 text-teal-700',
    'compliance': 'bg-green-100 text-green-700',
    'pricing': 'bg-yellow-100 text-yellow-700',
    'fraud': 'bg-red-100 text-red-700',
    'notification': 'bg-indigo-100 text-indigo-700',
  };

  const getEventColor = (type: string) => {
    const prefix = type.split('.')[0];
    return eventTypeColors[prefix] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-900">Event Stream Monitor</h2>
          <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full ${
            connected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
            {connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaused(!paused)}
            className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
              paused ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-yellow-500 text-white hover:bg-yellow-600'
            }`}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={() => setEvents([])}
            className="text-xs px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {['all', 'policy', 'risk', 'claim', 'document', 'compliance', 'pricing', 'fraud', 'notification'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors capitalize ${
              filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-gray-900 rounded-lg p-3 mb-3">
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span>Source: kafka://underwriting-events, eventhubs://uw-stream</span>
          <span>|</span>
          <span>Events buffered: {events.length}</span>
          <span>|</span>
          <span>Showing: {filteredEvents.length}</span>
        </div>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto space-y-1 bg-gray-50 rounded-lg p-2 min-h-0">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            {connected ? 'Waiting for events...' : 'Connecting to event stream...'}
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div key={event.id} className="bg-white border border-gray-100 rounded-md p-3 text-sm hover:border-gray-200 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-gray-400">{event.id}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${getEventColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{formatDateTime(event.timestamp)}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="font-mono">{event.source}</span>
                <span>|</span>
                <span>Partition: {event.metadata.partition}</span>
                <span>|</span>
                <span>Offset: {event.metadata.offset}</span>
              </div>
              <div className="mt-1 text-xs text-gray-600 font-mono bg-gray-50 rounded p-1.5 overflow-x-auto">
                {JSON.stringify(event.data, null, 0).substring(0, 200)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
