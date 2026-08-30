import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AuditTrail() {
  const { auditLog, handleExportCSV } = useApp();
  const [selectedAudit, setSelectedAudit] = useState(auditLog[0] || null);

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-md border-b border-surface-variant gap-md">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
            Project Audit Trail
          </h1>
          <p className="font-body-lg text-sm text-on-surface-variant mt-xs">
            Traceable history of AI extractions, confidence scores, and planner verifications for master schedule compliance.
          </p>
        </div>
        <div className="flex gap-sm">
          <button
            onClick={handleExportCSV}
            className="bg-primary text-on-primary px-md py-sm font-label-caps text-xs font-bold hover:bg-black transition-colors flex items-center gap-xs shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT AUDIT LOG
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl">
        {/* Left Column: Chain of Custody Detail (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-lg bg-surface-container border border-surface-variant p-xl shadow-sm relative overflow-hidden">
          {selectedAudit ? (
            <>
              <div className="flex justify-between items-center pb-md border-b border-surface-variant">
                <div className="flex items-center gap-md">
                  <span className="font-label-caps text-[11px] text-on-surface-variant px-2 py-0.5 bg-surface border border-outline-variant font-bold">
                    AUDIT RECORD: {selectedAudit.id}
                  </span>
                  <span className="font-h3 text-xl text-on-surface font-bold">
                    {selectedAudit.activityId} — {selectedAudit.activityName}
                  </span>
                </div>
                <span className="bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] px-2 py-0.5 font-label-caps text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  {selectedAudit.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="flex flex-col gap-1">
                  <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase">
                    Source Document
                  </span>
                  <div className="flex items-center gap-2 p-2 bg-surface border border-outline-variant text-xs font-mono-data font-bold">
                    <span className="material-symbols-outlined text-secondary text-[18px]">description</span>
                    <span>{selectedAudit.sourceDoc}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase">
                    Logged Timestamp
                  </span>
                  <div className="p-2 bg-surface border border-outline-variant text-xs font-mono-data">
                    {selectedAudit.timestamp}
                  </div>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">format_quote</span>
                    Original Field Statement (Raw Input)
                  </span>
                  <div className="p-md bg-surface border-l-4 border-l-primary border-t border-r border-b border-surface-variant">
                    <p className="font-body-md text-sm text-on-surface italic font-medium">
                      "{selectedAudit.rawStatement}"
                    </p>
                  </div>
                </div>

                {/* AI Extracted Logic Box */}
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <div className="flex gap-md relative">
                    <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline-variant shrink-0 mt-4 shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[22px]">smart_toy</span>
                    </div>
                    <div className="flex-1 bg-surface border border-surface-variant p-md shadow-sm">
                      <span className="font-label-caps text-[10px] text-on-surface-variant mb-2 block font-bold uppercase">
                        AI Extracted Logic & Normalization
                      </span>
                      <div className="font-mono-data text-xs text-on-surface bg-surface-container-low p-2 border border-outline-variant mb-3 font-semibold">
                        {selectedAudit.extractedLogic}
                      </div>
                      <div className="grid grid-cols-2 gap-md pt-2 border-t border-surface-variant text-xs font-mono-data">
                        <div>
                          <span className="text-tertiary block text-[10px] font-label-caps">MATCHED NODE</span>
                          <span className="font-bold text-on-surface">{selectedAudit.matchedNode}</span>
                        </div>
                        <div>
                          <span className="text-tertiary block text-[10px] font-label-caps">CONFIDENCE</span>
                          <span className="font-bold text-[#2E7D32]">{selectedAudit.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Sign-off Box */}
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <div className="flex gap-md relative">
                    <div className="w-10 h-10 bg-surface flex items-center justify-center border border-outline-variant shrink-0 mt-2 shadow-sm">
                      <span className="material-symbols-outlined text-secondary text-[22px]">person</span>
                    </div>
                    <div className="flex-1 bg-surface border border-surface-variant p-md shadow-sm">
                      <span className="font-label-caps text-[10px] text-on-surface-variant mb-1 block font-bold uppercase">
                        Master Schedule Commit & Governance
                      </span>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-body-md font-bold text-on-surface">
                          {selectedAudit.finalAction}
                        </span>
                        <span className="font-mono-data text-[11px] text-tertiary">
                          Signer: {selectedAudit.verifiedBy}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="p-lg text-center font-mono-data text-tertiary">Select an audit record to inspect</div>
          )}
        </div>

        {/* Right Column: Chronological Audit Log (4 cols) */}
        <div className="xl:col-span-4 flex flex-col bg-surface border border-surface-variant shadow-sm h-full max-h-[640px]">
          <div className="p-md border-b border-surface-variant bg-surface-container-low flex justify-between items-center">
            <h3 className="font-h3 text-base text-on-surface font-bold">Chronological Audit Log</h3>
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">history</span>
          </div>

          <div className="flex-1 overflow-y-auto p-md flex flex-col gap-sm divide-y divide-surface-variant">
            {auditLog.map((log) => {
              const isSelected = selectedAudit?.id === log.id;
              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedAudit(log)}
                  className={`p-3 transition-colors cursor-pointer flex flex-col gap-1 ${
                    isSelected ? 'bg-primary-container/20 border-l-4 border-primary' : 'hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono-data">
                    <span className="font-bold text-primary">{log.activityId}</span>
                    <span className="text-tertiary text-[10px]">{log.timestamp.slice(12)}</span>
                  </div>
                  <span className="font-body-sm text-xs font-bold text-on-surface truncate">
                    {log.activityName}
                  </span>
                  <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-1 italic">
                    "{log.rawStatement}"
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-mono-data text-tertiary pt-1">
                    <span>{log.discipline}</span>
                    <span className="text-[#2E7D32] font-bold">{log.confidence}% Conf.</span>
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
