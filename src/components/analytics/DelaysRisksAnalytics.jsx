import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function DelaysRisksAnalytics() {
  const { delaysAndRisks, handleExportCSV, showToast, triggerConfetti } = useApp();

  const [showMitigationModal, setShowMitigationModal] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState(null);
  const [mitigationText, setMitigationText] = useState("");

  const handleCreatePlan = (risk) => {
    setSelectedRisk(risk);
    setMitigationText(risk?.recommendedAction || "Mobilize secondary rough-terrain crane to Unit 2 and authorize overtime for certified jointers.");
    setShowMitigationModal(true);
  };

  const handleSavePlan = () => {
    setShowMitigationModal(false);
    showToast("Mitigation plan dispatched to Piping and Electrical Package Managers!");
    triggerConfetti();
  };

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-xs border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">analytics</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-background font-bold tracking-tight">
              Delays &amp; Risks Analytics
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Real-time root cause attribution, schedule variance trends, and predictive risk signals across the Integrated Refinery project.
          </p>
        </div>

        <div className="flex flex-wrap gap-xs">
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-outline-variant text-on-surface px-md py-2 font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT ANALYTICS
          </button>
          <button
            onClick={() => handleCreatePlan(delaysAndRisks.aiRiskSignals[0])}
            className="bg-primary-container text-on-primary-fixed px-md py-2 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add_alert</span>
            CREATE MITIGATION PLAN
          </button>
        </div>
      </div>

      {/* 3 Analytics Columns: Delay Causes Breakdown, Critical Path Slippage, AI Risk Signals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-lg">
        {/* Col 1: Delay Causes Breakdown (Chart & List) (4 cols) */}
        <div className="lg:col-span-4 bg-surface p-lg shadow-sm flex flex-col gap-md border border-outline-variant min-h-[460px]">
          <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-base text-on-surface font-bold">Delay Cause Distribution</h2>
            <span className="font-mono-data text-xs text-error font-bold">78 TOTAL EVENTS</span>
          </div>

          <div className="flex flex-col gap-sm flex-1 overflow-y-auto">
            {delaysAndRisks.causes.map((c) => (
              <div key={c.name} className="flex flex-col gap-1 p-2 bg-surface-container-low border border-outline-variant/30">
                <div className="flex items-center justify-between text-xs font-mono-data">
                  <span className="font-bold text-on-surface">{c.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-tertiary">{c.count} incidents</span>
                    <span className="font-bold text-error">{c.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-surface-variant relative overflow-hidden">
                  <div
                    className="h-full bg-inverse-surface"
                    style={{ width: `${c.pct * 2.5}%`, backgroundColor: c.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-2 bg-error-container/30 border border-error/30 text-xs font-mono-data text-error font-bold">
            Primary Bottleneck: Crane unavailability (32% of all delays)
          </div>
        </div>

        {/* Col 2: Active Critical Path Delays (4 cols) */}
        <div className="lg:col-span-4 bg-surface p-lg shadow-sm flex flex-col gap-md border border-outline-variant min-h-[460px]">
          <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-base text-on-surface font-bold">Critical Path Slippages</h2>
            <span className="bg-error text-white font-mono-data text-[10px] px-2 py-0.5 font-bold">
              {delaysAndRisks.activeCriticalDelays} ACTIVE
            </span>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-sm">
            <div className="p-3 bg-surface-container-low border-l-4 border-error border-t border-r border-b border-outline-variant/30 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-xs font-bold text-primary">PIP-101 (Piping)</span>
                <span className="font-mono-data text-xs font-bold text-error">+2 DAYS SLIP</span>
              </div>
              <p className="font-body-md text-xs font-bold text-on-surface">
                Erect Line 24"-XX (Crude Overhead Line)
              </p>
              <span className="font-mono-data text-[11px] text-error">
                Root Cause: Crane unavailable during morning shift
              </span>
            </div>

            <div className="p-3 bg-surface-container-low border-l-4 border-[#F57F17] border-t border-r border-b border-outline-variant/30 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-xs font-bold text-primary">ELE-202 (Electrical)</span>
                <span className="font-mono-data text-xs font-bold text-[#F57F17]">+1 DAY SLIP</span>
              </div>
              <p className="font-body-md text-xs font-bold text-on-surface">
                Power Cable Pulling (MV Feeder Cables 11kV)
              </p>
              <span className="font-mono-data text-[11px] text-[#F57F17]">
                Root Cause: Manpower shortage (12/16 electricians deployed)
              </span>
            </div>

            <div className="p-3 bg-surface-container-low border-l-4 border-error border-t border-r border-b border-outline-variant/30 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-xs font-bold text-primary">CIV-302 (Civil)</span>
                <span className="font-mono-data text-xs font-bold text-error">+1 DAY SLIP</span>
              </div>
              <p className="font-body-md text-xs font-bold text-on-surface">
                Equipment Foundation Reboiler Base Pour
              </p>
              <span className="font-mono-data text-[11px] text-error">
                Root Cause: Weather (Rain interruption during final pour)
              </span>
            </div>
          </div>
        </div>

        {/* Col 3: AI Predictive Risk Signals (4 cols) */}
        <div className="lg:col-span-4 bg-surface p-lg shadow-sm flex flex-col gap-md border border-outline-variant min-h-[460px]">
          <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
            <h2 className="font-h3 text-base text-on-surface font-bold">Predictive Risk Signals</h2>
            <span className="font-mono-data text-xs text-primary font-bold">AI FORECASTING</span>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-sm">
            {delaysAndRisks.aiRiskSignals.map((rsk) => (
              <div
                key={rsk.id}
                onClick={() => handleCreatePlan(rsk)}
                className="p-3 bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 transition-colors cursor-pointer flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-[10px] font-bold text-tertiary">{rsk.id}</span>
                  <span className="font-mono-data text-[10px] bg-error text-white px-1.5 py-0.2 font-bold">
                    {rsk.impact}
                  </span>
                </div>
                <h4 className="font-h3 text-xs font-bold text-on-surface">{rsk.title}</h4>
                <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-2">
                  {rsk.description}
                </p>
                <span className="font-mono-data text-[10px] text-primary font-bold mt-1">
                  Action: {rsk.recommendedAction}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mitigation Modal */}
      {showMitigationModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface border-2 border-outline-variant max-w-lg w-full p-lg shadow-2xl flex flex-col gap-md">
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
              <h3 className="font-h3 text-base font-bold text-on-surface">
                Create Schedule Recovery &amp; Mitigation Plan
              </h3>
              <button onClick={() => setShowMitigationModal(false)} className="text-secondary hover:text-black">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-sm text-xs">
              <span className="font-label-caps font-bold">Targeted Issue:</span>
              <div className="p-2 bg-surface-container font-mono-data font-bold">
                {selectedRisk?.title || "Crane Bottleneck Recovery"}
              </div>

              <span className="font-label-caps font-bold mt-2">Recovery Directives:</span>
              <textarea
                rows={3}
                value={mitigationText}
                onChange={(e) => setMitigationText(e.target.value)}
                className="bg-surface-container-low border border-outline-variant p-2 font-body-sm text-xs font-medium focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-sm pt-xs border-t border-surface-variant">
              <button
                onClick={() => setShowMitigationModal(false)}
                className="bg-surface border border-outline-variant px-md py-2 font-label-caps text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePlan}
                className="bg-primary text-on-primary px-lg py-2 font-label-caps text-xs font-bold hover:bg-black shadow-sm"
              >
                Dispatch Mitigation Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
