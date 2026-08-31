import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ExecutiveOverview() {
  const { projectInfo, activities, reviewQueue, handleExportCSV, setActiveTab } = useApp();

  const disciplineCards = [
    {
      discipline: "Piping",
      progress: 67,
      delayed: 8,
      review: 2,
      status: "Delayed (+2d)",
      statusColor: "text-error bg-error-container/40 border-error",
      icon: "plumbing",
      highlightLine: "PIP-101 24\" Spool Erection completed with crane lag"
    },
    {
      discipline: "Electrical",
      progress: 76,
      delayed: 4,
      review: 1,
      status: "Watch",
      statusColor: "text-[#F57F17] bg-[#FFF8E1] border-[#FFE082]",
      icon: "electric_bolt",
      highlightLine: "ELE-202 MV Cable pulling 4 electricians short"
    },
    {
      discipline: "Civil",
      progress: 82,
      delayed: 1,
      review: 0,
      status: "On Track",
      statusColor: "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]",
      icon: "foundation",
      highlightLine: "CIV-302 Equipment base poured & cured at 35 MPa"
    },
    {
      discipline: "Mechanical",
      progress: 71,
      delayed: 0,
      review: 0,
      status: "Nominal",
      statusColor: "text-on-surface bg-surface-container border-outline-variant",
      icon: "precision_manufacturing",
      highlightLine: "MEC-401 Pump P-101 aligned within 0.02mm"
    },
    {
      discipline: "Instrumentation",
      progress: 90,
      delayed: 0,
      review: 0,
      status: "Ahead",
      statusColor: "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]",
      icon: "tune",
      highlightLine: "INS-501 Control valve hookups 100% complete"
    },
    {
      discipline: "HSE",
      progress: 98,
      delayed: 0,
      review: 0,
      status: "0 Incidents",
      statusColor: "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]",
      icon: "health_and_safety",
      highlightLine: "4.8M Safe Man-Hours • PTW 100% compliant"
    }
  ];

  return (
    <div className="flex flex-col w-full gap-6">
      {/* Product Concept Master Banner */}
      <div className="p-4 bg-inverse-surface text-white border-l-4 border-primary-container shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[18px]">hub</span>
            <span className="font-label-caps text-[10px] text-primary-container font-bold uppercase tracking-wider">
              Smart India Hackathon • PS26122 Demonstration
            </span>
          </div>
          <h2 className="font-h2 text-sm sm:text-base font-bold text-white tracking-tight">
            PRIMAVERA = WHAT WAS PLANNED • SITE REPORTS = WHAT HAPPENED • SITESYNC = THE INTELLIGENT BRIDGE
          </h2>
          <p className="font-body-sm text-xs text-tertiary-fixed max-w-4xl">
            Real-time data capture layer extracting messy field updates (PDF, Excel, Voice), semantically matching them to L5/L6 master schedule activities, and generating auditable actual progress.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('data-ingestion')}
          className="bg-primary-container text-on-primary-fixed px-3 py-1.5 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors flex items-center gap-1 shadow-sm shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[15px]">upload_file</span>
          <span>START INTAKE DEMO</span>
        </button>
      </div>

      {/* Project Title Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono-data text-[10px] bg-surface-container px-2 py-0.5 border border-outline-variant font-bold">
              {projectInfo.id}
            </span>
            <span className="font-mono-data text-[10px] text-tertiary">
              Baseline: Rev 4.2 • Date: 16 Aug 2026
            </span>
          </div>
          <h1 className="font-h1 text-xl sm:text-2xl text-on-background font-bold tracking-tight mt-0.5">
            {projectInfo.name}
          </h1>
          <p className="font-body-md text-xs text-on-surface-variant">
            {projectInfo.subTitle} • {projectInfo.location}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('time-agent')}
            className="bg-inverse-surface text-primary-container px-3 py-1.5 font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[15px]">record_voice_over</span>
            <span>SUPERVISOR TIME AGENT</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-surface border border-outline-variant text-on-surface px-3 py-1.5 font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors shadow-sm flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[15px]">download</span>
            <span>EXPORT SCHEDULE</span>
          </button>
        </div>
      </div>

      {/* 8 KPI Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
        {/* KPI 1 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface p-3 flex flex-col justify-between border border-outline-variant/60 cursor-pointer hover:border-primary transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase truncate">
            Planned
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-on-surface font-bold">
              {projectInfo.plannedProgress}%
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-tertiary">Rev 4 Baseline</span>
        </div>

        {/* KPI 2 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface p-3 flex flex-col justify-between border border-outline-variant/60 cursor-pointer hover:border-primary transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase truncate">
            Actual
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-primary font-bold">
              {projectInfo.actualProgress}%
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-primary font-bold">Reconciled</span>
        </div>

        {/* KPI 3 */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-error-container/30 p-3 flex flex-col justify-between border border-error/30 cursor-pointer hover:bg-error-container/50 transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-on-error-container font-bold uppercase truncate">
            Variance
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-error font-bold">
              {projectInfo.scheduleVariance}%
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-error font-bold">Net Slip</span>
        </div>

        {/* KPI 4 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface p-3 flex flex-col justify-between border border-outline-variant/60 cursor-pointer hover:border-primary transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase truncate">
            Activities
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-on-surface font-bold">
              {projectInfo.totalActivities.toLocaleString()}
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-tertiary">L1–L6 WBS</span>
        </div>

        {/* KPI 5 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-[#E8F5E9] p-3 flex flex-col justify-between border border-[#A5D6A7] cursor-pointer hover:bg-[#C8E6C9] transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-[#2E7D32] font-bold uppercase truncate">
            Completed
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-[#2E7D32] font-bold">
              {projectInfo.completedActivities}
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-[#2E7D32] font-bold">67.5% Closed</span>
        </div>

        {/* KPI 6 */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-error-container p-3 flex flex-col justify-between border border-error/40 cursor-pointer hover:bg-error-container/80 transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-on-error-container font-bold uppercase truncate">
            Delayed
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-on-error-container font-bold">
              {projectInfo.delayedActivities}
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-error font-bold">Critical Path</span>
        </div>

        {/* KPI 7 */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-[#FFF8E1] p-3 flex flex-col justify-between border border-[#FFE082] cursor-pointer hover:bg-[#FFF3E0] transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-[#F57F17] font-bold uppercase truncate">
            At Risk
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-[#F57F17] font-bold">
              {projectInfo.atRiskActivities}
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-[#F57F17] font-semibold">AI Signals</span>
        </div>

        {/* KPI 8 */}
        <div
          onClick={() => setActiveTab('review-queue')}
          className="bg-primary-container/20 p-3 flex flex-col justify-between border border-primary/30 cursor-pointer hover:bg-primary-container/40 transition-all shadow-sm"
        >
          <span className="font-label-caps text-[10px] text-primary font-bold uppercase truncate">
            Review
          </span>
          <div className="flex items-baseline gap-1 my-1">
            <span className="font-mono-data text-xl sm:text-2xl text-primary font-bold">
              {projectInfo.awaitingReviewActivities}
            </span>
          </div>
          <span className="font-mono-data text-[9px] text-primary font-bold">Human Gate</span>
        </div>
      </div>

      {/* 6 Discipline Cards */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">category</span>
            <h3 className="font-h3 text-base text-on-surface font-bold">
              Multi-Discipline Execution Health
            </h3>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary">
            ALL 6 DISCIPLINE PACKAGES MONITORED IN REAL TIME
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {disciplineCards.map((disc) => (
            <div
              key={disc.discipline}
              onClick={() => setActiveTab('schedule')}
              className="bg-surface p-3.5 border border-outline-variant/60 hover:border-primary transition-all cursor-pointer flex flex-col justify-between gap-2 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-surface-container flex items-center justify-center border border-outline-variant">
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      {disc.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-h3 text-xs font-bold text-on-surface leading-none">{disc.discipline}</h4>
                    <span className="font-mono-data text-[9px] text-tertiary">Package L4</span>
                  </div>
                </div>

                <span className={`font-mono-data text-[10px] font-bold px-2 py-0.5 border ${disc.statusColor}`}>
                  {disc.status}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] font-mono-data">
                  <span className="text-tertiary">Progress</span>
                  <span className="font-bold text-on-surface">{disc.progress}%</span>
                </div>
                <div className="w-full h-2 bg-surface-variant relative overflow-hidden">
                  <div
                    className={`h-full ${
                      disc.delayed > 0 ? 'bg-error caution-stripes' : 'bg-inverse-surface'
                    }`}
                    style={{ width: `${disc.progress}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono-data pt-1.5 border-t border-outline-variant/30">
                <div>
                  <span className="text-[9px] text-tertiary block font-label-caps uppercase">Delayed</span>
                  <span className={`font-bold ${disc.delayed > 0 ? 'text-error' : 'text-[#2E7D32]'}`}>
                    {disc.delayed} activities
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-tertiary block font-label-caps uppercase">Review Queue</span>
                  <span className={`font-bold ${disc.review > 0 ? 'text-[#F57F17]' : 'text-secondary'}`}>
                    {disc.review} items
                  </span>
                </div>
              </div>

              <div className="p-1.5 bg-surface-container-low border border-outline-variant/30 text-[10px] font-body-sm text-on-surface-variant truncate">
                {disc.highlightLine}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* S-Curve Chart & Live Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* S-Curve (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-2.5 bg-surface p-4 border border-outline-variant/60 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <h3 className="font-h3 text-sm sm:text-base text-on-surface font-bold">Planned vs Actual S-Curve Progress</h3>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                Cumulative project S-Curve tracking against Primavera P6 Rev 4 baseline
              </span>
            </div>
            <div className="flex items-center gap-3 font-label-caps text-[11px]">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-secondary"></span> Planned (72%)
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-primary-container border border-primary"></span> Actual (67%)
              </div>
            </div>
          </div>

          {/* S-Curve Visualizer */}
          <div className="w-full h-56 relative bg-surface-container-lowest border border-outline-variant/40 p-4 mt-1">
            <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
            </div>

            {/* Planned Line */}
            <svg className="w-full h-full text-secondary absolute inset-0 p-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path
                d="M0,95 Q30,85 50,45 T100,10"
                fill="none"
                stroke="#5F5E5E"
                strokeDasharray="4,4"
                strokeWidth="2.5"
              />
            </svg>

            {/* Actual Progress Line */}
            <svg className="w-full h-full text-primary absolute inset-0 p-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path
                d="M0,95 Q30,88 50,55 L67,50"
                fill="none"
                stroke="#FFD700"
                strokeWidth="3.5"
              />
              <circle cx="67" cy="50" r="4" fill="#705D00" stroke="#FFD700" strokeWidth="2" />
            </svg>

            {/* Variance Callout */}
            <div className="absolute top-[50%] left-[67%] -translate-y-full -translate-x-1/2 flex flex-col items-center">
              <div className="bg-error text-white font-mono-data text-[10px] font-bold px-2 py-0.5 shadow-md whitespace-nowrap">
                -5% Variance (+2.0 Days Slip)
              </div>
              <div className="w-1.5 h-1.5 bg-error rotate-45 -mt-1"></div>
            </div>

            {/* X-Axis Labels */}
            <div className="absolute bottom-1 left-4 right-4 flex justify-between font-mono-data text-[9px] text-tertiary">
              <span>Month 1 (Jun)</span>
              <span>Month 2 (Jul)</span>
              <span className="font-bold text-on-surface">Current (16 Aug)</span>
              <span>Month 4 (Sep)</span>
              <span>Target Close (Dec)</span>
            </div>
          </div>

          <div className="p-2.5 bg-surface-container-low border border-outline-variant/40 flex items-center justify-between text-xs font-mono-data">
            <span className="text-secondary text-[11px]">Primary Bottleneck: Crane Scheduling Conflict (Unit 2 Piperack)</span>
            <button
              onClick={() => setActiveTab('delays-risks')}
              className="text-primary font-bold hover:underline text-[11px]"
            >
              ANALYZE DELAY CAUSES →
            </button>
          </div>
        </div>

        {/* Live Activity Feed (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-surface p-4 border border-outline-variant/60 shadow-sm justify-between gap-2.5">
          <div>
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant mb-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">dynamic_feed</span>
                <h3 className="font-h3 text-sm text-on-surface font-bold">Recent AI Activity Feed</h3>
              </div>
              <span className="font-mono-data text-[9px] bg-[#E8F5E9] text-[#2E7D32] px-1.5 py-0.2 font-bold">
                LIVE
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {/* Item 1 */}
              <div
                onClick={() => setActiveTab('ai-activity-matching')}
                className="p-2 bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[12px]">check</span>
                </div>
                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between text-xs font-mono-data">
                    <span className="font-bold text-on-surface truncate">✓ PIP-101 matched — 96%</span>
                    <span className="text-tertiary text-[10px] shrink-0">10m ago</span>
                  </div>
                  <p className="font-body-sm text-[10px] text-on-surface-variant truncate">
                    "24 inch XX spool erection completed" mapped to PIP-101.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div
                onClick={() => setActiveTab('schedule')}
                className="p-2 bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[12px]">check</span>
                </div>
                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between text-xs font-mono-data">
                    <span className="font-bold text-on-surface truncate">✓ ELE-203 matched — 92%</span>
                    <span className="text-tertiary text-[10px] shrink-0">45m ago</span>
                  </div>
                  <p className="font-body-sm text-[10px] text-on-surface-variant truncate">
                    Main Switchgear Incomer termination completed.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div
                onClick={() => setActiveTab('review-queue')}
                className="p-2 bg-[#FFF8E1] hover:bg-[#FFF3E0] border border-[#FFE082] transition-colors cursor-pointer flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-amber-100 text-[#F57F17] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[12px]">warning</span>
                </div>
                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between text-xs font-mono-data">
                    <span className="font-bold text-[#F57F17] truncate">⚠ PIP-117 requires review</span>
                    <span className="text-tertiary text-[10px] shrink-0">1h ago</span>
                  </div>
                  <p className="font-body-sm text-[10px] text-on-surface-variant truncate">
                    Ambiguous pipe erection entry in Unit 2 (61% conf).
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div
                onClick={() => setActiveTab('schedule')}
                className="p-2 bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[12px]">check</span>
                </div>
                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between text-xs font-mono-data">
                    <span className="font-bold text-on-surface truncate">✓ CIV-302 completed</span>
                    <span className="text-tertiary text-[10px] shrink-0">2h ago</span>
                  </div>
                  <p className="font-body-sm text-[10px] text-on-surface-variant truncate">
                    Reboiler foundation cured at 35 MPa.
                  </p>
                </div>
              </div>

              {/* Item 5 */}
              <div
                onClick={() => setActiveTab('review-queue')}
                className="p-2 bg-[#FFF8E1] hover:bg-[#FFF3E0] border border-[#FFE082] transition-colors cursor-pointer flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-full bg-amber-100 text-[#F57F17] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[12px]">help</span>
                </div>
                <div className="flex-1 truncate">
                  <div className="flex items-center justify-between text-xs font-mono-data">
                    <span className="font-bold text-[#F57F17] truncate">⚠ ELE-218 unmatched</span>
                    <span className="text-tertiary text-[10px] shrink-0">3h ago</span>
                  </div>
                  <p className="font-body-sm text-[10px] text-on-surface-variant truncate">
                    Temporary pipe support field scope.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between text-[11px] font-mono-data">
            <button
              onClick={() => setActiveTab('review-queue')}
              className="text-primary font-bold hover:underline"
            >
              REVIEW QUEUE ({reviewQueue.length}) →
            </button>
            <button
              onClick={() => setActiveTab('audit-trail')}
              className="text-secondary font-bold hover:underline"
            >
              AUDIT TRAIL →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
