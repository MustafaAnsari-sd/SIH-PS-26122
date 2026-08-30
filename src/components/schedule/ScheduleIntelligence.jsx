import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ScheduleIntelligence() {
  const {
    activities,
    handleExportP6XML,
    handleExportCSV,
    handleExportMSProject,
    setActiveTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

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

  // Calculate stats
  const delayedCount = activities.filter((a) => a.status === 'DELAYED' || a.varianceDays > 0).length;
  const onTrackCount = activities.filter((a) => a.status === 'COMPLETED' || (a.status === 'IN_PROGRESS' && a.varianceDays <= 0)).length;

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-md border-b border-surface-variant gap-md">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
            Schedule Performance
          </h1>
          <p className="font-body-lg text-sm text-on-surface-variant mt-xs">
            Planned vs Actual Activity Intelligence • Multi-Tier L1–L6 WBS Hierarchy
          </p>
        </div>
        <div className="flex flex-wrap gap-sm">
          <button
            onClick={handleExportP6XML}
            className="bg-inverse-surface text-primary-container border border-outline-variant px-md py-sm font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-xs shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">file_download</span>
            EXPORT PRIMAVERA P6 XML
          </button>
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-surface-variant text-on-surface px-md py-sm font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-xs"
          >
            <span className="material-symbols-outlined text-[16px]">table_chart</span>
            CSV SPREADSHEET
          </button>
          <button
            onClick={handleExportMSProject}
            className="bg-surface-container border border-surface-variant text-on-surface px-md py-sm font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-xs"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            MS PROJECT JSON
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        <div className="bg-surface-container border border-error p-lg flex flex-col justify-between h-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-error/5"></div>
          <span className="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold relative z-10">
            Total Critical Variance
          </span>
          <div className="flex items-end gap-sm relative z-10">
            <span className="font-mono-data text-3xl leading-none text-error font-bold">+2</span>
            <span className="font-body-md text-sm text-error pb-0.5 font-bold">Days Net Slip</span>
          </div>
          <div className="absolute top-md right-md text-error">
            <span className="material-symbols-outlined text-[24px]">trending_up</span>
          </div>
        </div>

        <div className="bg-surface border border-surface-variant p-lg flex flex-col justify-between h-28">
          <span className="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold">
            Delayed Activities
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-3xl leading-none text-on-surface font-bold">
              {delayedCount}
            </span>
            <span className="font-body-sm text-xs text-error font-semibold">Critical Path Watch</span>
          </div>
        </div>

        <div className="bg-surface border border-surface-variant p-lg flex flex-col justify-between h-28">
          <span className="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold">
            On Track / Closed
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-3xl leading-none text-on-surface font-bold">
              {onTrackCount}
            </span>
            <span className="font-body-sm text-xs text-[#2E7D32] font-semibold">Healthy</span>
          </div>
        </div>

        <div className="bg-surface border border-surface-variant p-lg flex flex-col justify-between h-28">
          <span className="font-label-caps text-[11px] text-on-surface-variant uppercase font-bold">
            Confidence Average
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-3xl leading-none text-on-surface font-bold">92%</span>
            <span className="font-body-sm text-xs text-on-surface-variant">Validated</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-surface p-md border border-outline-variant shadow-sm flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm flex-1 min-w-[240px]">
          <span className="material-symbols-outlined text-tertiary">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Activity Code, Name, or Area..."
            className="w-full bg-surface-container-low border border-outline-variant p-2 text-xs font-body-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-md text-xs font-label-caps">
          <div className="flex items-center gap-1">
            <span className="text-on-surface-variant font-bold">Discipline:</span>
            <select
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              className="bg-surface-container-low border border-outline-variant p-1 font-body-sm text-xs"
            >
              <option value="all">All Disciplines</option>
              <option value="piping">Piping</option>
              <option value="civil">Civil</option>
              <option value="electrical">Electrical</option>
              <option value="mechanical">Mechanical</option>
              <option value="instrumentation">Instrumentation</option>
              <option value="hse">HSE</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-on-surface-variant font-bold">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-surface-container-low border border-outline-variant p-1 font-body-sm text-xs"
            >
              <option value="all">All Statuses</option>
              <option value="COMPLETED">Completed</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DELAYED">Delayed</option>
              <option value="NOT_STARTED">Not Started</option>
            </select>
          </div>
        </div>
      </div>

      {/* Gantt & Schedule Table */}
      <div className="bg-surface border border-surface-variant overflow-x-auto shadow-sm">
        <div className="min-w-[1250px]">
          {/* Header Row */}
          <div className="grid grid-cols-[90px_minmax(220px,1fr)_90px_85px_85px_85px_85px_85px_95px_70px_280px] gap-2 p-3 bg-surface-container border-b border-surface-variant font-label-caps text-[10px] text-on-surface-variant font-bold uppercase items-center">
            <div>ID</div>
            <div>Activity Name / Scope</div>
            <div>Discipline</div>
            <div>Plan Start</div>
            <div>Plan Finish</div>
            <div>Act Start</div>
            <div>Act Finish</div>
            <div>Variance</div>
            <div>Status</div>
            <div>Conf.</div>
            <div className="pl-3 border-l border-surface-variant font-bold">
              GANTT TIMELINE (AUG 20 – SEP 05)
            </div>
          </div>

          {/* Activity Rows */}
          <div className="divide-y divide-surface-variant font-mono-data text-xs">
            {filteredActivities.map((act) => {
              const isDelayed = act.status === 'DELAYED' || act.varianceDays > 0;
              const isCompleted = act.status === 'COMPLETED';
              const isInProgress = act.status === 'IN_PROGRESS';

              return (
                <div
                  key={act.id}
                  className="grid grid-cols-[90px_minmax(220px,1fr)_90px_85px_85px_85px_85px_85px_95px_70px_280px] gap-2 p-3 items-center hover:bg-surface-container-low transition-colors group"
                >
                  <div className="font-bold text-primary">{act.code}</div>

                  <div className="truncate font-body-sm font-bold text-on-surface pr-2" title={act.name}>
                    {act.name}
                    <span className="text-[10px] text-tertiary block font-normal truncate font-mono-data">
                      {act.area}
                    </span>
                  </div>

                  <div className="text-on-surface-variant font-medium text-[11px]">{act.discipline}</div>
                  <div className="text-tertiary">{act.planStart.slice(5)}</div>
                  <div className="text-tertiary">{act.planFinish.slice(5)}</div>
                  <div className="text-on-surface font-semibold">{act.actualStart ? act.actualStart.slice(5) : "—"}</div>
                  <div className="text-on-surface font-semibold">{act.actualFinish ? act.actualFinish.slice(5) : isInProgress ? "In Prog" : "—"}</div>

                  <div>
                    {act.varianceDays > 0 ? (
                      <span className="text-error font-bold bg-error-container/40 px-1.5 py-0.5">
                        +{act.varianceDays}d
                      </span>
                    ) : act.varianceDays === 0 ? (
                      <span className="text-[#2E7D32] font-bold bg-[#E8F5E9] px-1.5 py-0.5">0d</span>
                    ) : (
                      <span className="text-secondary font-mono-data">-</span>
                    )}
                  </div>

                  <div>
                    <span
                      className={`inline-block px-1.5 py-0.5 font-label-caps text-[9px] font-bold ${
                        isDelayed
                          ? 'bg-error-container text-on-error-container'
                          : isCompleted
                          ? 'bg-[#E8F5E9] text-[#2E7D32]'
                          : isInProgress
                          ? 'bg-primary-container text-on-primary-fixed'
                          : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {act.status}
                    </span>
                  </div>

                  <div className="font-bold">{act.confidence}%</div>

                  {/* Gantt Timeline Representation */}
                  <div className="pl-3 border-l border-surface-variant relative h-9 flex flex-col justify-center gap-1">
                    {/* Baseline Bar (Top, Gray) */}
                    <div className="relative w-full h-2 bg-surface-variant">
                      <div
                        className="absolute h-full bg-secondary opacity-70"
                        style={{
                          left: act.code.includes('021') ? '0%' : act.code.includes('1045') ? '35%' : act.code.includes('302') ? '20%' : '50%',
                          width: '35%'
                        }}
                        title={`Planned: ${act.planStart} to ${act.planFinish}`}
                      ></div>
                    </div>

                    {/* Actual Bar (Bottom, Yellow / Red) */}
                    <div className="relative w-full h-2.5 bg-surface-variant">
                      {act.actualStart && (
                        <div
                          className={`absolute h-full ${
                            isDelayed
                              ? 'bg-error caution-stripes'
                              : isCompleted
                              ? 'bg-[#2E7D32]'
                              : 'bg-primary'
                          }`}
                          style={{
                            left: act.code.includes('021') ? '0%' : act.code.includes('1045') ? '45%' : act.code.includes('302') ? '28%' : '55%',
                            width: `${Math.max(20, act.progress * 0.4)}%`
                          }}
                          title={`Actual: ${act.actualStart} to ${act.actualFinish || 'Ongoing'} (${act.progress}%)`}
                        ></div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Gantt Legend */}
      <div className="flex flex-wrap items-center justify-between text-xs font-mono-data text-tertiary bg-surface p-3 border border-outline-variant">
        <div className="flex items-center gap-md">
          <span className="font-label-caps font-bold text-on-surface">GANTT LEGEND:</span>
          <div className="flex items-center gap-1">
            <span className="w-3 h-2 bg-secondary inline-block"></span> Planned Baseline
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-2 bg-[#2E7D32] inline-block"></span> Completed On Schedule
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-2 bg-primary inline-block"></span> In Progress
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-2 bg-error caution-stripes inline-block"></span> Delayed / Critical Slip
          </div>
        </div>

        <span>Showing {filteredActivities.length} of {activities.length} L6 activities</span>
      </div>
    </div>
  );
}
