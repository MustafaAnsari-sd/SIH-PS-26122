import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AIScheduleMatching() {
  const {
    activeMatchingItem,
    activities,
    acceptReviewItem,
    setActiveTab,
    setSelectedProgressRecord,
    showToast,
    triggerConfetti
  } = useApp();

  const [threshold, setThreshold] = useState(85);
  const [selectedCandidateCode, setSelectedCandidateCode] = useState("PIP-101");
  const [matchAccepted, setMatchAccepted] = useState(false);

  const primaryActivity = activities.find((a) => a.id === "PIP-101" || a.code === "PIP-101") || activities[0];

  const handleAcceptMatch = () => {
    setMatchAccepted(true);
    showToast(`Semantic Match committed: "24 inch XX spool erection" → PIP-101`);
    triggerConfetti();
  };

  const candidatesList = [
    {
      code: "PIP-101",
      name: "Erect Line 24\"-XX (Crude Overhead Line)",
      area: "Unit 2 - Piperack 101",
      discipline: "Piping",
      confidence: 96,
      selected: selectedCandidateCode === "PIP-101",
      reasons: "High cosine similarity on line diameter (24\"), line tag (XX), discipline (Piping), and action verb (erection → erect)."
    },
    {
      code: "PIP-104",
      name: "Erect Line 30\"-YY (Main Flare Header)",
      area: "Unit 2 - Flare Corridor",
      discipline: "Piping",
      confidence: 58,
      selected: selectedCandidateCode === "PIP-104",
      reasons: "Matched verb (erection) and discipline (Piping), but line diameter (30\" vs 24\") and line tag (YY vs XX) differ."
    },
    {
      code: "PIP-108",
      name: "Erect Line 36\"-ZZ (Cooling Water Return)",
      area: "Unit 2 - Utility Yard",
      discipline: "Piping",
      confidence: 43,
      selected: selectedCandidateCode === "PIP-108",
      reasons: "Same discipline & activity family, but diameter (36\") and tag (ZZ) are distinct WBS branches."
    }
  ];

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md pb-xs border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">join_inner</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-background font-bold tracking-tight">
              Schedule Mapping Layer (The Intelligent Bridge)
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Semantic matching engine bridges the terminology gap between informal field slang and formal Primavera / MS Project WBS codes.
          </p>
        </div>

        <div className="flex items-center gap-sm">
          <span className="font-mono-data text-xs bg-surface p-2 border border-outline-variant">
            Auto-Match Threshold: <strong className="text-primary">{threshold}%</strong>
          </span>
          <span className="font-mono-data text-xs bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] p-2 font-bold">
            STATUS: HIGH CONFIDENCE (96%)
          </span>
        </div>
      </div>

      {/* Visual Semantic Bridge Architecture Box */}
      <div className="bg-inverse-surface text-white p-lg shadow-lg border-l-4 border-primary-container flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-xs text-primary-container font-bold uppercase tracking-wider">
            Semantic Vector Matching Architecture
          </span>
          <span className="font-mono-data text-[10px] text-tertiary-fixed">
            TRANSFORMER EMBEDDING COSIM SCORE: 0.962
          </span>
        </div>

        {/* 3-Step Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-2">
          {/* Step 1: Field Slang Input */}
          <div className="md:col-span-4 p-md bg-black/40 border border-white/10 flex flex-col gap-1">
            <span className="font-label-caps text-[10px] text-tertiary-fixed font-bold uppercase">
              1. Extracted Field Activity (Site Language)
            </span>
            <span className="font-body-lg text-sm text-white font-bold">
              "24 inch XX spool erection"
            </span>
            <span className="font-mono-data text-[10px] text-tertiary-fixed">
              Source: Daily Report • Piping • 16 Aug
            </span>
          </div>

          {/* Connector 1 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center text-primary-container">
            <span className="material-symbols-outlined text-[28px] hidden md:block">arrow_forward</span>
            <span className="material-symbols-outlined text-[28px] md:hidden">arrow_downward</span>
          </div>

          {/* Step 2: Semantic Matching Engine */}
          <div className="md:col-span-2 p-md bg-primary-container text-on-primary-fixed flex flex-col items-center justify-center text-center shadow-md">
            <span className="material-symbols-outlined text-[24px]">psychology</span>
            <span className="font-label-caps text-xs font-bold uppercase mt-1 leading-tight">
              AI Semantic Matcher
            </span>
            <span className="font-mono-data text-[10px] font-bold mt-0.5">
              Cosine Sim: 96%
            </span>
          </div>

          {/* Connector 2 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center text-primary-container">
            <span className="material-symbols-outlined text-[28px] hidden md:block">arrow_forward</span>
            <span className="material-symbols-outlined text-[28px] md:hidden">arrow_downward</span>
          </div>

          {/* Step 3: Baseline Schedule Target */}
          <div className="md:col-span-3 p-md bg-black/40 border border-white/10 flex flex-col gap-1">
            <span className="font-label-caps text-[10px] text-primary-container font-bold uppercase">
              3. Matched Schedule Activity (WBS L6)
            </span>
            <span className="font-mono-data text-xs text-primary-container font-bold">
              PIP-101
            </span>
            <span className="font-body-md text-xs text-white font-semibold">
              "Erect Line 24\"-XX"
            </span>
          </div>
        </div>

        {/* Terminology Bridge Explainer */}
        <div className="p-3 bg-white/5 border border-white/10 text-xs font-body-sm text-white/90 leading-relaxed flex items-start gap-2">
          <span className="material-symbols-outlined text-primary-container text-[18px] shrink-0 mt-0.5">info</span>
          <div>
            <strong>Terminology Normalization:</strong> Field crews report with conversational terms like <em>"spool erection"</em>, <em>"pipe pull"</em>, or <em>"crane hookup"</em>. The AI semantic layer maps these to formal Primavera codes (<em>"Erect Line 24\"-XX"</em>) without requiring supervisors to memorize 6-digit WBS codes.
          </div>
        </div>
      </div>

      {/* Main Grid: Match Details Left vs Alternative Candidates Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left Column: Full Matched Schedule Activity Metadata (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-md bg-surface p-lg border border-outline-variant shadow-sm">
          <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#2E7D32] text-[22px]">verified</span>
              <h3 className="font-h3 text-base text-on-surface font-bold">
                Primary Matched Activity Record
              </h3>
            </div>
            <span className="bg-[#E8F5E9] text-[#2E7D32] font-mono-data text-xs px-2.5 py-0.5 border border-[#A5D6A7] font-bold">
              96% CONFIDENCE (AUTO-COMMITTED)
            </span>
          </div>

          {/* 7 Required Metadata Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md text-xs font-mono-data">
            <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">Source Document</span>
              <span className="font-bold text-on-surface">Daily Report — Piping — 16 Aug</span>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">Extracted Event</span>
              <span className="font-bold text-[#2E7D32]">Completed</span>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">Actual End Date</span>
              <span className="font-bold text-on-surface">16 Aug 2026</span>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">Baseline End Date</span>
              <span className="font-bold text-secondary">14 Aug 2026</span>
            </div>

            <div className="p-3 bg-error-container/30 border border-error/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-error uppercase font-bold">Deviation</span>
              <span className="font-bold text-error">+2 days (Net Slip)</span>
            </div>

            <div className="p-3 bg-error-container/30 border border-error/30 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-error uppercase font-bold">Execution Status</span>
              <span className="font-bold text-error">DELAYED</span>
            </div>

            <div className="sm:col-span-2 p-3 bg-error-container/40 border border-error/40 flex flex-col gap-1">
              <span className="font-label-caps text-[10px] text-error uppercase font-bold">Delay Reason</span>
              <span className="font-body-md text-xs font-bold text-on-error-container">
                Crane unavailable during morning shift (Mobilization bottleneck)
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-md pt-md border-t border-outline-variant/40">
            <button
              onClick={() => setSelectedProgressRecord(primaryActivity)}
              className="font-label-caps text-xs text-primary font-bold hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">visibility</span>
              INSPECT 15-FIELD AUDIT RECORD
            </button>

            <div className="flex items-center gap-sm">
              <button
                onClick={handleAcceptMatch}
                disabled={matchAccepted}
                className="bg-primary text-on-primary font-label-caps text-xs px-md py-2 font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[16px]">done_all</span>
                {matchAccepted ? 'MATCH COMMITTED' : 'CONFIRM & COMMIT TO SCHEDULE'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Alternative Candidate Matches (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-md bg-surface p-lg border border-outline-variant shadow-sm justify-between">
          <div>
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant mb-md">
              <h3 className="font-h3 text-base text-on-surface font-bold">
                Candidate Schedule Matches
              </h3>
              <span className="font-mono-data text-[10px] text-tertiary">
                SIMILARITY RANKING
              </span>
            </div>

            <div className="flex flex-col gap-sm">
              {candidatesList.map((cand) => (
                <div
                  key={cand.code}
                  onClick={() => setSelectedCandidateCode(cand.code)}
                  className={`p-3 border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    cand.selected
                      ? 'bg-primary-container/20 border-primary shadow-sm'
                      : 'bg-surface-container-low border-outline-variant/40 hover:bg-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-data text-xs font-bold text-on-surface bg-surface px-1.5 py-0.5 border border-outline-variant">
                        {cand.code}
                      </span>
                      <span className="font-body-md text-xs font-bold text-on-surface truncate max-w-[200px]">
                        {cand.name}
                      </span>
                    </div>

                    <span className={`font-mono-data text-xs font-bold px-2 py-0.5 ${
                      cand.confidence >= 85
                        ? 'bg-[#E8F5E9] text-[#2E7D32]'
                        : cand.confidence >= 50
                        ? 'bg-[#FFF8E1] text-[#F57F17]'
                        : 'bg-surface-container text-tertiary'
                    }`}>
                      {cand.confidence}%
                    </span>
                  </div>

                  <p className="font-body-sm text-[11px] text-on-surface-variant">
                    {cand.reasons}
                  </p>

                  <div className="flex items-center justify-between font-mono-data text-[10px] text-tertiary pt-1 border-t border-outline-variant/20">
                    <span>{cand.area}</span>
                    <span className="font-bold text-primary">
                      {cand.selected ? '✓ TOP MATCH' : 'SELECT ALTERNATIVE →'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-surface-container-low border border-outline-variant/30 text-xs font-mono-data flex items-center justify-between">
            <span className="text-secondary">Low-confidence matches?</span>
            <button
              onClick={() => setActiveTab('review-queue')}
              className="text-primary font-bold hover:underline"
            >
              GO TO PLANNER REVIEW QUEUE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
