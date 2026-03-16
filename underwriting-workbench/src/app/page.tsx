"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Submission, StreamEvent } from "@/types";
import { mockSubmissions, mockNotifications, mockMetrics } from "@/lib/mock-data";
import {
  mockClaims, mockClaimsSummary,
  mockPolicyQueue, mockPolicyQueueSummary,
  mockReinsuranceTreaties, mockReinsuranceSummary,
  mockFraudCases, mockFraudSummary,
  mockCustomers,
} from "@/lib/mock-data-extended";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DashboardView from "@/components/DashboardView";
import SubmissionsView from "@/components/SubmissionsView";
import SubmissionDetail from "@/components/SubmissionDetail";
import EventStreamView from "@/components/EventStreamView";
import AnalyticsView from "@/components/AnalyticsView";
import TeamView from "@/components/TeamView";
import NotificationsView from "@/components/NotificationsView";
import SettingsView from "@/components/SettingsView";
import ClaimsManagementView from "@/components/ClaimsManagementView";
import PolicyQueueView from "@/components/PolicyQueueView";
import ReinsuranceView from "@/components/ReinsuranceView";
import FraudDetectionView from "@/components/FraudDetectionView";
import Customer360View from "@/components/Customer360View";

export default function Home() {
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [streamConnected, setStreamConnected] = useState(false);
  const [events, setEvents] = useState<StreamEvent[]>([]);
  const [streamPaused, setStreamPaused] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);
  const connectStreamRef = useRef<() => void>(() => {});

  const connectStream = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }
    const es = new EventSource("/api/events/stream");
    eventSourceRef.current = es;
    es.onopen = () => { setStreamConnected(true); };
    es.onmessage = (event) => {
      if (!streamPaused) {
        try {
          const data = JSON.parse(event.data) as StreamEvent;
          setEvents((prev) => [data, ...prev].slice(0, 100));
        } catch { /* ignore */ }
      }
    };
    es.onerror = () => {
      setStreamConnected(false);
      es.close();
      setTimeout(() => { if (!streamPaused) connectStreamRef.current(); }, 5000);
    };
  }, [streamPaused]);

  useEffect(() => {
    connectStreamRef.current = connectStream;
  }, [connectStream]);

  useEffect(() => {
    connectStream();
    return () => { if (eventSourceRef.current) eventSourceRef.current.close(); };
  }, [connectStream]);

  const handleToggleStream = () => {
    if (streamPaused) { setStreamPaused(false); connectStream(); }
    else { setStreamPaused(true); if (eventSourceRef.current) { eventSourceRef.current.close(); setStreamConnected(false); } }
  };
  const handleClearEvents = () => { setEvents([]); };
  const handleSelectSubmission = (submission: Submission) => { setSelectedSubmission(submission); setActiveView("submission-detail"); };
  const handleBackFromDetail = () => { setSelectedSubmission(null); setActiveView("submissions"); };
  const unreadNotifications = mockNotifications.filter((n) => !n.read).length;

  const renderContent = () => {
    if (activeView === "submission-detail" && selectedSubmission) {
      return <SubmissionDetail submission={selectedSubmission} onBack={handleBackFromDetail} />;
    }
    switch (activeView) {
      case "dashboard": return <DashboardView metrics={mockMetrics} submissions={mockSubmissions} recentEvents={events} />;
      case "submissions": return <SubmissionsView submissions={mockSubmissions} onSelectSubmission={handleSelectSubmission} searchQuery={searchQuery} />;
      case "risk-assessment": return <SubmissionsView submissions={mockSubmissions.filter((s) => s.riskScore !== undefined)} onSelectSubmission={handleSelectSubmission} searchQuery={searchQuery} />;
      case "compliance": return <SubmissionsView submissions={mockSubmissions.filter((s) => s.complianceStatus !== undefined)} onSelectSubmission={handleSelectSubmission} searchQuery={searchQuery} />;
      case "claims": return <ClaimsManagementView claims={mockClaims} summary={mockClaimsSummary} />;
      case "policy-queue": return <PolicyQueueView queue={mockPolicyQueue} summary={mockPolicyQueueSummary} />;
      case "reinsurance": return <ReinsuranceView treaties={mockReinsuranceTreaties} summary={mockReinsuranceSummary} />;
      case "fraud-detection": return <FraudDetectionView cases={mockFraudCases} summary={mockFraudSummary} />;
      case "customer-360": return <Customer360View customers={mockCustomers} />;
      case "pricing": return <SubmissionsView submissions={mockSubmissions} onSelectSubmission={handleSelectSubmission} searchQuery={searchQuery} />;
      case "event-stream": return <EventStreamView events={events} streamConnected={streamConnected} onToggleStream={handleToggleStream} onClearEvents={handleClearEvents} />;
      case "analytics": return <AnalyticsView submissions={mockSubmissions} />;
      case "team": return <TeamView submissions={mockSubmissions} />;
      case "notifications": return <NotificationsView notifications={mockNotifications} />;
      case "settings": return <SettingsView />;
      default: return <DashboardView metrics={mockMetrics} submissions={mockSubmissions} recentEvents={events} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} notificationCount={unreadNotifications} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header streamConnected={streamConnected} eventCount={events.length} onSearch={setSearchQuery} />
        <main className="flex-1 overflow-y-auto p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
