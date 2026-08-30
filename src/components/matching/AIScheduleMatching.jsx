import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AIScheduleMatching() {
  const {
    activeMatchingItem,
    activities,
    acceptReviewItem,
    setActiveTab,
    showToast,
    triggerConfetti
  } = useApp();

  const [threshold, setThreshold] = useState(85);
  const [selectedCandidateId, setSelectedCandidateId] = useState(activeMatchingItem.primaryMatch?.id || "PIP-1045");
  const [matchAccepted, setMatchAccepted] = useState(false);

  const handleAcceptMatch = () => {
    setMatchAccepted(true);
    showToast(`Match committed to master schedule node ${selectedCandidateId}`);
    triggerConfetti();
  };

  return (
    <div className="flex flex-col w-full gap-xl max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md pb-md border-b border-surface-variant">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-background font-bold tracking-tight">
            AI Schedule Matching
          </h1>
          <p className="font-body-lg text-sm text-on-surface-variant mt-1">
            Semantic analysis & alignment of daily field reports to master WBS schedule (L5/L6 nodes).
          </p>
        </div>
        <div className="flex items-center gap-md">
          <div className="flex items-center gap-xs text-on-surface-variant bg-surface p-2 border border-outline-variant text-xs">
            <span className="material-symbols-outlined text-[18px] text-primary">psychology</span>
            <span className="font-label-caps font-bold">
              AI Matching Engine: <span className="text-primary">Active</span>
            </span>
          </div>
          <div className="flex items-center gap-xs text-on-surface-variant bg-surface p-2 border border-outline-variant text-xs font-mono-data">
            <span className="material-symbols-outlined text-[18px] text-secondary">sync</span>
            <span>Threshold: {threshold}%</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
        {/* Left Column: Input, Primary Match & Alternatives (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-lg">
          {/* Input & Engine Flow */}
          <div className="bg-surface shadow-sm relative overflow-hidden border border-outline-variant/40">
            <div className="p-lg relative">
              <div className="flex items-center justify-between mb-sm">
                <span className="font-label-caps text-xs text-tertiary font-bold uppercase">
                  Ingested Field Report Input
                </span>
                <span className="font-mono-data text-xs text-on-surface-variant bg-surface-variant px-2 py-0.5 font-bold">
                  {activeMatchingItem.inputReportCode || "FR-20240524-A"}
                </span>
              </div>
              <div className="font-body-lg text-base text-on-surface pl-md border-l-4 border-primary font-medium bg-surface-container-low p-3">
                "{activeMatchingItem.rawText}"
              </div>
            </div>

            {/* Matching Engine Connector */}
            <div className="h-12 flex items-center justify-center relative bg-surface-container-lowest">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-px h-full bg-outline-variant border-dashed border-l"></div>
              </div>
              <div className="bg-surface-container border border-outline-variant rounded-full p-2 relative z-10 animate-spin-slow">
                <span className="material-symbols-outlined text-primary text-[22px]">model_training</span>
              </div>
            </div>

            {/* Main Match Card */}
            <div className="p-lg bg-surface relative z-10 border-t border-outline/10">
              <div className="flex items-start justify-between mb-md">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary text-[24px] material-symbols-fill">
                    check_circle
                  </span>
                  <span className="font-h3 text-xl text-on-surface font-bold tracking-tight">
                    Primary Match Identified
                  </span>
                </div>
                <div className="bg-primary/10 px-md py-1 flex items-center gap-sm border border-primary/20">
                  <span className="font-mono-data text-base text-primary font-bold">
                    {activeMatchingItem.confidence}%
                  </span>
                  <span className="font-label-caps text-[10px] text-primary uppercase font-bold">Confidence</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-md mb-lg">
                <div className="flex flex-col gap-xs">
                  <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Activity ID</span>
                  <span className="font-mono-data text-xs text-on-surface font-bold bg-surface-variant w-fit px-2 py-1">
                    {activeMatchingItem.primaryMatch?.code || "PIP-1045"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs md:col-span-2">
                  <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Master Schedule Node</span>
                  <span className="font-body-md text-sm text-on-surface font-bold truncate">
                    {activeMatchingItem.primaryMatch?.name || "Erect Line 24\"-XX"}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Discipline / Area</span>
                  <span className="font-body-sm text-xs text-on-surface-variant font-semibold">
                    {activeMatchingItem.primaryMatch?.discipline || "Piping"} / {activeMatchingItem.area || "Area A"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-md bg-surface-container-low p-md mb-lg border border-outline-variant/30 text-xs">
                <span className="material-symbols-outlined text-primary text-[18px]">info</span>
                <p className="font-body-sm text-on-surface-variant">
                  {activeMatchingItem.matchReason}
                </p>
              </div>

              <div className="flex flex-wrap gap-md">
                <button
                  onClick={handleAcceptMatch}
                  disabled={matchAccepted}
                  className="bg-primary text-on-primary font-label-caps text-xs px-lg py-sm font-bold hover:bg-on-surface hover:text-white transition-colors flex items-center gap-sm shadow-sm disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-[18px]">done_all</span>
                  {matchAccepted ? 'MATCH ACCEPTED & COMMITTED' : 'ACCEPT PRIMARY MATCH'}
                </button>
                <button
                  onClick={() => setActiveTab('review-queue')}
                  className="bg-inverse-surface text-white font-label-caps text-xs px-lg py-sm font-bold hover:bg-black transition-colors flex items-center gap-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                  SEND TO REVIEW QUEUE
                </button>
              </div>
            </div>
          </div>

          {/* Alternative Candidates Section */}
          <div className="bg-surface shadow-sm p-lg border border-outline-variant/40">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-label-caps text-xs text-tertiary font-bold uppercase">
                Alternative Schedule Candidates (Similarity Ranking)
              </h3>
              <span className="font-mono-data text-[11px] text-tertiary">3 CANDIDATES EVALUATED</span>
            </div>

            <div className="flex flex-col divide-y divide-outline/10">
              {activeMatchingItem.alternatives.map((cand, idx) => (
                <div
                  key={cand.id || idx}
                  className="grid grid-cols-[auto_1fr_auto] gap-md items-center py-3 hover:bg-surface-container-low transition-colors px-2"
                >
                  <div className="w-7 h-7 rounded-full bg-surface-variant flex items-center justify-center font-mono-data text-xs text-on-surface-variant font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="font-body-md text-sm text-on-surface font-bold">{cand.name}</div>
                    <div className="font-mono-data text-xs text-tertiary">{cand.id}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="font-mono-data text-xs font-bold text-on-surface">{cand.confidence}%</span>
                    <div className="w-24 h-1.5 bg-surface-variant relative overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-secondary"
                        style={{ width: `${cand.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Ambiguous Review Alert & Confidence Distribution (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-lg">
          {/* Needs Review Alert Card */}
          <div className="bg-[#FFF8E1] border-l-4 border-error shadow-sm p-lg">
            <div className="flex items-center gap-sm mb-md text-error">
              <span className="material-symbols-outlined text-[24px]">warning</span>
              <h2 className="font-h3 text-lg font-bold tracking-tight">Ambiguity Resolution Required</h2>
            </div>
            <div className="mb-md">
              <span className="font-label-caps text-[10px] text-on-surface-variant block mb-xs font-bold uppercase">
                Ambiguous Report Input
              </span>
              <div className="font-body-md text-xs text-on-surface italic bg-white/70 p-2 border border-outline-variant/30">
                "Pump installation and alignment completed in shelter."
              </div>
            </div>
            <div className="mb-lg">
              <span className="font-label-caps text-[10px] text-on-surface-variant block mb-sm font-bold uppercase">
                Conflicting Tag Candidates:
              </span>
              <div className="flex flex-col gap-1.5 font-mono-data text-xs">
                <div className="flex items-center justify-between p-1.5 bg-white/80 border border-outline-variant/20">
                  <span>MEC-210: P-101 (Area B)</span>
                  <span className="text-error font-bold">61%</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-white/80 border border-outline-variant/20">
                  <span>MEC-211: P-102 (Area B)</span>
                  <span className="text-error font-bold">58%</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-white/80 border border-outline-variant/20">
                  <span>MEC-212: P-103 (Area C)</span>
                  <span className="text-error font-bold">54%</span>
                </div>
              </div>
            </div>
            <div className="flex gap-sm">
              <button
                onClick={() => setActiveTab('review-queue')}
                className="flex-1 bg-inverse-surface text-white font-label-caps text-xs py-2 font-bold hover:bg-black transition-colors"
              >
                OPEN IN REVIEW QUEUE
              </button>
            </div>
          </div>

          {/* Threshold Tuning Card */}
          <div className="bg-surface shadow-sm p-lg border border-outline-variant/40 flex flex-col gap-md">
            <h3 className="font-label-caps text-xs text-on-surface font-bold uppercase">
              AI Matching Threshold Tuner
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between font-mono-data text-xs">
                <span>Auto-Match Threshold:</span>
                <span className="font-bold text-primary">{threshold}%</span>
              </div>
              <input
                type="range"
                min="60"
                max="95"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="accent-primary w-full cursor-pointer"
              />
              <div className="flex justify-between font-mono-data text-[10px] text-tertiary">
                <span>Aggressive (60%)</span>
                <span>Standard (85%)</span>
                <span>Strict (95%)</span>
              </div>
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant mt-2 border-t border-surface-variant pt-2">
              Activities scoring above <strong>{threshold}%</strong> are automatically linked to Primavera P6. Lower-confidence items are held in the Planner Review Queue.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
