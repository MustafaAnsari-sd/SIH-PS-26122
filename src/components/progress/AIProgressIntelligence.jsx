import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AIProgressIntelligence() {
  const { activeMatchingItem, setActiveTab, showToast, triggerConfetti } = useApp();

  const [isAccepted, setIsAccepted] = useState(false);

  const handleAcceptExtraction = () => {
    setIsAccepted(true);
    showToast("Extracted execution events mapped to Primavera schedule nodes!");
    triggerConfetti();
  };

  const rawReportText = activeMatchingItem?.rawText ||
    `Unit 2 piping work update: 24 inch XX spool erection completed on 16 Aug. Welding started on 15 Aug. Some work was delayed because the crane was unavailable.`;

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-xs border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-background font-bold tracking-tight">
              AI Extraction Layer
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Turn heterogeneous, messy field updates into structured, activity-level execution events with dates, milestones, and delay root-cause attribution.
          </p>
        </div>

        <div className="flex items-center gap-sm">
          <span className="font-mono-data text-xs bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] px-3 py-1 font-bold">
            CONFIDENCE: 96% (HIGH)
          </span>
        </div>
      </div>

      {/* Concept Transformation Banner */}
      <div className="p-3 bg-surface-container border border-outline-variant flex items-center justify-between font-mono-data text-xs shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-tertiary font-bold uppercase">TRANSFORMATION:</span>
          <span className="bg-white px-2 py-0.5 border border-outline-variant font-bold text-error">
            UNSTRUCTURED SITE DATA
          </span>
          <span className="material-symbols-outlined text-primary text-[18px]">arrow_forward</span>
          <span className="bg-primary-container px-2 py-0.5 border border-primary font-bold text-on-primary-fixed">
            STRUCTURED EXECUTION EVENTS
          </span>
        </div>
        <span className="hidden md:inline font-mono-data text-[11px] text-tertiary">
          Model: Gemini 2.5 Multi-Discipline Construction NER
        </span>
      </div>

      {/* Main Split Screen: Raw Input Left vs Structured Events Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        {/* Left: Raw Field Report Input (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h3 className="font-h3 text-base text-on-background flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined text-secondary text-[20px]">description</span>
              Raw Unstructured Site Input
            </h3>
            <span className="bg-surface-container-high px-2 py-0.5 font-mono-data text-[10px] text-tertiary font-bold">
              SOURCE: DPR PDF / VOICE
            </span>
          </div>

          <div className="bg-surface shadow-sm p-lg flex flex-col border border-outline-variant h-full justify-between gap-md">
            <div className="flex items-center justify-between font-mono-data text-xs text-tertiary pb-xs border-b border-surface-variant">
              <span>Date: 16 Aug 2026</span>
              <span>Discipline: Piping</span>
            </div>

            {/* Token-Highlighted Text */}
            <div className="font-body-lg text-sm text-on-surface leading-relaxed p-md bg-surface-container-lowest border-l-4 border-l-primary border-t border-r border-b border-outline-variant font-medium">
              "
              <span className="bg-primary/20 text-on-surface px-1 py-0.5 border border-primary/40 font-semibold" title="Location Tag">
                Unit 2
              </span>{" "}
              <span className="bg-primary-container/60 text-on-primary-fixed px-1 py-0.5 border border-primary/30 font-semibold" title="Discipline Token">
                piping work update
              </span>
              :{" "}
              <span className="bg-primary-container/60 text-on-primary-fixed px-1 py-0.5 border border-primary/30 font-bold" title="Activity Entity Tag 1">
                24 inch XX spool erection
              </span>{" "}
              <span className="bg-[#E8F5E9] text-[#2E7D32] px-1 py-0.5 border border-[#A5D6A7] font-bold" title="Event 1: Completed">
                completed
              </span>{" "}
              on{" "}
              <span className="bg-primary-container/40 text-on-primary-fixed px-1 py-0.5 border border-primary/20 font-bold" title="Date 1">
                16 Aug
              </span>
              .{" "}
              <span className="bg-primary-container/60 text-on-primary-fixed px-1 py-0.5 border border-primary/30 font-bold" title="Activity Entity Tag 2">
                Welding
              </span>{" "}
              <span className="bg-primary-container/40 text-on-primary-fixed px-1 py-0.5 border border-primary/20 font-bold" title="Event 2: Started">
                started
              </span>{" "}
              on{" "}
              <span className="bg-primary-container/40 text-on-primary-fixed px-1 py-0.5 border border-primary/20 font-bold" title="Date 2">
                15 Aug
              </span>
              . Some work was delayed because the{" "}
              <span className="bg-error-container text-error px-1 py-0.5 border border-error/30 font-bold" title="Delay Cause">
                crane was unavailable
              </span>
              ."
            </div>

            {/* Token Legend */}
            <div className="p-3 bg-surface-container-low border border-outline-variant/40 flex flex-wrap gap-2 text-[10px] font-mono-data">
              <span className="font-bold text-tertiary uppercase">Detected Tokens:</span>
              <span className="bg-primary-container/60 px-1.5 py-0.2 text-on-primary-fixed">Activity Name</span>
              <span className="bg-[#E8F5E9] px-1.5 py-0.2 text-[#2E7D32]">Milestone Event</span>
              <span className="bg-primary/20 px-1.5 py-0.2 text-on-surface">Location</span>
              <span className="bg-error-container px-1.5 py-0.2 text-error">Delay Cause</span>
            </div>

            {/* Source Provenance Info */}
            <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between text-xs font-mono-data text-tertiary">
              <span>Submitted by: Foreman M. Rossi</span>
              <span>16:30 PM • Unit 2</span>
            </div>
          </div>
        </div>

        {/* Right: AI Extracted Structured Execution Events (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h3 className="font-h3 text-base text-on-background flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined text-primary text-[20px]">table_rows</span>
              Extracted Structured Events
            </h3>
            <span className="font-mono-data text-xs text-primary font-bold">
              2 EXECUTION EVENTS IDENTIFIED
            </span>
          </div>

          <div className="bg-surface shadow-sm p-lg border border-outline-variant flex flex-col gap-md">
            {/* Discipline Header Card */}
            <div className="p-3 bg-surface-container-lowest border border-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-xs text-tertiary font-bold uppercase">Discipline:</span>
                <span className="font-mono-data text-sm font-bold text-on-surface bg-surface-container px-2 py-0.5">
                  Piping
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-xs text-tertiary font-bold uppercase">Location:</span>
                <span className="font-mono-data text-xs text-on-surface font-semibold">
                  Unit 2 - Piperack 101
                </span>
              </div>
            </div>

            {/* Extracted Activity 1 Card */}
            <div className="p-md bg-surface-container border-l-4 border-l-[#2E7D32] border-t border-r border-b border-outline-variant/40 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#2E7D32] text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <h4 className="font-h3 text-sm font-bold text-on-surface">
                    Activity 1: 24" XX Spool Erection
                  </h4>
                </div>
                <span className="bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7] font-mono-data text-xs px-2 py-0.5 font-bold">
                  Event: Completed
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm text-xs font-mono-data pt-1">
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Actual Finish Date</span>
                  <span className="font-bold text-on-surface">16 Aug 2026</span>
                </div>
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Progress</span>
                  <span className="font-bold text-[#2E7D32]">100%</span>
                </div>
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Semantic Target</span>
                  <span className="font-bold text-primary">PIP-101 (96% Conf)</span>
                </div>
              </div>
            </div>

            {/* Extracted Activity 2 Card */}
            <div className="p-md bg-surface-container border-l-4 border-l-primary border-t border-r border-b border-outline-variant/40 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <h4 className="font-h3 text-sm font-bold text-on-surface">
                    Activity 2: 24" XX Welding
                  </h4>
                </div>
                <span className="bg-primary-container/30 text-on-primary-fixed border border-primary/30 font-mono-data text-xs px-2 py-0.5 font-bold">
                  Event: Started
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-sm text-xs font-mono-data pt-1">
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Actual Start Date</span>
                  <span className="font-bold text-on-surface">15 Aug 2026</span>
                </div>
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Progress</span>
                  <span className="font-bold text-primary">45% (In Progress)</span>
                </div>
                <div className="p-2 bg-surface border border-outline-variant/30">
                  <span className="text-[10px] text-tertiary block font-label-caps uppercase">Semantic Target</span>
                  <span className="font-bold text-primary">PIP-102 (94% Conf)</span>
                </div>
              </div>
            </div>

            {/* Extracted Delay Cause Box */}
            <div className="p-md bg-error-container/30 border-l-4 border-l-error border-t border-r border-b border-error/30 flex items-center justify-between">
              <div>
                <span className="font-label-caps text-[10px] text-error font-bold block uppercase">
                  Detected Delay Cause / Root Driver
                </span>
                <span className="font-body-md text-sm font-bold text-on-error-container mt-0.5 block">
                  Crane unavailable (Morning shift crane mobilization lag)
                </span>
              </div>
              <span className="bg-error text-white font-mono-data text-xs font-bold px-2 py-1 shadow-sm">
                +2 DAYS SLIP
              </span>
            </div>

            {/* Next Steps Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-md pt-2 border-t border-outline-variant/40">
              <span className="font-mono-data text-xs text-[#2E7D32] font-bold">
                ✓ 2/2 activities ready for master schedule semantic mapping
              </span>

              <div className="flex items-center gap-sm">
                <button
                  onClick={() => setActiveTab('ai-activity-matching')}
                  className="bg-primary-container text-on-primary-fixed font-label-caps text-xs px-lg py-2.5 font-bold hover:bg-primary-fixed transition-colors flex items-center gap-1 shadow-sm"
                >
                  <span>PROCEED TO SCHEDULE MAPPING</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
