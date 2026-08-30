import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function DelaysRisksAnalytics() {
  const { delaysAndRisks, handleExportCSV, showToast, triggerConfetti } = useApp();

  const [showMitigationModal, setShowMitigationModal] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);
  const [mitigationText, setMitigationText] = useState("");

  const handleCreatePlan = (risk) => {
    setSelectedRisk(risk);
    setMitigationText(risk.recommendedAction || "Authorize shift overtime and expedite supplier expediting visit.");
    setShowMitigationModal(true);
  };

  const handleSavePlan = () => {
    setShowMitigationModal(false);
    showToast("Mitigation plan created and dispatched to discipline package managers!");
    triggerConfetti();
  };

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-md border-b border-surface-variant">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-background font-bold tracking-tight">
            Delays &amp; Risks Analytics
          </h1>
          <p className="font-body-lg text-sm text-on-surface-variant mt-xs max-w-2xl">
            Real-time analysis of schedule variance, discipline distribution, and AI-identified systemic risks across the site.
          </p>
        </div>
        <div className="flex flex-wrap gap-sm">
          <button
            onClick={handleExportCSV}
            className="bg-surface-container-high text-on-surface px-md py-sm font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-xs border border-outline-variant"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT REPORT
          </button>
          <button
            onClick={() => handleCreatePlan(delaysAndRisks.aiRiskSignals[0])}
            className="bg-primary-container text-on-primary-fixed px-md py-sm font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors flex items-center gap-xs shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add_alert</span>
            CREATE MITIGATION PLAN
          </button>
        </div>
      </div>

      {/* Main 3-Column Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-lg">
        {/* Col 1: Critical Delays (4 cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-lg shadow-sm flex flex-col gap-md border border-outline-variant/40 min-h-[460px]">
          <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-lg text-on-surface font-bold">Critical Path Delays</h2>
            <span className="bg-error-container text-on-error-container px-2 py-0.5 font-mono-data text-xs font-bold">
              {delaysAndRisks.activeCriticalDelays} ACTIVE
            </span>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-sm pr-1">
            <div className="bg-surface-container p-3 hover:bg-surface-container-high transition-colors cursor-pointer border-l-4 border-error">
              <div className="flex items-start justify-between mb-xs">
                <h3 className="font-body-md text-sm font-bold text-on-surface">Piping Area A - Line 24"-XX</h3>
                <span className="font-mono-data text-xs text-error font-bold">+3 DAYS</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant mt-sm text-xs">
                <span className="font-mono-data text-[11px] text-tertiary">ACT-PIP-1045</span>
                <span className="font-body-sm flex items-center gap-1 text-error font-semibold">
                  <span className="material-symbols-outlined text-[14px]">inventory_2</span> Material Spool Lag
                </span>
              </div>
            </div>

            <div className="bg-surface-container p-3 hover:bg-surface-container-high transition-colors cursor-pointer border-l-4 border-[#F57F17]">
              <div className="flex items-start justify-between mb-xs">
                <h3 className="font-body-md text-sm font-bold text-on-surface">Foundation F-102 Reboiler</h3>
                <span className="font-mono-data text-xs text-[#F57F17] font-bold">+2 DAYS</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant mt-sm text-xs">
                <span className="font-mono-data text-[11px] text-tertiary">ACT-CIV-021</span>
                <span className="font-body-sm flex items-center gap-1 text-[#F57F17] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">cloud</span> Weather Shift
                </span>
              </div>
            </div>

            <div className="bg-surface-container p-3 hover:bg-surface-container-high transition-colors cursor-pointer border-l-4 border-error">
              <div className="flex items-start justify-between mb-xs">
                <h3 className="font-body-md text-sm font-bold text-on-surface">Cable Tray Area B Substation</h3>
                <span className="font-mono-data text-xs text-error font-bold">+4 DAYS</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant mt-sm text-xs">
                <span className="font-mono-data text-[11px] text-tertiary">ACT-ELE-302</span>
                <span className="font-body-sm flex items-center gap-1 text-error font-semibold">
                  <span className="material-symbols-outlined text-[14px]">groups</span> Manpower Deficit
                </span>
              </div>
            </div>

            <div className="bg-surface-container p-3 hover:bg-surface-container-high transition-colors cursor-pointer border-l-4 border-[#F57F17]">
              <div className="flex items-start justify-between mb-xs">
                <h3 className="font-body-md text-sm font-bold text-on-surface">Golden Joint Transfer Line</h3>
                <span className="font-mono-data text-xs text-[#F57F17] font-bold">+2 DAYS</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant mt-sm text-xs">
                <span className="font-mono-data text-[11px] text-tertiary">ACT-PIP-1052</span>
                <span className="font-body-sm flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[14px]">science</span> NDT Re-test
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Discipline Distribution (4 cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-lg shadow-sm flex flex-col border border-outline-variant/40 min-h-[460px]">
          <div className="flex items-center justify-between mb-md pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-lg text-on-surface font-bold">Discipline Distribution</h2>
            <span className="font-mono-data text-xs text-tertiary">14 TOTAL DELAYS</span>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center relative py-4">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" fill="transparent" stroke="#EEEEEE" strokeWidth="14"></circle>
              {/* Piping: 60% */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="transparent"
                stroke="#1A1C1C"
                strokeWidth="14"
                strokeDasharray="238.7"
                strokeDashoffset="95.5"
              ></circle>
              {/* Civil: 30% */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="transparent"
                stroke="#5C5F60"
                strokeWidth="14"
                strokeDasharray="238.7"
                strokeDashoffset="167.1"
                transform="rotate(216 50 50)"
              ></circle>
              {/* Electrical: 10% */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="transparent"
                stroke="#FFD700"
                strokeWidth="14"
                strokeDasharray="238.7"
                strokeDashoffset="214.8"
                transform="rotate(324 50 50)"
              ></circle>
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-h1 text-4xl font-bold text-on-surface leading-none">14</span>
              <span className="font-label-caps text-[10px] text-on-surface-variant font-bold mt-1">
                DELAY EVENTS
              </span>
            </div>
          </div>

          <div className="mt-md flex flex-col gap-2 font-mono-data text-xs border-t border-surface-variant pt-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#1A1C1C]"></div>
                <span className="font-body-sm text-on-surface font-semibold">Piping & Piperacks</span>
              </div>
              <span className="font-bold text-on-surface">60% (8)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#5C5F60]"></div>
                <span className="font-body-sm text-on-surface font-semibold">Civil & Foundations</span>
              </div>
              <span className="font-bold text-on-surface">30% (4)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FFD700]"></div>
                <span className="font-body-sm text-on-surface font-semibold">Electrical & Substation</span>
              </div>
              <span className="font-bold text-on-surface">10% (2)</span>
            </div>
          </div>
        </div>

        {/* Col 3: Primary Root Causes Pareto (4 cols) */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-lg shadow-sm flex flex-col border border-outline-variant/40 min-h-[460px]">
          <div className="flex items-center justify-between mb-md pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-lg text-on-surface font-bold">Root Cause Pareto</h2>
            <span className="font-mono-data text-xs text-tertiary">SITE LOG ANALYSIS</span>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-3">
            {delaysAndRisks.causes.map((c) => (
              <div key={c.name} className="flex flex-col gap-1">
                <div className="flex justify-between items-end text-xs font-mono-data">
                  <span className="font-body-sm text-on-surface font-bold">{c.name}</span>
                  <span className="font-bold text-on-surface">{c.pct}%</span>
                </div>
                <div className="h-2.5 w-full bg-surface-container relative overflow-hidden">
                  <div
                    className="h-full transition-all duration-700"
                    style={{ width: `${c.pct}%`, backgroundColor: c.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-md pt-2 text-[11px] font-mono-data text-tertiary border-t border-surface-variant">
            * 63% of site delays stem from manpower deficits and pipe spool staging lag.
          </div>
        </div>
      </div>

      {/* AI Risk Signals */}
      <div className="flex flex-col gap-md mt-md">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
          <h2 className="font-h2 text-xl font-bold text-on-background">
            AI Early-Warning Risk Signals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {delaysAndRisks.aiRiskSignals.map((signal) => (
            <div
              key={signal.id}
              className="bg-surface-container-lowest p-lg shadow-sm border-l-4 flex flex-col justify-between transition-transform hover:-translate-y-1"
              style={{ borderLeftColor: signal.color }}
            >
              <div>
                <div className="flex items-center justify-between mb-sm">
                  <span className="font-mono-data text-[10px] text-tertiary">{signal.id}</span>
                  <span
                    className="font-mono-data text-[10px] font-bold px-2 py-0.5"
                    style={{ backgroundColor: `${signal.color}20`, color: signal.color }}
                  >
                    IMPACT: {signal.impact}
                  </span>
                </div>

                <h3 className="font-h3 text-base text-on-surface font-bold mb-xs">{signal.title}</h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed mb-md">
                  {signal.description}
                </p>
              </div>

              <div className="pt-md border-t border-surface-variant flex items-center justify-between">
                <span className="font-mono-data text-[11px] text-tertiary">CONFIDENCE: {signal.confidence}%</span>
                <button
                  onClick={() => handleCreatePlan(signal)}
                  className="font-label-caps text-xs font-bold text-primary hover:underline"
                >
                  MITIGATE →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mitigation Modal */}
      {showMitigationModal && selectedRisk && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-md animate-fade-in">
          <div className="bg-surface p-lg border-2 border-primary max-w-lg w-full shadow-2xl flex flex-col gap-md">
            <div className="flex justify-between items-center pb-sm border-b border-surface-variant">
              <h3 className="font-h3 text-lg font-bold text-on-surface">Create Actionable Mitigation Plan</h3>
              <button onClick={() => setShowMitigationModal(false)} className="text-secondary hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant text-xs">
              <span className="text-tertiary block font-label-caps uppercase font-bold">Target Risk Signal:</span>
              <span className="font-bold text-on-surface block mt-1">{selectedRisk.title}</span>
              <p className="text-on-surface-variant mt-1 text-[11px]">{selectedRisk.description}</p>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-xs text-on-surface font-bold">Proposed Corrective Action:</label>
              <textarea
                rows={3}
                value={mitigationText}
                onChange={(e) => setMitigationText(e.target.value)}
                className="w-full p-2 bg-surface-container-lowest border border-outline-variant text-xs font-body-sm"
              />
            </div>

            <div className="flex justify-end gap-sm mt-md">
              <button
                onClick={() => setShowMitigationModal(false)}
                className="bg-surface border border-outline-variant px-md py-sm font-label-caps text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePlan}
                className="bg-primary text-on-primary px-lg py-sm font-label-caps text-xs font-bold hover:bg-black shadow-sm"
              >
                Dispatch Mitigation Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
