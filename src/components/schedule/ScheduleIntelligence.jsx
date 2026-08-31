import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ScheduleIntelligence() {
  const {
    activities,
    handleExportP6XML,
    handleExportCSV,
    handleExportMSProject,
    setSelectedProgressRecord,
    setActiveTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState('gantt'); // 'gantt' or 'table'

  const filteredActivities = activities.filter((act) => {
    if (selectedDiscipline !== 'all' && act.discipline.toLowerCase() !== selectedDiscipline.toLowerCase()) return false;
    if (selectedStatus !== 'all' && act.status !== selectedStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        act.code.toLowerCase().includes(q) ||
        act.name.toLowerCase().includes(q) ||
        act.area.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const delayedCount = activities.filter((a) => a.status === 'DELAYED' || a.varianceDays > 0).length;
  const onTrackCount = activities.filter((a) => a.status === 'COMPLETED' && a.varianceDays <= 0).length;

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-xs border-b border-surface-variant gap-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">timeline</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              Progress Timeline (Baseline vs Actual Gantt)
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Compare planned schedule baseline against real-time actual field progress across multi-tier WBS hierarchy.
          </p>
        </div>

        <div className="flex flex-wrap gap-xs">
          <button
            onClick={handleExportP6XML}
            className="bg-inverse-surface text-primary-container px-md py-2 font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">file_download</span>
            EXPORT P6 XML
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-outline-variant text-on-surface px-md py-2 font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">table_chart</span>
            CSV
          </button>
          <button
            onClick={handleExportMSProject}
            className="bg-surface-container border border-outline-variant text-on-surface px-md py-2 font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            MS PROJECT
          </button>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        <div className="bg-surface border border-error/40 p-md flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
            Total Critical Variance
          </span>
          <div className="flex items-end gap-2 mt-1">
            <span className="font-mono-data text-3xl font-bold text-error">+2</span>
            <span className="font-body-md text-xs text-error pb-0.5 font-bold">Days Net Slip</span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">Piping Unit 2 Critical Path</span>
        </div>

        <div className="bg-surface border border-outline-variant p-md flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
            Delayed Activities
          </span>
          <div className="flex items-end gap-2 mt-1">
            <span className="font-mono-data text-3xl font-bold text-on-surface">{delayedCount}</span>
            <span className="font-body-md text-xs text-error pb-0.5 font-semibold">Critical Path Watch</span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">Crane & Manpower Deficits</span>
        </div>

        <div className="bg-surface border border-outline-variant p-md flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
            On Track / Closed
          </span>
          <div className="flex items-end gap-2 mt-1">
            <span className="font-mono-data text-3xl font-bold text-[#2E7D32]">{onTrackCount}</span>
            <span className="font-body-md text-xs text-[#2E7D32] pb-0.5 font-semibold">Verified</span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">Civil & HSE Packages</span>
        </div>

        <div className="bg-surface border border-outline-variant p-md flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
            Semantic Match Confidence
          </span>
          <div className="flex items-end gap-2 mt-1">
            <span className="font-mono-data text-3xl font-bold text-primary">94.6%</span>
            <span className="font-body-md text-xs text-on-surface-variant pb-0.5">Average</span>
          </div>
          <span className="font-mono-data text-[10px] text-tertiary mt-1">Auditable Field Links</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface p-md border border-outline-variant shadow-sm flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm flex-1 min-w-[260px]">
          <span className="material-symbols-outlined text-tertiary">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Code (PIP-101), Activity Name, or Location..."
            className="w-full bg-surface-container-low border border-outline-variant p-2 text-xs font-body-sm focus:outline-none focus:border-primary font-bold"
          />
        </div>

        <div className="flex flex-wrap items-center gap-md text-xs font-label-caps">
          <div className="flex items-center gap-1">
            <span className="text-tertiary font-bold">Discipline:</span>
            <select
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              className="bg-surface-container-low border border-outline-variant p-1 font-body-sm text-xs font-bold"
            >
              <option value="all">All Disciplines (6)</option>
              <option value="piping">Piping</option>
              <option value="electrical">Electrical</option>
              <option value="civil">Civil</option>
              <option value="mechanical">Mechanical</option>
              <option value="instrumentation">Instrumentation</option>
              <option value="hse">HSE</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-tertiary font-bold">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-surface-container-low border border-outline-variant p-1 font-body-sm text-xs font-bold"
            >
              <option value="all">All Statuses</option>
              <option value="COMPLETED">Completed</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DELAYED">Delayed</option>
              <option value="NOT_STARTED">Not Started</option>
            </select>
          </div>

          <div className="flex items-center bg-surface-container p-0.5 border border-outline-variant">
            <button
              onClick={() => setViewMode('gantt')}
              className={`px-2 py-1 text-[11px] font-bold ${viewMode === 'gantt' ? 'bg-inverse-surface text-primary-container' : 'text-on-surface-variant'}`}
            >
              GANTT BARS
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-2 py-1 text-[11px] font-bold ${viewMode === 'table' ? 'bg-inverse-surface text-primary-container' : 'text-on-surface-variant'}`}
            >
              TABLE VIEW
            </button>
          </div>
        </div>
      </div>

      {/* Gantt Timeline Legend */}
      <div className="p-3 bg-surface-container-low border border-outline-variant/60 flex flex-wrap items-center justify-between text-xs font-mono-data">
        <div className="flex flex-wrap items-center gap-md">
          <span className="font-bold uppercase text-tertiary">Gantt Legend:</span>
          <div className="flex items-center gap-1">
            <span className="w-4 h-2.5 bg-secondary border border-outline-variant/60 inline-block"></span>
            <span>Planned Baseline Bar</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-2.5 bg-[#2E7D32] inline-block"></span>
            <span>Actual Completed (On Track)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-2.5 bg-error caution-stripes inline-block"></span>
            <span>Actual Delayed (+Variance)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-2.5 bg-primary inline-block"></span>
            <span>In Progress Actual</span>
          </div>
        </div>
        <span className="text-tertiary">Click any row to open 15-field Actual Progress Record</span>
      </div>

      {/* Activities Gantt List */}
      <div className="bg-surface border border-outline-variant shadow-sm flex flex-col divide-y divide-surface-variant overflow-hidden">
        {filteredActivities.map((act) => {
          const isDelayed = act.status === 'DELAYED' || act.varianceDays > 0;
          return (
            <div
              key={act.id}
              onClick={() => setSelectedProgressRecord(act)}
              className="p-md hover:bg-surface-container-low transition-colors cursor-pointer flex flex-col gap-sm"
            >
              {/* Top Row: Code, Name, Discipline, Variance Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-xs font-bold text-on-surface bg-surface-container px-2 py-0.5 border border-outline-variant">
                    {act.code}
                  </span>
                  <h4 className="font-h3 text-sm font-bold text-on-surface">
                    {act.name}
                  </h4>
                  <span className="font-mono-data text-[10px] text-tertiary hidden md:inline">
                    ({act.discipline} • {act.area})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`font-mono-data text-xs font-bold px-2 py-0.5 border ${
                    act.status === 'COMPLETED'
                      ? 'bg-[#E8F5E9] text-[#2E7D32] border-[#A5D6A7]'
                      : isDelayed
                      ? 'bg-error-container text-error border-error'
                      : 'bg-[#FFF8E1] text-[#F57F17] border-[#FFE082]'
                  }`}>
                    {act.status} ({act.progress}%)
                  </span>

                  <span className={`font-mono-data text-xs font-bold px-2 py-0.5 ${
                    isDelayed ? 'bg-error text-white' : 'bg-[#E8F5E9] text-[#2E7D32]'
                  }`}>
                    {act.varianceDays > 0 ? `+${act.varianceDays}d Variance` : '0d Variance'}
                  </span>
                </div>
              </div>

              {/* Dual-Bar Visual Gantt Comparison */}
              {viewMode === 'gantt' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-md items-center pt-1">
                  {/* Left: Exact Dates comparison text (4 cols) */}
                  <div className="md:col-span-4 grid grid-cols-2 gap-2 text-xs font-mono-data bg-surface-container-low p-2 border border-outline-variant/30">
                    <div>
                      <span className="text-[10px] text-tertiary block font-label-caps">PLANNED DATES</span>
                      <span className="font-bold text-secondary">{act.planStart.slice(5)} → {act.planFinish.slice(5)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-tertiary block font-label-caps">ACTUAL DATES</span>
                      <span className={`font-bold ${isDelayed ? 'text-error' : 'text-primary'}`}>
                        {act.actualStart ? act.actualStart.slice(5) : '—'} → {act.actualFinish ? act.actualFinish.slice(5) : 'In Prog'}
                      </span>
                    </div>
                  </div>

                  {/* Right: Visual Bars (8 cols) */}
                  <div className="md:col-span-8 flex flex-col gap-1.5 justify-center">
                    {/* Baseline Bar */}
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data text-[10px] text-tertiary w-14 shrink-0">PLAN:</span>
                      <div className="w-full bg-surface-container-high h-2.5 relative">
                        <div
                          className="h-full bg-secondary"
                          style={{
                            marginLeft: `${(parseInt(act.planStart.slice(8)) - 1) * 3}%`,
                            width: `${Math.max(12, (parseInt(act.planFinish.slice(8)) - parseInt(act.planStart.slice(8)) + 1) * 6)}%`
                          }}
                        />
                      </div>
                    </div>

                    {/* Actual Bar */}
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data text-[10px] text-primary font-bold w-14 shrink-0">ACTUAL:</span>
                      <div className="w-full bg-surface-container-high h-3 relative">
                        {act.actualStart && (
                          <div
                            className={`h-full ${
                              isDelayed ? 'bg-error caution-stripes' : 'bg-[#2E7D32]'
                            }`}
                            style={{
                              marginLeft: `${(parseInt(act.actualStart.slice(8)) - 1) * 3}%`,
                              width: `${Math.max(14, (act.actualFinish ? parseInt(act.actualFinish.slice(8)) - parseInt(act.actualStart.slice(8)) + 1 : 3) * 6)}%`
                            }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Delay note snippet if present */}
              {act.delayReason && (
                <div className="flex items-center justify-between text-xs font-body-sm bg-surface-container-lowest px-2 py-1 border border-outline-variant/30">
                  <span className="text-on-surface-variant truncate">
                    <strong className="text-error">Root Driver:</strong> {act.delayReason}
                  </span>
                  <span className="font-mono-data text-[10px] text-primary font-bold hover:underline shrink-0">
                    INSPECT RECORD →
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
