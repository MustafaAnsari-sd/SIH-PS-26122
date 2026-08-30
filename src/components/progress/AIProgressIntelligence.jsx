import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AIProgressIntelligence() {
  const { activities, activeMatchingItem, acceptReviewItem, setActiveTab, showToast, triggerConfetti } = useApp();

  const [activeTabSub, setActiveTabSub] = useState('dpr');
  const [isAccepted, setIsAccepted] = useState(false);

  const handleAccept = () => {
    setIsAccepted(true);
    showToast("AI Extraction accepted and synced with Master Schedule!");
    triggerConfetti();
  };

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Content Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md pb-md border-b border-surface-variant">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-background font-bold tracking-tight">
            Progress Intelligence <span className="text-tertiary font-normal">/ AI Extraction Studio</span>
          </h1>
          <p className="font-body-md text-sm text-on-surface-variant mt-xs">
            Review and validate AI-parsed field data against original source documentation.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <div className="flex flex-col items-end">
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase font-bold">Record ID</span>
            <span className="font-mono-data text-xs font-bold text-on-background">PRG-8472-X</span>
          </div>
          <div className="w-10 h-10 bg-surface-container-high flex items-center justify-center border border-outline-variant shadow-sm">
            <span className="material-symbols-outlined text-on-surface">document_scanner</span>
          </div>
        </div>
      </div>

      {/* Main Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        {/* Left: Original Field Report Source (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h3 className="font-h3 text-lg text-on-background flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined text-tertiary text-[20px]">description</span>
              Original Source Document
            </h3>
            <span className="bg-surface-container-high px-2 py-0.5 font-label-caps text-[10px] text-on-surface-variant font-bold">
              Daily Progress Report (PDF)
            </span>
          </div>

          <div className="bg-surface-container-low shadow-sm p-lg flex flex-col border border-outline-variant/50 h-full">
            <div className="flex items-center justify-between mb-md font-mono-data text-xs text-tertiary pb-xs border-b border-surface-variant">
              <span>Submitted: 30 Aug 2026, 10:42 AM</span>
              <span>By: Foreman J. Smith</span>
            </div>

            {/* Token-Highlighted Text */}
            <div className="font-body-lg text-sm text-on-surface leading-relaxed p-md bg-white border border-outline-variant/30 font-medium">
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Discipline Token">
                Piping
              </span>{" "}
              team{" "}
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Event Type: Completed">
                completed
              </span>{" "}
              erection of{" "}
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Activity Entity Tag">
                24 inch Line XX
              </span>{" "}
              in{" "}
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Location Tag">
                Area A
              </span>{" "}
              piperack. Work started on{" "}
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Actual Start Date">
                27 Aug
              </span>{" "}
              and was completed{" "}
              <span className="bg-primary-container/40 text-on-primary-container px-1 py-0.5 border border-primary/20 font-semibold" title="Actual Finish Date">
                today
              </span>
              . Minor support work remains.
            </div>

            {/* Source Photo Attachment Simulation */}
            <div className="mt-auto pt-lg">
              <span className="font-label-caps text-[11px] text-on-surface-variant block mb-xs font-bold uppercase">
                Site Verification Attachment
              </span>
              <div className="p-3 bg-surface border border-outline-variant flex items-center gap-md">
                <div className="w-12 h-12 bg-inverse-surface text-primary-container flex items-center justify-center font-mono-data font-bold text-xs">
                  <span className="material-symbols-outlined text-[24px]">photo_camera</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono-data text-xs font-bold text-on-surface">
                    IMG_Line24XX_AreaA_Erected.jpg
                  </span>
                  <span className="font-body-sm text-[11px] text-on-surface-variant">
                    Geo-stamp: Piperack Bay 14 • 10:35 AM • Verified by Drone OCR
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Extracted Structured Attributes & Reasoning (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-md">
          <div className="flex items-center justify-between">
            <h3 className="font-h3 text-lg text-on-background flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined text-primary text-[22px]">psychology</span>
              Structured Extraction Card
            </h3>
            <div className="flex items-center gap-sm bg-surface-container-high px-3 py-1 shadow-sm border border-outline-variant">
              <span className="font-label-caps text-xs text-on-surface font-bold">Confidence</span>
              <span className="font-mono-data text-xs font-bold text-[#2E7D32]">95% (HIGH)</span>
            </div>
          </div>

          <div className="bg-surface-container shadow-sm p-lg border border-outline-variant/40">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-lg gap-y-md">
              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Discipline</span>
                <div className="font-mono-data text-xs text-on-surface bg-surface-container-lowest px-md py-sm shadow-sm font-bold">
                  Piping
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Activity Description</span>
                <div className="font-mono-data text-xs text-on-surface bg-surface-container-lowest px-md py-sm shadow-sm font-bold">
                  24 inch Line XX erection
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Location</span>
                <div className="font-mono-data text-xs text-on-surface bg-surface-container-lowest px-md py-sm shadow-sm">
                  Area A - Piperack 101
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Event Type</span>
                <div className="font-mono-data text-xs text-[#2E7D32] bg-surface-container-lowest px-md py-sm shadow-sm font-bold">
                  Completed
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Actual Start Date</span>
                <div className="font-mono-data text-xs text-on-surface bg-surface-container-lowest px-md py-sm shadow-sm font-bold">
                  27 Aug 2026
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Actual Finish Date</span>
                <div className="font-mono-data text-xs text-primary bg-surface-container-lowest px-md py-sm shadow-sm font-bold flex items-center justify-between">
                  30 Aug 2026
                  <span className="material-symbols-outlined text-[16px] text-primary" title="Inferred from 'today'">
                    auto_fix
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="flex flex-col gap-xs md:col-span-2 mt-xs">
                <span className="font-label-caps text-[11px] text-on-surface-variant font-bold uppercase">Progress Assessed</span>
                <div className="bg-surface-container-lowest shadow-sm flex items-center p-2 gap-md border border-outline-variant/30">
                  <div className="w-full h-3 bg-surface-container-high relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: '100%' }}></div>
                  </div>
                  <span className="font-mono-data text-xs text-on-surface font-bold pr-sm">100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Logic & Reasoning Breakdown Section */}
          <div className="bg-surface shadow-sm p-lg flex flex-col gap-sm border border-outline-variant/40">
            <h4 className="font-label-caps text-xs text-on-surface font-bold uppercase">
              NLP Extraction Reasoning Chain
            </h4>
            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-[18px] text-[#2E7D32]">check_circle</span>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Discipline mapped to <strong className="text-on-surface">Piping</strong> via EPC engineering structural taxonomy.
                </p>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-[18px] text-[#2E7D32]">check_circle</span>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Finish date inferred from temporal marker "<strong className="text-on-surface">today</strong>" cross-referenced with report submission timestamp (30 Aug 2026).
                </p>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-[18px] text-[#2E7D32]">check_circle</span>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Activity progress set to <strong className="text-on-surface">100%</strong> based on event keyword "<strong className="text-on-surface">completed</strong>".
                </p>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-[18px] text-[#2E7D32]">check_circle</span>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Auto-linked to WBS Node <strong className="text-primary font-mono-data">PIP-1045 (Erect Line 24"-XX)</strong> with 95% confidence.
                </p>
              </li>
            </ul>
          </div>

          {/* Action Bar */}
          <div className="w-full bg-surface-container p-md shadow-sm flex flex-col sm:flex-row items-center justify-between gap-md border border-outline-variant">
            <div className="font-body-sm text-xs text-on-surface-variant flex items-center gap-xs">
              <span className="material-symbols-outlined text-[16px] text-tertiary">history</span>
              Extracted by Gemini 2.5 NLP Pipeline
            </div>
            <div className="flex items-center gap-sm w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('review-queue')}
                className="font-label-caps text-xs text-on-surface bg-surface border border-outline-variant hover:bg-surface-variant px-md py-sm transition-colors shadow-sm"
              >
                Send to Review
              </button>
              <button
                onClick={handleAccept}
                disabled={isAccepted}
                className="font-label-caps text-xs text-on-primary-fixed bg-primary-container hover:bg-primary-fixed px-lg py-sm transition-colors shadow-sm font-bold flex items-center gap-1 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[16px]">done_all</span>
                {isAccepted ? 'COMMITTED TO P6' : 'ACCEPT EXTRACTION'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
