import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function DemoStoryController() {
  const {
    activeDemoStep,
    setActiveDemoStep,
    setActiveTab,
    setCurrentRole,
    showToast,
    triggerConfetti
  } = useApp();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const DEMO_STEPS = [
    {
      step: 1,
      title: "Step 1: Baseline Master Schedule Imported",
      desc: "Lead Planner loads Rev 4 baseline from Oracle Primavera P6 (1,248 activities across 6 disciplines).",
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
      desc: "AI parses text into 2 events (Erection complete 16 Aug, Welding started 15 Aug) & crane delay blocker.",
      tab: "progress-intelligence",
      role: "supervisor",
      actionLabel: "Inspect AI Extraction",
      action: () => {
        setActiveTab("progress-intelligence");
        showToast("AI parsed 2 execution events + delay cause: Crane unavailable");
      }
    },
    {
      step: 4,
      title: "Step 4: AI Semantically Maps to WBS",
      desc: "Semantic engine maps '24 inch XX spool erection' to Primavera activity PIP-101 (Erect Line 24\"-XX).",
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
      title: "Step 5: Confidence Scoring Evaluated",
      desc: "Engine scores PIP-101 (96% High), PIP-104 (58%), and PIP-108 (43%). High score qualifies for auto-merge.",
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
      desc: "PIP-101 actual dates (12–16 Aug) automatically written into master progress record.",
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
      desc: "'Pipe erection completed in Unit 2' (61% confidence) routes to Planner Review Queue for safe human review.",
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
      desc: "Planner validates candidate and approves mapping (demonstrating safe human-in-the-loop AI).",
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
      desc: "Dual-bar Gantt updates with actual finish (16 Aug) vs plan (14 Aug) displaying +2d net slip.",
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
      title: "Step 10: Executive Dashboard Sync",
      desc: "Dashboard reflects 67% actual progress, -5% variance, and Crane Unavailable delay Pareto chart.",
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
      title: "Step 11: Archived into Institutional Memory",
      desc: "24\" spool duration (7.2d vs 5.8d norm) and crane delay frequency (23%) enrich organizational benchmarks.",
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
    <div className="fixed bottom-3 left-[272px] right-6 z-30 bg-inverse-surface text-white border border-primary/50 shadow-2xl transition-all">
      {/* Top Header Strip */}
      <div className="px-3 py-1.5 bg-black/60 flex items-center justify-between border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-primary-container rounded-full animate-ping"></span>
          <span className="font-label-caps font-bold text-primary-container uppercase tracking-wider text-[11px]">
            Presentation Walkthrough Controller
          </span>
          <span className="font-mono-data text-[10px] text-tertiary-fixed">
            • Step {activeDemoStep} of {DEMO_STEPS.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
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

      {/* Expanded Control Box */}
      {!isCollapsed && (
        <div className="p-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          {/* Step description */}
          <div className="flex items-center gap-3 max-w-3xl truncate">
            <div className="w-8 h-8 bg-primary-container text-on-primary-fixed font-mono-data font-bold text-sm flex items-center justify-center shrink-0 shadow-md">
              {activeDemoStep}
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <h4 className="font-h3 text-xs md:text-sm font-bold text-white truncate">
                  {currentStepData.title}
                </h4>
                <span className="font-mono-data text-[9px] bg-white/10 px-1.5 py-0.2 text-primary-container shrink-0">
                  Role: {currentStepData.role === 'planner' ? 'Lead Planner' : 'Piping Head'}
                </span>
              </div>
              <p className="font-body-md text-[11px] text-white/80 truncate">
                {currentStepData.desc}
              </p>
            </div>
          </div>

          {/* Action Buttons & Step Navigation */}
          <div className="flex items-center gap-1.5 shrink-0 self-end md:self-center">
            <button
              onClick={handlePrevStep}
              className="bg-white/10 hover:bg-white/20 text-white px-2 py-1 text-xs font-label-caps font-bold transition-colors"
            >
              ← PREV
            </button>

            <button
              onClick={() => currentStepData.action()}
              className="bg-primary-container text-on-primary-fixed px-3 py-1 text-xs font-label-caps font-bold hover:bg-primary-fixed transition-colors shadow-md flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]">play_arrow</span>
              <span>{currentStepData.actionLabel}</span>
            </button>

            <button
              onClick={handleNextStep}
              className="bg-white/20 hover:bg-white/30 text-white px-2 py-1 text-xs font-label-caps font-bold transition-colors"
            >
              NEXT →
            </button>
          </div>
        </div>
      )}

      {/* Progress Dots Bar */}
      <div className="px-3 py-1 bg-black/40 flex items-center justify-between gap-1">
        <div className="flex items-center gap-1">
          {DEMO_STEPS.map((s) => (
            <button
              key={s.step}
              onClick={() => handleJumpToStep(s.step)}
              className={`h-1.5 transition-all rounded-none ${
                activeDemoStep === s.step
                  ? 'w-7 bg-primary-container'
                  : activeDemoStep > s.step
                  ? 'w-3 bg-[#2E7D32]'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              title={s.title}
            />
          ))}
        </div>
        <span className="font-mono-data text-[9px] text-tertiary-fixed whitespace-nowrap hidden sm:inline">
          "PRIMAVERA = WHAT WAS PLANNED • SITE REPORTS = WHAT HAPPENED • OUR PLATFORM = THE BRIDGE"
        </span>
      </div>
    </div>
  );
}
