import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function DemoStoryController() {
  const {
    activeDemoStep,
    setActiveDemoStep,
    setActiveTab,
    setCurrentRole,
    ingestRawText,
    showToast,
    triggerConfetti
  } = useApp();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const DEMO_STEPS = [
    {
      step: 1,
      title: "Step 1: Baseline Imported (Primavera P6)",
      desc: "Project Manager loads Rev 4 baseline master schedule (1,248 activities across 6 disciplines).",
      tab: "overview",
      role: "planner",
      actionLabel: "View Master Baseline",
      action: () => {
        setActiveTab("overview");
        setCurrentRole("planner");
        showToast("Primavera P6 baseline active: Integrated Refinery Expansion Project");
      }
    },
    {
      step: 2,
      title: "Step 2: Piping Head Uploads Site Report",
      desc: "Discipline supervisor uploads messy unstructured DPR text with crane delay remark.",
      tab: "data-ingestion",
      role: "supervisor",
      actionLabel: "Load Daily Field Report",
      action: () => {
        setActiveTab("data-ingestion");
        setCurrentRole("supervisor");
        showToast("Loaded Piping Daily Report for 16 Aug 2026");
      }
    },
    {
      step: 3,
      title: "Step 3: AI Extracts Execution Events",
      desc: "AI parses messy report: Activity 1 (Erection complete 16 Aug), Activity 2 (Welding start 15 Aug), Delay: Crane unavailable.",
      tab: "progress-intelligence",
      role: "supervisor",
      actionLabel: "Inspect AI Event Extraction",
      action: () => {
        setActiveTab("progress-intelligence");
        showToast("AI parsed 2 execution events + delay cause: Crane unavailable");
      }
    },
    {
      step: 4,
      title: "Step 4: AI Semantically Maps to L5/L6",
      desc: "Semantic engine matches '24 inch XX spool erection' to schedule node PIP-101 (Erect Line 24\"-XX).",
      tab: "ai-activity-matching",
      role: "supervisor",
      actionLabel: "View Semantic Mapping",
      action: () => {
        setActiveTab("ai-activity-matching");
        showToast("Semantic similarity connected field terminology to formal WBS PIP-101");
      }
    },
    {
      step: 5,
      title: "Step 5: Confidence Scores Evaluated",
      desc: "Engine scores PIP-101 (96% High), PIP-104 (58%), and PIP-108 (43%). High confidence qualifies for auto-merge.",
      tab: "ai-activity-matching",
      role: "planner",
      actionLabel: "Evaluate Confidence",
      action: () => {
        setActiveTab("ai-activity-matching");
        showToast("Calculated confidence: 96% for PIP-101");
      }
    },
    {
      step: 6,
      title: "Step 6: High-Confidence Auto-Processed",
      desc: "PIP-101 progress is automatically written into master progress record without manual data entry.",
      tab: "schedule",
      role: "planner",
      actionLabel: "Auto-Commit PIP-101",
      action: () => {
        setActiveTab("schedule");
        showToast("PIP-101 actual finish recorded as 16 Aug (+2d deviation)");
        triggerConfetti();
      }
    },
    {
      step: 7,
      title: "Step 7: Ambiguous Item in Review Queue",
      desc: "'Pipe erection completed in Unit 2' (61% confidence) is safely routed to Planner Review Queue.",
      tab: "review-queue",
      role: "planner",
      actionLabel: "Inspect Review Queue",
      action: () => {
        setActiveTab("review-queue");
        setCurrentRole("planner");
        showToast("Routing ambiguous field entry to Planner Review Queue");
      }
    },
    {
      step: 8,
      title: "Step 8: Planner Approves Mapping",
      desc: "Planner validates candidate and approves mapping. Safe human-in-the-loop governance verified.",
      tab: "review-queue",
      role: "planner",
      actionLabel: "Approve in Review Queue",
      action: () => {
        setActiveTab("review-queue");
        showToast("Planner approved mapping to PIP-101");
        triggerConfetti();
      }
    },
    {
      step: 9,
      title: "Step 9: Baseline vs Actual Gantt Updates",
      desc: "Dual-bar Gantt reflects actual dates (12-16 Aug) vs baseline (10-14 Aug) with +2d slip.",
      tab: "schedule",
      role: "planner",
      actionLabel: "View Gantt Timeline",
      action: () => {
        setActiveTab("schedule");
        showToast("Master Gantt updated with field actuals");
      }
    },
    {
      step: 10,
      title: "Step 10: Executive Dashboard & Analytics Sync",
      desc: "Overall progress (67%), schedule variance (-5%), and Crane unavailability root cause update in real time.",
      tab: "overview",
      role: "planner",
      actionLabel: "View Executive Dashboard",
      action: () => {
        setActiveTab("overview");
        showToast("Dashboard synchronized: 67% actual progress, 96 delayed activities");
      }
    },
    {
      step: 11,
      title: "Step 11: Archived to Institutional Memory",
      desc: "24\" spool duration (7.2d vs 5.8d avg) and crane delay frequency (23%) enrich future project benchmarks.",
      tab: "historical-intelligence",
      role: "planner",
      actionLabel: "Explore Knowledge Base",
      action: () => {
        setActiveTab("historical-intelligence");
        showToast("Actual execution record indexed into Institutional Knowledge Base");
        triggerConfetti();
      }
    }
  ];

  const currentStepData = DEMO_STEPS[activeDemoStep - 1] || DEMO_STEPS[0];

  const handleNextStep = () => {
    const next = activeDemoStep < DEMO_STEPS.length ? activeDemoStep + 1 : 1;
    setActiveDemoStep(next);
    DEMO_STEPS[next - 1].action();
  };

  const handlePrevStep = () => {
    const prev = activeDemoStep > 1 ? activeDemoStep - 1 : DEMO_STEPS.length;
    setActiveDemoStep(prev);
    DEMO_STEPS[prev - 1].action();
  };

  const handleJumpToStep = (stepNumber) => {
    setActiveDemoStep(stepNumber);
    DEMO_STEPS[stepNumber - 1].action();
  };

  return (
    <div className="fixed bottom-4 left-76 right-6 z-40 bg-inverse-surface text-white border border-primary/40 shadow-2xl transition-all">
      {/* Header Bar */}
      <div className="px-md py-2 bg-black/50 flex items-center justify-between border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-primary-container rounded-full animate-ping"></span>
          <span className="font-label-caps font-bold text-primary-container uppercase tracking-wider">
            SIH Presentation Demo Walkthrough Controller
          </span>
          <span className="font-mono-data text-[11px] text-tertiary-fixed hidden md:inline">
            • Step {activeDemoStep} of {DEMO_STEPS.length}
          </span>
        </div>

        <div className="flex items-center gap-sm">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-tertiary-fixed hover:text-white flex items-center gap-1 font-label-caps text-[10px] uppercase font-bold"
          >
            <span>{isCollapsed ? 'EXPAND' : 'MINIMIZE'}</span>
            <span className="material-symbols-outlined text-[16px]">
              {isCollapsed ? 'expand_less' : 'expand_more'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Body */}
      {!isCollapsed && (
        <div className="p-md flex flex-col md:flex-row items-start md:items-center justify-between gap-md">
          {/* Step description */}
          <div className="flex items-start gap-md max-w-3xl">
            <div className="w-9 h-9 bg-primary-container text-on-primary-fixed font-mono-data font-bold text-base flex items-center justify-center shrink-0 shadow-md">
              {activeDemoStep}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-h3 text-sm font-bold text-white">
                  {currentStepData.title}
                </h4>
                <span className="font-mono-data text-[10px] bg-white/10 px-1.5 py-0.5 text-primary-container">
                  Role: {currentStepData.role === 'planner' ? 'Project Manager' : 'Discipline Head'}
                </span>
              </div>
              <p className="font-body-md text-xs text-white/80 mt-0.5">
                {currentStepData.desc}
              </p>
            </div>
          </div>

          {/* Action Buttons & Step Navigation */}
          <div className="flex flex-wrap items-center gap-xs self-end md:self-center">
            <button
              onClick={handlePrevStep}
              className="bg-white/10 hover:bg-white/20 text-white px-2.5 py-2 text-xs font-label-caps font-bold transition-colors"
              title="Previous Step"
            >
              ← PREV
            </button>

            <button
              onClick={() => currentStepData.action()}
              className="bg-primary-container text-on-primary-fixed px-md py-2 text-xs font-label-caps font-bold hover:bg-primary-fixed transition-colors shadow-md flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              <span>{currentStepData.actionLabel}</span>
            </button>

            <button
              onClick={handleNextStep}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-2 text-xs font-label-caps font-bold transition-colors"
              title="Next Step"
            >
              NEXT →
            </button>
          </div>
        </div>
      )}

      {/* Step Progress Dots */}
      <div className="px-md pb-2 pt-1 bg-black/40 flex items-center justify-between gap-1 overflow-x-auto">
        <div className="flex items-center gap-1">
          {DEMO_STEPS.map((s) => (
            <button
              key={s.step}
              onClick={() => handleJumpToStep(s.step)}
              className={`h-2 transition-all rounded-none ${
                activeDemoStep === s.step
                  ? 'w-8 bg-primary-container'
                  : activeDemoStep > s.step
                  ? 'w-4 bg-[#2E7D32]'
                  : 'w-3 bg-white/20 hover:bg-white/40'
              }`}
              title={s.title}
            />
          ))}
        </div>
        <span className="font-mono-data text-[10px] text-tertiary-fixed whitespace-nowrap pl-2">
          "PRIMAVERA = WHAT WAS PLANNED • SITE REPORTS = WHAT HAPPENED • OUR PLATFORM = THE BRIDGE"
        </span>
      </div>
    </div>
  );
}
