import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AuditTrail() {
  const { auditLog, handleExportCSV, setSelectedProgressRecord, activities } = useApp();
  const [selectedAudit, setSelectedAudit] = useState(auditLog[0] || null);

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-xs border-b border-surface-variant gap-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">policy</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              Project Audit Trail (Traceability &amp; Governance)
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Full chain of custody tracking raw supervisor inputs, AI entity normalization, confidence scores, and planner verifications.
          </p>
        </div>

        <div className="flex gap-xs">
          <button
            onClick={handleExportCSV}
            className="bg-primary text-on-primary px-md py-2 font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT AUDIT LOG
          </button>
        </div>
      </div>

      {/* Main Grid: Chain of Custody Detail Left vs Chronological List Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl">
        {/* Left Column: End-to-End Traceability Visualizer (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-lg bg-surface border border-outline-variant p-lg shadow-sm">
          {selectedAudit ? (
            <>
              {/* Record Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-xs border-b border-surface-variant gap-sm">
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-xs bg-surface-container px-2 py-0.5 border border-outline-variant font-bold">
                    RECORD: {selectedAudit.id}
                  </span>
                  <span className="font-h3 text-base font-bold text-on-surface">
                    {selectedAudit.activityId} — {selectedAudit.activityName}
                  </span>
                </div>

                <span className="bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] px-2 py-0.5 font-mono-data text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  {selectedAudit.status}
                </span>
              </div>

              {/* End-to-End Traceability Flow Box */}
              <div className="p-md bg-inverse-surface text-white border-l-4 border-primary-container shadow-md flex flex-col gap-sm">
                <span className="font-label-caps text-[10px] text-primary-container font-bold uppercase tracking-wider">
                  Complete Provenance Chain (Input → AI → Schedule Commit)
                </span>

                <div className="flex flex-col gap-2 font-mono-data text-xs">
                  {/* Step 1: Source */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-white/10 flex items-center justify-center text-[10px] font-bold">1</span>
                    <span className="text-tertiary-fixed">Source:</span>
                    <span className="text-white font-bold">{selectedAudit.sourceDoc}</span>
                    <span className="text-tertiary-fixed">({selectedAudit.discipline} • {selectedAudit.timestamp})</span>
                  </div>

                  {/* Step 2: Extraction */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-white/10 flex items-center justify-center text-[10px] font-bold">2</span>
                    <span className="text-tertiary-fixed">Extraction Engine:</span>
                    <span className="text-primary-container font-bold">Gemini 2.5 Multi-Discipline NER</span>
                  </div>

                  {/* Step 3: Schedule Match */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-white/10 flex items-center justify-center text-[10px] font-bold">3</span>
                    <span className="text-tertiary-fixed">Schedule Match:</span>
                    <span className="text-white font-bold">{selectedAudit.matchedNode}</span>
                  </div>

                  {/* Step 4: Confidence */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-white/10 flex items-center justify-center text-[10px] font-bold">4</span>
                    <span className="text-tertiary-fixed">Confidence Score:</span>
                    <span className="text-[#2E7D32] bg-[#E8F5E9] px-1.5 py-0.2 font-bold">{selectedAudit.confidence}%</span>
                  </div>

                  {/* Step 5: Planner Status */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-white/10 flex items-center justify-center text-[10px] font-bold">5</span>
                    <span className="text-tertiary-fixed">Planner Governance:</span>
                    <span className="text-white font-bold">{selectedAudit.finalAction}</span>
                  </div>

                  {/* Step 6: Master Schedule Update */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 bg-[#2E7D32] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span className="text-tertiary-fixed">Actual Finish Recorded:</span>
                    <span className="text-[#2E7D32] font-bold">16 Aug 2026 (Reconciled with Primavera P6)</span>
                  </div>
                </div>
              </div>

              {/* Raw Input Box */}
              <div className="flex flex-col gap-1 text-xs">
                <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
                  Original Field Statement (Raw Input)
                </span>
                <div className="p-md bg-surface-container-low border-l-4 border-l-primary border-t border-r border-b border-outline-variant">
                  <p className="font-body-md text-xs sm:text-sm text-on-surface italic font-bold">
                    "{selectedAudit.rawStatement}"
                  </p>
                </div>
              </div>

              {/* Logic Normalization Box */}
              <div className="flex flex-col gap-1 text-xs">
                <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
                  Extracted Logic &amp; Normalization
                </span>
                <div className="p-md bg-surface-container border border-outline-variant font-mono-data text-xs font-bold text-on-surface">
                  {selectedAudit.extractedLogic}
                </div>
              </div>

              {/* Verified By Footer */}
              <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between text-xs font-mono-data">
                <span className="text-tertiary">Signer / Engine: {selectedAudit.verifiedBy}</span>
                <button
                  onClick={() => {
                    const matchAct = activities.find((a) => a.id === selectedAudit.activityId || a.code === selectedAudit.activityId) || activities[0];
                    setSelectedProgressRecord(matchAct);
                  }}
                  className="text-primary font-bold hover:underline"
                >
                  OPEN 15-FIELD PROGRESS DRAWER →
                </button>
              </div>
            </>
          ) : (
            <div className="p-lg text-center font-mono-data text-tertiary">Select an audit record to inspect</div>
          )}
        </div>

        {/* Right Column: Chronological Audit Records (4 cols) */}
        <div className="xl:col-span-4 flex flex-col bg-surface border border-outline-variant shadow-sm h-full max-h-[640px]">
          <div className="p-md border-b border-surface-variant bg-surface-container-low flex justify-between items-center">
            <h3 className="font-h3 text-sm font-bold text-on-surface">Audit Records ({auditLog.length})</h3>
            <span className="material-symbols-outlined text-tertiary text-[20px]">history</span>
          </div>

          <div className="flex-1 overflow-y-auto p-md flex flex-col gap-sm divide-y divide-surface-variant">
            {auditLog.map((log) => {
              const isSelected = selectedAudit?.id === log.id;
              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedAudit(log)}
                  className={`p-3 transition-all cursor-pointer flex flex-col gap-1 ${
                    isSelected
                      ? 'bg-primary-container/20 border-l-4 border-primary'
                      : 'hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono-data">
                    <span className="font-bold text-primary">{log.activityId}</span>
                    <span className="text-tertiary text-[10px]">{log.timestamp}</span>
                  </div>

                  <span className="font-body-md text-xs font-bold text-on-surface truncate">
                    {log.activityName}
                  </span>

                  <div className="flex items-center justify-between text-[10px] font-mono-data text-tertiary mt-1">
                    <span>{log.discipline}</span>
                    <span className="text-[#2E7D32] font-bold">{log.confidence}% Conf</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
