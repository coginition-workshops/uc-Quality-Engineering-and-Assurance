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
    'policy': 'bg-blue-100 text-blue-700 border-blue-200',
    'risk': 'bg-orange-100 text-orange-700 border-orange-200',
    'claim': 'bg-purple-100 text-purple-700 border-purple-200',
    'document': 'bg-teal-100 text-teal-700 border-teal-200',
    'compliance': 'bg-green-100 text-green-700 border-green-200',
    'pricing': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'fraud': 'bg-red-100 text-red-700 border-red-200',
    'notification': 'bg-indigo-100 text-indigo-700 border-indigo-200',
  };

  const getEventColor = (type: string) => {
    const prefix = type.split('.')[0];
    return eventTypeColors[prefix] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Event Stream Monitor</h2>
            <p className="text-sm text-gray-500 mt-0.5">Real-time event processing from Kafka & Event Hubs</p>
          </div>
          <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${
            connected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
            {connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaused(!paused)}
            className={`text-xs px-4 py-2 rounded-lg transition-colors font-medium flex items-center gap-1.5 ${
              paused ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            {paused ? (
              <><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Resume</>
            ) : (
              <><svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg> Pause</>
            )}
          </button>
          <button
            onClick={() => setEvents([])}
            className="text-xs px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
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
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-150 capitalize ${
              filter === f ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-gray-900 rounded-xl p-3 mb-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              kafka://underwriting-events
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              eventhubs://uw-stream
            </span>
          </div>
          <div className="flex items-center gap-4 text-gray-500">
            <span>Buffered: <span className="text-gray-300 font-medium">{events.length}</span></span>
            <span>Showing: <span className="text-gray-300 font-medium">{filteredEvents.length}</span></span>
          </div>
        </div>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto space-y-1.5 bg-gray-50 rounded-xl p-3 min-h-0 custom-scrollbar">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            <p className="text-sm font-medium">{connected ? 'Waiting for events...' : 'Connecting to event stream...'}</p>
            <p className="text-xs mt-1">{connected ? 'Events will appear here in real-time' : 'Establishing SSE connection'}</p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div key={event.id} className="bg-white border border-gray-100 rounded-lg p-3 text-sm hover:border-gray-200 hover:shadow-sm transition-all duration-150">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-gray-400">{event.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getEventColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{formatDateTime(event.timestamp)}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded">{event.source}</span>
                <span className="text-gray-300">|</span>
                <span>Partition: {event.metadata.partition}</span>
                <span className="text-gray-300">|</span>
                <span>Offset: {event.metadata.offset}</span>
              </div>
              <div className="mt-2 text-xs text-gray-600 font-mono bg-gray-900 text-gray-300 rounded-lg p-2 overflow-x-auto">
                {JSON.stringify(event.data, null, 0).substring(0, 200)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
