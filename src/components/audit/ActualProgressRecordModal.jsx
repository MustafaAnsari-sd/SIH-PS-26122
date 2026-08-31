import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ActualProgressRecordModal() {
  const { selectedProgressRecord, setSelectedProgressRecord, handleExportCSV, showToast } = useApp();

  if (!selectedProgressRecord) return null;

  const rec = selectedProgressRecord;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-surface border-2 border-outline-variant max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-inverse-surface text-white p-lg flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-md">
            <div className="w-10 h-10 bg-primary-container text-on-primary-fixed flex items-center justify-center font-mono-data font-bold">
              <span className="material-symbols-outlined text-[24px]">assignment</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-data text-xs bg-white/20 px-2 py-0.5 text-primary-container font-bold">
                  {rec.code || rec.id}
                </span>
                <span className="font-label-caps text-xs text-white/80 font-bold uppercase">
                  Structured Actual Progress Record
                </span>
              </div>
              <h2 className="font-h2 text-xl font-bold text-white mt-0.5">
                {rec.name}
              </h2>
            </div>
          </div>
          <button
            onClick={() => setSelectedProgressRecord(null)}
            className="text-white/60 hover:text-white p-1 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Modal Content (15 Attributes) */}
        <div className="p-lg overflow-y-auto flex flex-col gap-lg bg-surface">
          {/* Status & Confidence Badge Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-md p-md bg-surface-container border border-outline-variant/40">
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block font-bold uppercase">Status</span>
              <span className={`font-mono-data text-xs font-bold px-2 py-0.5 inline-block mt-1 ${
                rec.status === 'COMPLETED' ? 'bg-[#E8F5E9] text-[#2E7D32]' :
                rec.status === 'DELAYED' ? 'bg-error-container text-error font-bold' :
                'bg-primary-container/30 text-primary-fixed-variant'
              }`}>
                {rec.status}
              </span>
            </div>
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block font-bold uppercase">Confidence</span>
              <span className="font-mono-data text-sm font-bold text-[#2E7D32] mt-1 block">
                {rec.confidence || 96}% (High)
              </span>
            </div>
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block font-bold uppercase">Discipline</span>
              <span className="font-body-md text-xs font-bold text-on-surface mt-1 block">
                {rec.discipline}
              </span>
            </div>
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block font-bold uppercase">WBS Path</span>
              <span className="font-mono-data text-[10px] text-on-surface-variant mt-1 block truncate" title={rec.wbsPath}>
                {rec.wbsPath || "L6 Master Activity"}
              </span>
            </div>
          </div>

          {/* Core Schedule Variance Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            {/* Planned vs Actual Box */}
            <div className="p-md bg-surface-container-low border border-outline-variant flex flex-col gap-sm">
              <span className="font-label-caps text-xs text-on-surface font-bold uppercase flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">calendar_today</span>
                Schedule Dates Comparison
              </span>
              <div className="grid grid-cols-2 gap-sm text-xs font-mono-data">
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block">PLANNED DATES</span>
                  <span className="font-bold text-on-surface">{rec.planStart} → {rec.planFinish}</span>
                </div>
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block">ACTUAL DATES</span>
                  <span className="font-bold text-primary">{rec.actualStart || 'N/A'} → {rec.actualFinish || 'In Progress'}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-xs text-xs font-mono-data">
                <span className="text-tertiary">Schedule Deviation:</span>
                <span className={`font-bold ${rec.varianceDays > 0 ? 'text-error' : 'text-[#2E7D32]'}`}>
                  {rec.varianceDays > 0 ? `+${rec.varianceDays} days (DELAYED)` : '0 days (ON SCHEDULE)'}
                </span>
              </div>
            </div>

            {/* Delay Reason & Root Cause Box */}
            <div className="p-md bg-surface-container-low border border-outline-variant flex flex-col gap-sm">
              <span className="font-label-caps text-xs text-on-surface font-bold uppercase flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-error">warning</span>
                Delay Identification & Blocker
              </span>
              <div className="p-2.5 bg-surface border border-error/30 text-xs flex-1">
                <span className="font-label-caps text-[10px] text-error block font-bold">DETECTED ROOT CAUSE:</span>
                <p className="font-body-md text-sm text-on-surface mt-1 font-semibold">
                  {rec.delayReason || "None reported - executing within standard baseline tolerance."}
                </p>
              </div>
            </div>
          </div>

          {/* Field Provenance & Audit Trail Details */}
          <div className="bg-surface-container-lowest p-md border border-outline-variant flex flex-col gap-md">
            <span className="font-label-caps text-xs text-on-surface font-bold uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">policy</span>
              Chain of Custody & Field Provenance
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md text-xs">
              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Source Document</span>
                <span className="font-mono-data text-xs font-bold text-on-surface flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-secondary">description</span>
                  {rec.sourceDoc || "daily_progress_report.pdf"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Source Type</span>
                <span className="font-body-sm text-xs text-on-surface font-medium">
                  {rec.sourceType || "Daily Report (PDF)"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Extracted Execution Event</span>
                <span className="font-mono-data text-xs font-bold text-[#2E7D32]">
                  {rec.extractedEvent || "Completed on 16 Aug 2026"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Submitted By</span>
                <span className="font-body-sm text-xs text-on-surface font-medium">
                  {rec.submittedBy || "Foreman M. Rossi (Piping Supervisor)"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Submission Timestamp</span>
                <span className="font-mono-data text-xs text-on-surface">
                  {rec.timestamp || "2026-08-16 16:30"}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Planner Approval</span>
                <span className="font-mono-data text-xs text-primary font-bold">
                  {rec.plannerApproval || "Verified by J. Doe (Lead Planner)"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-surface-container p-md border-t border-outline-variant flex items-center justify-between">
          <span className="font-mono-data text-[11px] text-tertiary">
            PRIMA-P6 EPPM XML RECONCILED • ID: {rec.id}
          </span>
          <div className="flex items-center gap-sm">
            <button
              onClick={() => {
                handleExportCSV();
                showToast("Exported progress record to CSV");
              }}
              className="bg-surface border border-outline-variant px-md py-sm font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors"
            >
              EXPORT RECORD
            </button>
            <button
              onClick={() => setSelectedProgressRecord(null)}
              className="bg-primary text-on-primary px-lg py-sm font-label-caps text-xs font-bold hover:bg-on-surface transition-colors shadow-sm"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
