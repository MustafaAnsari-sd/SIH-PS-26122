import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ExecutiveOverview() {
  const { projectInfo, activities, reviewQueue, handleExportCSV, setActiveTab } = useApp();

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-md">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-background font-bold tracking-tight mb-xs">
            Project Execution Intelligence
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant">
            Real-time visibility from field execution to schedule.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <button
            onClick={() => setActiveTab('time-agent')}
            className="bg-inverse-surface text-primary-container px-md py-sm rounded-none font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">mic</span>
            VOICE TIME AGENT
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-primary-container text-on-primary-fixed px-md py-sm rounded-none font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors shadow-sm"
          >
            EXPORT REPORT
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md">
        {/* KPI 1 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden border border-outline-variant/30"
        >
          <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10">
            <span className="font-label-caps text-xs text-on-surface-variant mb-xs block uppercase font-bold">
              Overall Progress
            </span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl md:text-3xl text-on-surface font-bold">
                {projectInfo.overallProgress}%
              </span>
              <span className="font-body-sm text-xs text-[#2E7D32] flex items-center mb-1 font-semibold">
                <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 2.1%
              </span>
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden border border-outline-variant/30"
        >
          <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10">
            <span className="font-label-caps text-xs text-on-surface-variant mb-xs block uppercase font-bold">
              Completed
            </span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl md:text-3xl text-on-surface font-bold">
                {projectInfo.completedActivities}
              </span>
              <span className="font-body-sm text-xs text-[#2E7D32] flex items-center mb-1 font-semibold">
                <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 14
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div
          onClick={() => setActiveTab('schedule')}
          className="bg-surface-container p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden border border-outline-variant/30"
        >
          <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10">
            <span className="font-label-caps text-xs text-on-surface-variant mb-xs block uppercase font-bold">
              In Progress
            </span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl md:text-3xl text-on-surface font-bold">
                {projectInfo.inProgressActivities}
              </span>
              <span className="font-body-sm text-xs text-secondary flex items-center mb-1">
                <span className="material-symbols-outlined text-[16px]">horizontal_rule</span> 0
              </span>
            </div>
          </div>
        </div>

        {/* KPI 4: Delayed */}
        <div
          onClick={() => setActiveTab('delays-risks')}
          className="bg-error-container p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer border border-error/30"
        >
          <span className="font-label-caps text-xs text-on-error-container mb-xs block uppercase font-bold">
            Delayed Activities
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-2xl md:text-3xl text-on-error-container font-bold">
              {projectInfo.delayedActivities}
            </span>
            <span className="font-body-sm text-xs text-error flex items-center mb-1 font-semibold">
              <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 3
            </span>
          </div>
        </div>

        {/* KPI 5: Review */}
        <div
          onClick={() => setActiveTab('review-queue')}
          className="bg-[#FFF8E1] p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer border border-[#FFE082]"
        >
          <span className="font-label-caps text-xs text-[#F57F17] mb-xs block uppercase font-bold">
            Awaiting Review
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-2xl md:text-3xl text-[#F57F17] font-bold">
              {reviewQueue.length}
            </span>
            <span className="font-body-sm text-xs text-[#F57F17] flex items-center mb-1">
              Active
            </span>
          </div>
        </div>

        {/* KPI 6: Average Confidence */}
        <div
          onClick={() => setActiveTab('ai-activity-matching')}
          className="bg-[#E8F5E9] p-md flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer border border-[#A5D6A7]"
        >
          <span className="font-label-caps text-xs text-[#2E7D32] mb-xs block uppercase font-bold">
            Avg Confidence
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-2xl md:text-3xl text-[#2E7D32] font-bold">
              {projectInfo.averageConfidence}%
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
        {/* Left Column: Charts & Discipline Progress (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-xl">
          {/* Planned vs Actual S-Curve Visualizer */}
          <div className="bg-surface-container p-lg border border-outline-variant/30">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-lg gap-sm">
              <div>
                <h3 className="font-h3 text-xl text-on-surface font-bold">Planned vs Actual Progress</h3>
                <span className="font-body-sm text-xs text-on-surface-variant">
                  Cumulative project S-Curve tracking against Rev 4 baseline
                </span>
              </div>
              <div className="flex items-center gap-md font-label-caps text-xs">
                <div className="flex items-center gap-xs">
                  <span className="w-3 h-3 bg-secondary"></span> Planned (76.8%)
                </div>
                <div className="flex items-center gap-xs">
                  <span className="w-3 h-3 bg-primary-container border border-primary"></span> Actual (68.4%)
                </div>
              </div>
            </div>

            {/* S-Curve Graphic */}
            <div className="w-full h-64 relative bg-surface-container-lowest border border-outline-variant/40 p-4">
              {/* Grid Lines */}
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
                  d="M0,95 Q30,88 50,55 L65,48"
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="3.5"
                />
                <circle cx="65" cy="48" r="4" fill="#705D00" stroke="#FFD700" strokeWidth="2" />
              </svg>

              {/* Variance Callout */}
              <div className="absolute top-[48%] left-[65%] -translate-y-full -translate-x-1/2 flex flex-col items-center">
                <div className="bg-error text-white font-mono-data text-[11px] font-bold px-2 py-1 shadow-md whitespace-nowrap">
                  -8.4% Variance (+2.8 Days Slip)
                </div>
                <div className="w-2 h-2 bg-error rotate-45 -mt-1"></div>
              </div>

              {/* X-Axis Labels */}
              <div className="absolute bottom-1 left-4 right-4 flex justify-between font-mono-data text-[10px] text-tertiary">
                <span>Month 1 (Jun)</span>
                <span>Month 2 (Jul)</span>
                <span className="font-bold text-on-surface">Current (Aug)</span>
                <span>Month 4 (Sep)</span>
                <span>Target Close (Nov)</span>
              </div>
            </div>
          </div>

          {/* Discipline Progress with Delay Striping */}
          <div className="bg-surface-container p-lg border border-outline-variant/30">
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-h3 text-xl text-on-surface font-bold">Discipline Progress & Variance</h3>
              <button
                onClick={() => setActiveTab('schedule')}
                className="font-label-caps text-xs text-primary hover:underline font-bold"
              >
                VIEW FULL WBS
              </button>
            </div>

            <div className="flex flex-col gap-md">
              {/* Civil */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span className="font-bold text-on-surface">Civil & Foundations</span>
                  <span className="font-mono-data font-bold text-[#2E7D32]">82% (On Track)</span>
                </div>
                <div className="w-full h-3 bg-surface-variant relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-inverse-surface" style={{ width: '82%' }}></div>
                </div>
              </div>

              {/* Piping */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span className="font-bold text-on-surface">Piping & Piperacks</span>
                  <span className="font-mono-data font-bold text-error">67% (Delayed +2d)</span>
                </div>
                <div className="w-full h-3 bg-surface-variant relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-error caution-stripes" style={{ width: '67%' }}></div>
                </div>
              </div>

              {/* Mechanical */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span className="font-bold text-on-surface">Mechanical & Static Equipment</span>
                  <span className="font-mono-data font-bold text-on-surface">71% (Nominal)</span>
                </div>
                <div className="w-full h-3 bg-surface-variant relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-inverse-surface" style={{ width: '71%' }}></div>
                </div>
              </div>

              {/* Electrical */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span className="font-bold text-on-surface">Electrical & Substation</span>
                  <span className="font-mono-data font-bold text-[#F57F17]">76% (Critical Path Watch)</span>
                </div>
                <div className="w-full h-3 bg-surface-variant relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: '76%' }}></div>
                </div>
              </div>

              {/* Instrumentation */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span className="font-bold text-on-surface">Instrumentation & Loops</span>
                  <span className="font-mono-data font-bold text-[#2E7D32]">90% (Ahead)</span>
                </div>
                <div className="w-full h-3 bg-surface-variant relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-inverse-surface" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Critical Alerts & Live Activity Feed (1 col) */}
        <div className="flex flex-col gap-xl">
          {/* Critical Alerts */}
          <div className="bg-[#FFF8E1] p-lg border-l-4 border-[#F57F17] shadow-sm">
            <h3 className="font-h3 text-lg text-[#F57F17] mb-md flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined material-symbols-fill">warning</span>
              Critical Alerts
            </h3>
            <ul className="flex flex-col gap-sm">
              <li
                onClick={() => setActiveTab('delays-risks')}
                className="bg-white p-sm font-body-sm text-xs text-on-surface flex items-start gap-sm shadow-sm cursor-pointer hover:bg-amber-50"
              >
                <span className="material-symbols-outlined text-error text-[16px] mt-0.5">error</span>
                <span>
                  <strong>Piping Area A:</strong> 2 days behind due to pipe spool warehouse backlog.
                </span>
              </li>
              <li
                onClick={() => setActiveTab('review-queue')}
                className="bg-white p-sm font-body-sm text-xs text-on-surface flex items-start gap-sm shadow-sm cursor-pointer hover:bg-amber-50"
              >
                <span className="material-symbols-outlined text-[#F57F17] text-[16px] mt-0.5">pending_actions</span>
                <span>
                  <strong>Review Queue:</strong> {reviewQueue.length} field activities require human planner mapping.
                </span>
              </li>
              <li
                onClick={() => setActiveTab('delays-risks')}
                className="bg-white p-sm font-body-sm text-xs text-on-surface flex items-start gap-sm shadow-sm cursor-pointer hover:bg-amber-50"
              >
                <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5">info</span>
                <span>
                  <strong>Area B Substation:</strong> 4 electrician manpower deficit reported.
                </span>
              </li>
            </ul>
          </div>

          {/* Recent Live Feed */}
          <div className="bg-surface-container p-lg flex-1 border border-outline-variant/30 flex flex-col">
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-h3 text-lg text-on-surface font-bold">Recent Execution Feed</h3>
              <span className="font-mono-data text-[10px] text-tertiary">LIVE INGESTION</span>
            </div>

            <div className="flex flex-col gap-md">
              {/* Feed Item 1 */}
              <div className="flex gap-md relative pb-md">
                <div className="absolute left-3 top-6 bottom-0 w-px bg-surface-variant"></div>
                <div className="w-6 h-6 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0 z-10 outline outline-4 outline-surface-container">
                  <span className="material-symbols-outlined text-[14px] text-[#2E7D32]">check</span>
                </div>
                <div>
                  <p className="font-body-sm text-xs text-on-surface font-medium">
                    Foundation F-102 28-day cure complete & verified at 35 MPa.
                  </p>
                  <span className="font-mono-data text-[11px] text-on-surface-variant">10 MINS AGO • CIVIL</span>
                </div>
              </div>

              {/* Feed Item 2 */}
              <div className="flex gap-md relative pb-md">
                <div className="absolute left-3 top-6 bottom-0 w-px bg-surface-variant"></div>
                <div className="w-6 h-6 rounded-full bg-[#FFF8E1] flex items-center justify-center shrink-0 z-10 outline outline-4 outline-surface-container">
                  <span className="material-symbols-outlined text-[14px] text-[#F57F17]">warning</span>
                </div>
                <div>
                  <p className="font-body-sm text-xs text-on-surface font-medium">
                    Voice Log: Centrifugal Pump P-101 alignment completed (61% match).
                  </p>
                  <span className="font-mono-data text-[11px] text-on-surface-variant">35 MINS AGO • MECHANICAL</span>
                </div>
              </div>

              {/* Feed Item 3 */}
              <div className="flex gap-md relative pb-md">
                <div className="absolute left-3 top-6 bottom-0 w-px bg-surface-variant"></div>
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 z-10 outline outline-4 outline-surface-container">
                  <span className="material-symbols-outlined text-[14px] text-primary">join_inner</span>
                </div>
                <div>
                  <p className="font-body-sm text-xs text-on-surface font-medium">
                    Auto-Matched: Line 24"-XX erection mapped to PIP-1045 (95% conf).
                  </p>
                  <span className="font-mono-data text-[11px] text-on-surface-variant">45 MINS AGO • PIPING</span>
                </div>
              </div>

              {/* Feed Item 4 */}
              <div className="flex gap-md">
                <div className="w-6 h-6 rounded-full bg-surface-variant flex items-center justify-center shrink-0 z-10 outline outline-4 outline-surface-container">
                  <span className="material-symbols-outlined text-[14px] text-secondary">upload_file</span>
                </div>
                <div>
                  <p className="font-body-sm text-xs text-on-surface font-medium">
                    Master baseline schedule synced with Primavera P6 (Rev 4).
                  </p>
                  <span className="font-mono-data text-[11px] text-on-surface-variant">2 HOURS AGO • EPPM</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('audit-trail')}
              className="mt-auto pt-4 text-center font-label-caps text-xs text-primary hover:underline font-bold"
            >
              VIEW COMPLETE AUDIT TRAIL →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
