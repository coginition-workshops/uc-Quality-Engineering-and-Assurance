'use client';

import { useState } from 'react';
import type { UserRole } from '@/types';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import DashboardOverview from '@/components/dashboard/DashboardOverview';
import PolicyQueue from '@/components/dashboard/PolicyQueue';
import RiskAssessmentPanel from '@/components/dashboard/RiskAssessmentPanel';
import ClaimsPanel from '@/components/dashboard/ClaimsPanel';
import DocumentsPanel from '@/components/dashboard/DocumentsPanel';
import CompliancePanel from '@/components/dashboard/CompliancePanel';
import PricingPanel from '@/components/dashboard/PricingPanel';
import ReinsurancePanel from '@/components/dashboard/ReinsurancePanel';
import FraudDetectionPanel from '@/components/dashboard/FraudDetectionPanel';
import CustomerPanel from '@/components/dashboard/CustomerPanel';
import EventStreamPanel from '@/components/dashboard/EventStreamPanel';
import NotificationsPanel from '@/components/dashboard/NotificationsPanel';

export default function Home() {
  const [activePanel, setActivePanel] = useState('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('underwriter');

  const renderPanel = () => {
    switch (activePanel) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'policies':
        return <PolicyQueue userRole={userRole} />;
      case 'risk':
        return <RiskAssessmentPanel />;
      case 'claims':
        return <ClaimsPanel />;
      case 'documents':
        return <DocumentsPanel />;
      case 'compliance':
        return <CompliancePanel />;
      case 'pricing':
        return <PricingPanel />;
      case 'reinsurance':
        return <ReinsurancePanel />;
      case 'fraud':
        return <FraudDetectionPanel />;
      case 'customers':
        return <CustomerPanel />;
      case 'events':
        return <EventStreamPanel />;
      case 'notifications':
        return <NotificationsPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        activePanel={activePanel}
        onPanelChange={setActivePanel}
        unreadNotifications={4}
        fraudAlertCount={3}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          userRole={userRole}
          onRoleChange={setUserRole}
          userName={userRole === 'underwriter' ? 'Sunil Bhushan' : 'Alex Rivera'}
        />
        <main className="flex-1 overflow-y-auto">
          {renderPanel()}
        </main>
      </div>
    </div>
  );
}
