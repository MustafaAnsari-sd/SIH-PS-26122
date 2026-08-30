import React from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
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
      case 'progress-intelligence':
        return <AIProgressIntelligence />;
      case 'data-ingestion':
        return <FieldDataIngestion />;
      case 'ai-activity-matching':
        return <AIScheduleMatching />;
      case 'review-queue':
        return <PlannerReviewQueue />;
      case 'schedule':
        return <ScheduleIntelligence />;
      case 'delays-risks':
        return <DelaysRisksAnalytics />;
      case 'historical-intelligence':
        return <HistoricalIntelligence />;
      case 'audit-trail':
        return <AuditTrail />;
      case 'time-agent':
        return <SupervisorTimeAgent />;
      default:
        return <ExecutiveOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="pl-72 flex-1 flex flex-col min-h-screen">
        <Header />

        <main className="relative pt-20 p-xl min-h-screen bg-background">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
}
