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
      {/* Fixed Left Sidebar (w-64) */}
      <Sidebar />

      {/* Main Layout Area */}
      <div className="pl-64 flex-1 flex flex-col min-h-screen">
        {/* Fixed Top Header (left-64) */}
        <Header />

        {/* Scrollable Main Content Container */}
        <main className="relative pt-20 px-4 md:px-8 pb-40 min-h-screen bg-background max-w-[1600px] w-full">
          {renderActiveTab()}
        </main>
      </div>

      {/* Presentation Demo Controller */}
      <DemoStoryController />

      {/* 15-Field Progress Record Modal */}
      <ActualProgressRecordModal />
    </div>
  );
}
