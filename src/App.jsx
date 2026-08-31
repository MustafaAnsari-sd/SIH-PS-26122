import React from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DemoStoryController from './components/layout/DemoStoryController';
import ActualProgressRecordModal from './components/audit/ActualProgressRecordModal';

import ExecutiveOverview from './components/dashboard/ExecutiveOverview';
import AIProgressIntelligence from './components/progress/AIProgressIntelligence';
import FieldDataIngestion from './components/ingestion/FieldDataIngestion';
import AIScheduleMatching from './components/matching/AIScheduleMatching';
import PlannerReviewQueue from './components/review/PlannerReviewQueue';
import ScheduleIntelligence from './components/schedule/ScheduleIntelligence';
import DelaysRisksAnalytics from './components/analytics/DelaysRisksAnalytics';
import HistoricalIntelligence from './components/historical/HistoricalIntelligence';
import AuditTrail from './components/audit/AuditTrail';
import SupervisorTimeAgent from './components/agent/SupervisorTimeAgent';

export default function App() {
  const { activeTab } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <ExecutiveOverview />;
      case 'data-ingestion':
        return <FieldDataIngestion />;
      case 'progress-intelligence':
        return <AIProgressIntelligence />;
      case 'ai-activity-matching':
        return <AIScheduleMatching />;
      case 'review-queue':
        return <PlannerReviewQueue />;
      case 'time-agent':
        return <SupervisorTimeAgent />;
      case 'schedule':
        return <ScheduleIntelligence />;
      case 'delays-risks':
        return <DelaysRisksAnalytics />;
      case 'historical-intelligence':
        return <HistoricalIntelligence />;
      case 'audit-trail':
        return <AuditTrail />;
      default:
        return <ExecutiveOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex antialiased">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="pl-72 flex-1 flex flex-col min-h-screen">
        <Header />

        <main className="relative pt-20 px-lg md:px-xl pb-28 min-h-screen bg-background">
          {renderActiveTab()}
        </main>
      </div>

      {/* Floating 11-Step Interactive Presentation Demo Controller */}
      <DemoStoryController />

      {/* 15-Field Actual Progress Record Inspection Modal */}
      <ActualProgressRecordModal />
    </div>
  );
}
