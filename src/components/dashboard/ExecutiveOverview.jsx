import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ExecutiveOverview() {
  const { projectInfo, activities, reviewQueue, handleExportCSV, setActiveTab, setSelectedProgressRecord } = useApp();

  const disciplineCards = [
    {
      discipline: "Piping",
      progress: 67,
      delayed: 8,
      review: 2,
      status: "Delayed (+2d Slip)",
      statusColor: "text-error bg-error-container/40 border-error",
      icon: "plumbing",
      highlightLine: "PIP-101 24\" Spool Erection completed with crane lag"
    },
    {
      discipline: "Electrical",
      progress: 76,
      delayed: 4,
      review: 1,
      status: "Critical Path Watch",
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
      highlightLine: "MEC-401 Pump P-101 installed & aligned within 0.02mm"
    },
    {
      discipline: "Instrumentation",
      progress: 90,
      delayed: 0,
      review: 0,
      status: "Ahead of Baseline",
      statusColor: "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]",
      icon: "tune",
      highlightLine: "INS-501 Control valve hookups 100% completed"
    },
    {
      discipline: "HSE",
      progress: 98,
      delayed: 0,
      review: 0,
      status: "Zero Incidents",
      statusColor: "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]",
      icon: "health_and_safety",
      highlightLine: "4.8M Safe Man-Hours • PTW audit 100% compliant"
    }
  ];

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Product Concept Master Banner */}
      <div className="p-md md:p-lg bg-inverse-surface text-white border-l-4 border-primary-container shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-md">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[20px]">hub</span>
            <span className="font-label-caps text-xs text-primary-container font-bold uppercase tracking-wider">
              Smart India Hackathon • PS26122 Demonstration
            </span>
          </div>
          <h2 className="font-h2 text-base md:text-lg font-bold text-white tracking-tight">
            PRIMAVERA = WHAT WAS PLANNED • SITE REPORTS = WHAT HAPPENED • SITESYNC = THE INTELLIGENT BRIDGE
          </h2>
          <p className="font-body-sm text-xs text-tertiary-fixed max-w-4xl">
            Real-time data capture layer extracting messy field updates (PDF, Excel, Voice), semantically matching them to L5/L6 master schedule activities, and generating auditable actual progress.
          </p>
        </div>

        <div className="flex items-center gap-xs shrink-0">
          <button
            onClick={() => setActiveTab('data-ingestion')}
            className="bg-primary-container text-on-primary-fixed px-md py-2 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">upload_file</span>
            START INTAKE DEMO
          </button>
        </div>
      </div>

      {/* Project Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-md pb-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono-data text-xs bg-surface-container px-2 py-0.5 border border-outline-variant font-bold">
              {projectInfo.id}
            </span>
            <span className="font-mono-data text-xs text-tertiary">
              Baseline: Rev 4.2 • Updated: 16 Aug 2026
            </span>
          </div>
          <h1 className="font-h1 text-2xl md:text-3xl text-on-background font-bold tracking-tight mt-1">
            {projectInfo.name}
          </h1>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant">
            {projectInfo.subTitle} • {projectInfo.location}
          </p>
        </div>

        <div className="flex items-center gap-sm">
          <button
            onClick={() => setActiveTab('time-agent')}
            className="bg-inverse-surface text-primary-container px-md py-2 rounded-none font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">record_voice_over</span>
            SUPERVISOR TIME AGENT
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-outline-variant text-on-surface px-md py-2 rounded-none font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors shadow-sm flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT SCHEDULE
          </button>
        </div>
      </div>

      {/* 8 KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-md">
        {/* KPI 1: Planned Progress */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-3 flex flex-col justify-between border border-outline-variant/30 cursor-pointer hover:border-primary transition-all"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase font-bold truncate">
            Planned Progress
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-on-surface font-bold">
              {projectInfo.plannedProgress}%
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">Rev 4 Baseline</span>
        </div>

        {/* KPI 2: Actual Progress */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-3 flex flex-col justify-between border border-outline-variant/30 cursor-pointer hover:border-primary transition-all"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase font-bold truncate">
            Actual Progress
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-primary font-bold">
              {projectInfo.actualProgress}%
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-primary font-semibold mt-1">Reconciled</span>
        </div>

        {/* KPI 3: Schedule Variance */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-error-container/40 p-3 flex flex-col justify-between border border-error/30 cursor-pointer hover:bg-error-container/60 transition-all"
        >
          <span className="font-label-caps text-[10px] text-on-error-container block uppercase font-bold truncate">
            Schedule Variance
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-error font-bold">
              {projectInfo.scheduleVariance}%
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-error font-bold mt-1">-5% Net Slip</span>
        </div>

        {/* KPI 4: Total Activities */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-3 flex flex-col justify-between border border-outline-variant/30 cursor-pointer hover:border-primary transition-all"
        >
          <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase font-bold truncate">
            Total Activities
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-on-surface font-bold">
              {projectInfo.totalActivities.toLocaleString()}
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">L1–L6 WBS</span>
        </div>

        {/* KPI 5: Completed */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-[#E8F5E9] p-3 flex flex-col justify-between border border-[#A5D6A7] cursor-pointer hover:bg-[#C8E6C9] transition-all"
        >
          <span className="font-label-caps text-[10px] text-[#2E7D32] block uppercase font-bold truncate">
            Completed
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-[#2E7D32] font-bold">
              {projectInfo.completedActivities}
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-[#2E7D32] font-bold mt-1">67.5% Closed</span>
        </div>

        {/* KPI 6: Delayed */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-error-container p-3 flex flex-col justify-between border border-error/30 cursor-pointer hover:bg-error-container/80 transition-all"
        >
          <span className="font-label-caps text-[10px] text-on-error-container block uppercase font-bold truncate">
            Delayed
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-on-error-container font-bold">
              {projectInfo.delayedActivities}
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-error font-bold mt-1">Critical Path</span>
        </div>

        {/* KPI 7: At Risk */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-[#FFF8E1] p-3 flex flex-col justify-between border border-[#FFE082] cursor-pointer hover:bg-[#FFF3E0] transition-all"
        >
          <span className="font-label-caps text-[10px] text-[#F57F17] block uppercase font-bold truncate">
            At Risk
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-[#F57F17] font-bold">
              {projectInfo.atRiskActivities}
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-[#F57F17] font-semibold mt-1">AI Signals</span>
        </div>

        {/* KPI 8: Pending Review */}
        <div
          onClick={() => setActiveTab('review-queue')}
          className="bg-primary-container/20 p-3 flex flex-col justify-between border border-primary/30 cursor-pointer hover:bg-primary-container/40 transition-all"
        >
          <span className="font-label-caps text-[10px] text-primary block uppercase font-bold truncate">
            Pending Review
          </span>
          <div className="flex items-end gap-1 mt-2">
            <span className="font-mono-data text-2xl text-primary font-bold">
              {projectInfo.awaitingReviewActivities}
            </span>
          </div>
          <span className="font-mono-data text-[10px] text-primary font-bold mt-1">Human Gate</span>
        </div>
      </div>

      {/* 6 Multi-Discipline Execution Cards */}
      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">category</span>
            <h3 className="font-h3 text-lg text-on-surface font-bold">
              Multi-Discipline Execution Health
            </h3>
          </div>
          <span className="font-mono-data text-xs text-tertiary">
            ALL 6 DISCIPLINE PACKAGES MONITORED IN REAL TIME
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {disciplineCards.map((disc) => (
            <div
              key={disc.discipline}
              onClick={() => setActiveTab('schedule')}
              className="bg-surface-container p-md border border-outline-variant/40 hover:border-primary transition-all cursor-pointer flex flex-col justify-between gap-sm shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-surface flex items-center justify-center border border-outline-variant">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      {disc.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-h3 text-sm font-bold text-on-surface">{disc.discipline}</h4>
                    <span className="font-mono-data text-[10px] text-tertiary">Package L4</span>
                  </div>
                </div>

                <span className={`font-mono-data text-[11px] font-bold px-2 py-0.5 border ${disc.statusColor}`}>
                  {disc.status}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="flex flex-col gap-1 my-1">
                <div className="flex items-center justify-between text-xs font-mono-data">
                  <span className="text-tertiary">Progress</span>
                  <span className="font-bold text-on-surface">{disc.progress}%</span>
                </div>
                <div className="w-full h-2.5 bg-surface-variant relative overflow-hidden">
                  <div
                    className={`h-full ${
                      disc.delayed > 0 ? 'bg-error caution-stripes' : 'bg-inverse-surface'
                    }`}
                    style={{ width: `${disc.progress}%` }}
                  />
                </div>
              </div>

              {/* Discipline Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono-data pt-2 border-t border-outline-variant/30">
                <div>
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Delayed Items</span>
                  <span className={`font-bold ${disc.delayed > 0 ? 'text-error' : 'text-[#2E7D32]'}`}>
                    {disc.delayed} activities
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Review Queue</span>
                  <span className={`font-bold ${disc.review > 0 ? 'text-[#F57F17]' : 'text-secondary'}`}>
                    {disc.review} items
                  </span>
                </div>
              </div>

              <div className="p-2 bg-surface border border-outline-variant/30 text-[11px] font-body-sm text-on-surface-variant truncate">
                {disc.highlightLine}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Grid: S-Curve & Recent Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left Column: Baseline vs Actual S-Curve (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-md bg-surface-container p-lg border border-outline-variant/40 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-sm">
            <div>
              <h3 className="font-h3 text-lg text-on-surface font-bold">Planned vs Actual S-Curve Progress</h3>
              <span className="font-body-sm text-xs text-on-surface-variant">
                Cumulative project S-Curve tracking against Primavera P6 Rev 4 baseline
              </span>
            </div>
            <div className="flex items-center gap-md font-label-caps text-xs">
              <div className="flex items-center gap-xs">
                <span className="w-3 h-3 bg-secondary"></span> Planned (72%)
              </div>
              <div className="flex items-center gap-xs">
                <span className="w-3 h-3 bg-primary-container border border-primary"></span> Actual (67%)
              </div>
            </div>
          </div>

          {/* S-Curve Visualizer */}
          <div className="w-full h-64 relative bg-surface-container-lowest border border-outline-variant/40 p-4 mt-2">
            <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
              <div className="border-b border-dashed border-tertiary w-full"></div>
            </div>

            {/* Planned Line (Dotted Gray) */}
            <svg className="w-full h-full text-secondary absolute inset-0 p-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path
                d="M0,95 Q30,85 50,45 T100,10"
                fill="none"
                stroke="#5F5E5E"
                strokeDasharray="4,4"
                strokeWidth="2.5"
              />
            </svg>

            {/* Actual Progress Line (Yellow) */}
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
              <div className="bg-error text-white font-mono-data text-[11px] font-bold px-2 py-1 shadow-md whitespace-nowrap">
                -5% Variance (+2.0 Days Net Slip)
              </div>
              <div className="w-2 h-2 bg-error rotate-45 -mt-1"></div>
            </div>

            {/* X-Axis Labels */}
            <div className="absolute bottom-1 left-4 right-4 flex justify-between font-mono-data text-[10px] text-tertiary">
              <span>Month 1 (Jun)</span>
              <span>Month 2 (Jul)</span>
              <span className="font-bold text-on-surface">Current (16 Aug)</span>
              <span>Month 4 (Sep)</span>
              <span>Target Close (Dec)</span>
            </div>
          </div>

          <div className="p-3 bg-surface border border-outline-variant/40 flex items-center justify-between text-xs font-mono-data">
            <span className="text-secondary">Root Driver: Crane Scheduling Conflict (Unit 2 Piperack)</span>
            <button
              onClick={() => setActiveTab('delays-risks')}
              className="text-primary font-bold hover:underline"
            >
              ANALYZE DELAY CAUSES →
            </button>
          </div>
        </div>

        {/* Right Column: Recent AI Activity Feed (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-surface-container p-lg border border-outline-variant/40 shadow-sm justify-between">
          <div>
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant mb-md">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">dynamic_feed</span>
                <h3 className="font-h3 text-base text-on-surface font-bold">Recent AI Activity Feed</h3>
              </div>
              <span className="font-mono-data text-[10px] bg-[#E8F5E9] text-[#2E7D32] px-2 py-0.5 font-bold">
                LIVE INGESTION
              </span>
            </div>

            <div className="flex flex-col gap-sm">
              {/* Feed Item 1: PIP-101 matched 96% */}
              <div
                onClick={() => setActiveTab('ai-activity-matching')}
                className="p-2.5 bg-surface hover:bg-surface-container-high border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs font-bold text-on-surface">✓ PIP-101 matched — 96% confidence</span>
                    <span className="font-mono-data text-[10px] text-tertiary">10m ago</span>
                  </div>
                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    "24 inch XX spool erection completed" mapped to Erect Line 24"-XX.
                  </p>
                </div>
              </div>

              {/* Feed Item 2: ELE-203 matched 92% */}
              <div
                onClick={() => setActiveTab('schedule')}
                className="p-2.5 bg-surface hover:bg-surface-container-high border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs font-bold text-on-surface">✓ ELE-203 matched — 92% confidence</span>
                    <span className="font-mono-data text-[10px] text-tertiary">45m ago</span>
                  </div>
                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    Main Switchgear Incomer cable termination completed.
                  </p>
                </div>
              </div>

              {/* Feed Item 3: PIP-117 requires review */}
              <div
                onClick={() => setActiveTab('review-queue')}
                className="p-2.5 bg-[#FFF8E1] hover:bg-[#FFF3E0] border border-[#FFE082] transition-colors cursor-pointer flex items-start gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-amber-100 text-[#F57F17] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">warning</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs font-bold text-[#F57F17]">⚠ PIP-117 requires planner review</span>
                    <span className="font-mono-data text-[10px] text-tertiary">1h ago</span>
                  </div>
                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    Ambiguous pipe erection entry in Unit 2 with 61% confidence score.
                  </p>
                </div>
              </div>

              {/* Feed Item 4: CIV-302 completed */}
              <div
                onClick={() => setActiveTab('schedule')}
                className="p-2.5 bg-surface hover:bg-surface-container-high border border-outline-variant/30 transition-colors cursor-pointer flex items-start gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs font-bold text-on-surface">✓ CIV-302 completed</span>
                    <span className="font-mono-data text-[10px] text-tertiary">2h ago</span>
                  </div>
                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    Reboiler equipment base foundation cured & verified at 35 MPa.
                  </p>
                </div>
              </div>

              {/* Feed Item 5: ELE-218 unmatched activity */}
              <div
                onClick={() => setActiveTab('review-queue')}
                className="p-2.5 bg-[#FFF8E1] hover:bg-[#FFF3E0] border border-[#FFE082] transition-colors cursor-pointer flex items-start gap-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-amber-100 text-[#F57F17] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">help</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs font-bold text-[#F57F17]">⚠ ELE-218 unmatched activity</span>
                    <span className="font-mono-data text-[10px] text-tertiary">3h ago</span>
                  </div>
                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    Temporary pipe support installation field scope without baseline node.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between">
            <button
              onClick={() => setActiveTab('review-queue')}
              className="font-label-caps text-xs text-primary font-bold hover:underline"
            >
              OPEN REVIEW QUEUE ({reviewQueue.length}) →
            </button>
            <button
              onClick={() => setActiveTab('audit-trail')}
              className="font-label-caps text-xs text-secondary font-bold hover:underline"
            >
              AUDIT TRAIL →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
