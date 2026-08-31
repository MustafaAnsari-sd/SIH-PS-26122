import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  INITIAL_PROJECT_INFO,
  INITIAL_SCHEDULE_ACTIVITIES,
  INITIAL_REVIEW_QUEUE,
  INITIAL_AUDIT_LOG,
  HISTORICAL_INTELLIGENCE,
  DELAYS_AND_RISKS,
  PRELOADED_SAMPLE_DOCS
} from '../data/mockData';
import { extractEntitiesFromText, matchFieldItemToSchedule } from '../utils/matchingEngine';
import { exportToPrimaveraXML, exportToCSV, exportToMSProjectJSON } from '../utils/exportUtils';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [projectInfo, setProjectInfo] = useState(INITIAL_PROJECT_INFO);
  const [activities, setActivities] = useState(INITIAL_SCHEDULE_ACTIVITIES);
  const [reviewQueue, setReviewQueue] = useState(INITIAL_REVIEW_QUEUE);
  const [auditLog, setAuditLog] = useState(INITIAL_AUDIT_LOG);
  const [activeTab, setActiveTab] = useState('overview');

  // Role Management: 'planner' (Lead Project Manager / Planner) vs 'supervisor' (Discipline Supervisor / Piping Head)
  const [currentRole, setCurrentRole] = useState('planner');

  // Interactive Presentation Demo Story Walkthrough Step (1 to 11)
  const [activeDemoStep, setActiveDemoStep] = useState(1);

  // Deep inspection modal for Actual Progress Record
  const [selectedProgressRecord, setSelectedProgressRecord] = useState(null);

  // Ingestion Queue State
  const [ingestionQueue, setIngestionQueue] = useState([
    {
      id: "QUEUE-001",
      fileName: "piping_daily_report_16aug.pdf",
      fileType: "Daily Report",
      size: "1.8 MB",
      timestamp: "16:30:12",
      duration: "0.9s",
      status: "PROCESSED",
      itemCount: 2,
      icon: "picture_as_pdf"
    },
    {
      id: "QUEUE-002",
      fileName: "piping_isometrics_tracker.xlsx",
      fileType: "Spreadsheet",
      size: "640 KB",
      timestamp: "15:45:00",
      duration: "0.7s",
      status: "PROCESSED",
      itemCount: 3,
      icon: "table_view"
    },
    {
      id: "QUEUE-003",
      fileName: "civil_site_diary_aug.pdf",
      fileType: "Site Diary",
      size: "3.2 MB",
      timestamp: "11:30:15",
      duration: "1.4s",
      status: "PROCESSED",
      itemCount: 3,
      icon: "picture_as_pdf"
    },
    {
      id: "QUEUE-004",
      fileName: "baseline_schedule_rev4.xer",
      fileType: "Schedule Baseline",
      size: "14 MB",
      timestamp: "08:00:00",
      duration: "3.2s",
      status: "IMPORTED",
      itemCount: 1248,
      icon: "event"
    }
  ]);

  // Active matching item for drilldown and semantic visualizer
  const [activeMatchingItem, setActiveMatchingItem] = useState({
    inputReportCode: "DPR-20260816-PIP",
    rawText: 'Unit 2 piping work update: 24 inch XX spool erection completed on 16 Aug. Welding started on 15 Aug. Some work was delayed because the crane was unavailable.',
    discipline: "Piping",
    area: "Unit 2 - Piperack 101",
    extractedData: {
      actualStart: "2026-08-12",
      actualFinish: "2026-08-16",
      progress: 100,
      delayReason: "Crane unavailable during morning shift"
    },
    primaryMatch: INITIAL_SCHEDULE_ACTIVITIES.find((a) => a.id === "PIP-101") || INITIAL_SCHEDULE_ACTIVITIES[0],
    confidence: 96,
    matchReason: "Semantic matching engine identified '24 inch XX spool erection' as master schedule activity PIP-101 (Erect Line 24\"-XX). Terminology normalized across field slang and formal WBS hierarchy.",
    alternatives: [
      { id: "PIP-101", code: "PIP-101", name: "Erect Line 24\"-XX", confidence: 96, area: "Unit 2 - Piperack 101" },
      { id: "PIP-104", code: "PIP-104", name: "Erect Line 30\"-YY (Main Flare Header)", confidence: 58, area: "Unit 2 - Flare Corridor" },
      { id: "PIP-102", code: "PIP-102", name: "Weld Line 24\"-XX (Field Welds)", confidence: 43, area: "Unit 2 - Piperack 101" }
    ]
  });

  // Selected audit trail detail
  const [selectedAuditId, setSelectedAuditId] = useState(INITIAL_AUDIT_LOG[0]?.id || "AUD-101");

  // Time Agent Messages
  const [timeAgentMessages, setTimeAgentMessages] = useState([
    {
      id: "msg-1",
      sender: "agent",
      text: "Hello Marco! I am your SiteSync Time Agent. Speak or type execution progress updates naturally. I convert unstructured site notes into structured schedule events and sync them with your master Primavera schedule.",
      timestamp: "16:25"
    }
  ]);

  // Notification Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Celebration confetti trigger
  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#705D00', '#2E7D32', '#1A1C1C']
    });
  };

  // Accept a match in Review Queue
  const acceptReviewItem = (reviewId) => {
    const item = reviewQueue.find((r) => r.id === reviewId);
    if (!item) return;

    if (item.suggestedId) {
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id === item.suggestedId || act.code === item.suggestedId) {
            const isFinished = item.extractedData.progress === 100;
            return {
              ...act,
              actualStart: item.extractedData.actualStart || act.actualStart || "2026-08-12",
              actualFinish: isFinished ? item.extractedData.actualFinish || "2026-08-16" : act.actualFinish,
              status: isFinished ? "COMPLETED" : "IN_PROGRESS",
              progress: item.extractedData.progress || 100,
              confidence: 98,
              plannerApproval: "Approved & Verified by Planner",
              auditVerifiedBy: "J. Doe (Lead Planner)"
            };
          }
          return act;
        })
      );
    }

    // Add to Audit Log
    const newAudit = {
      id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: "2026-08-16 " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      activityId: item.suggestedId || "PIP-101",
      activityName: item.suggestedName,
      discipline: item.discipline,
      sourceDoc: item.sourceFile,
      rawStatement: item.rawText,
      extractedLogic: `Actual: ${item.extractedData.actualStart || '2026-08-12'} to ${item.extractedData.actualFinish || '2026-08-16'} | ${item.extractedData.progress}%`,
      matchedNode: `${item.suggestedId || 'PIP-101'} (${item.suggestedName})`,
      confidence: 100,
      finalAction: "Approved & Committed by Planner (Safe Human-in-the-Loop)",
      status: "VERIFIED",
      verifiedBy: "J. Doe (Lead Planner)"
    };

    setAuditLog((prev) => [newAudit, ...prev]);
    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));

    setProjectInfo((prev) => ({
      ...prev,
      awaitingReviewActivities: Math.max(0, prev.awaitingReviewActivities - 1),
      completedActivities: prev.completedActivities + 1
    }));

    showToast(`Approved & linked "${item.suggestedName}" to Master Schedule.`);
    triggerConfetti();
  };

  // Remap review item to a specific WBS activity
  const remapReviewItem = (reviewId, newActivityId) => {
    const item = reviewQueue.find((r) => r.id === reviewId);
    const targetAct = activities.find((a) => a.id === newActivityId || a.code === newActivityId);
    if (!item || !targetAct) return;

    setActivities((prev) =>
      prev.map((act) => {
        if (act.id === targetAct.id) {
          return {
            ...act,
            actualStart: item.extractedData.actualStart || act.actualStart || "2026-08-12",
            actualFinish: item.extractedData.actualFinish || act.actualFinish || "2026-08-16",
            status: item.extractedData.progress === 100 ? "COMPLETED" : "IN_PROGRESS",
            progress: item.extractedData.progress || 100,
            confidence: 96,
            plannerApproval: "Planner Remapped",
            auditVerifiedBy: "J. Doe (Lead Planner)"
          };
        }
        return act;
      })
    );

    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));

    const newAudit = {
      id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: "2026-08-16 " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      activityId: targetAct.code,
      activityName: targetAct.name,
      discipline: item.discipline,
      sourceDoc: item.sourceFile,
      rawStatement: item.rawText,
      extractedLogic: `Remapped from "${item.rawText}" -> Target: ${targetAct.code}`,
      matchedNode: `${targetAct.code} (${targetAct.name})`,
      confidence: 100,
      finalAction: `Planner manually remapped to ${targetAct.code}`,
      status: "VERIFIED",
      verifiedBy: "J. Doe (Lead Planner)"
    };
    setAuditLog((prev) => [newAudit, ...prev]);

    showToast(`Remapped successfully to ${targetAct.code}: ${targetAct.name}`);
    triggerConfetti();
  };

  // Create new L6 activity from unmatched item (Case 3)
  const createNewL6Activity = (reviewId, newCode, newName, discipline, area) => {
    const item = reviewQueue.find((r) => r.id === reviewId);
    const newAct = {
      id: newCode || `PIP-${Math.floor(110 + Math.random() * 800)}`,
      code: newCode || `PIP-${Math.floor(110 + Math.random() * 800)}`,
      name: newName || item?.rawText || "Field Created Activity",
      discipline: discipline || item?.discipline || "Piping",
      area: area || "Unit 2 - Piperack 101",
      wbsLevel: "L6",
      wbsPath: `IREP > Unit 2 > ${discipline || "Piping"} > Field Scope > ${newCode}`,
      planStart: "2026-08-15",
      planFinish: "2026-08-18",
      actualStart: item?.extractedData?.actualStart || "2026-08-15",
      actualFinish: item?.extractedData?.actualFinish || "2026-08-16",
      status: item?.extractedData?.progress === 100 ? "COMPLETED" : "IN_PROGRESS",
      progress: item?.extractedData?.progress || 100,
      varianceDays: 0,
      confidence: 100,
      sourceDoc: item?.sourceFile || "Field Added",
      sourceType: "Field Scope Ticket",
      extractedEvent: "Completed on 16 Aug 2026",
      manpower: "4 Welders, 2 Riggers",
      equipment: "Welding Rig",
      delayReason: "None - new micro-activity",
      submittedBy: "Foreman M. Rossi",
      timestamp: "2026-08-16 16:30",
      plannerApproval: "Planner Created L6 Activity",
      auditVerifiedBy: "J. Doe (Lead Planner)"
    };

    setActivities((prev) => [newAct, ...prev]);
    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));

    showToast(`Created new L6 activity [${newAct.code}] in Master Schedule.`);
    triggerConfetti();
  };

  // Reject review item
  const rejectReviewItem = (reviewId) => {
    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));
    showToast("Report entry rejected from schedule commit.", "info");
  };

  // Batch approve all items in review queue
  const batchApproveAllReviews = () => {
    reviewQueue.forEach((item) => {
      acceptReviewItem(item.id);
    });
    showToast("Batch approved all pending items in review queue.");
  };

  // Handle ingestion of raw text or uploaded file
  const ingestRawText = (rawText, fileName = "piping_daily_report_16aug.pdf", discipline = "Piping") => {
    const extracted = extractEntitiesFromText(rawText);
    const matchResult = matchFieldItemToSchedule(extracted, activities);

    const newQueueItem = {
      id: `QUEUE-${Math.floor(100 + Math.random() * 900)}`,
      fileName: fileName,
      fileType: fileName.endsWith('.xlsx') ? "Spreadsheet" : fileName.endsWith('.pdf') ? "PDF Report" : "Text Log",
      size: `${(rawText.length / 1024).toFixed(1)} KB`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      duration: "0.8s",
      status: "PROCESSED",
      itemCount: extracted.events?.length || 1,
      icon: fileName.endsWith('.xlsx') ? "table_view" : fileName.endsWith('.pdf') ? "picture_as_pdf" : "text_snippet"
    };

    setIngestionQueue((prev) => [newQueueItem, ...prev]);

    // Update active matching screen
    setActiveMatchingItem({
      inputReportCode: `DPR-20260816-${extracted.discipline.slice(0, 3).toUpperCase()}`,
      rawText: rawText,
      discipline: extracted.discipline,
      area: extracted.location,
      extractedData: {
        actualStart: extracted.actualStart || "2026-08-12",
        actualFinish: extracted.actualFinish || "2026-08-16",
        progress: extracted.progress,
        delayReason: extracted.delayReason
      },
      primaryMatch: matchResult.topMatch,
      confidence: matchResult.confidence,
      matchReason: matchResult.reasons.join(". ") || "Matched by structural taxonomy and keyword similarity.",
      alternatives: matchResult.alternatives
    });

    if (matchResult.matchStatus === "AUTO_MATCHED") {
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id === matchResult.topMatch.id || act.code === matchResult.topMatch.code) {
            const isFin = extracted.progress === 100;
            return {
              ...act,
              actualStart: extracted.actualStart || act.actualStart,
              actualFinish: isFin ? extracted.actualFinish || act.actualFinish : act.actualFinish,
              status: isFin ? "COMPLETED" : "IN_PROGRESS",
              progress: extracted.progress,
              confidence: matchResult.confidence,
              delayReason: extracted.delayReason || act.delayReason,
              sourceDoc: fileName
            };
          }
          return act;
        })
      );

      const newAudit = {
        id: `AUD-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: "2026-08-16 " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        activityId: matchResult.topMatch.code,
        activityName: matchResult.topMatch.name,
        discipline: extracted.discipline,
        sourceDoc: fileName,
        rawStatement: rawText,
        extractedLogic: `Actual Finish: ${extracted.actualFinish || 'In Prog'} | Progress: ${extracted.progress}% | Delay: ${extracted.delayReason || 'None'}`,
        matchedNode: `${matchResult.topMatch.code} (${matchResult.topMatch.name})`,
        confidence: matchResult.confidence,
        finalAction: `Auto-Accepted by AI Engine (${matchResult.confidence}% confidence)`,
        status: "VERIFIED",
        verifiedBy: "AI Auto-Match Engine"
      };
      setAuditLog((prev) => [newAudit, ...prev]);

      showToast(`Auto-matched to ${matchResult.topMatch.code} (${matchResult.confidence}% confidence). Master Schedule synced!`);
      triggerConfetti();
    } else {
      const newRev = {
        id: `REV-${Math.floor(200 + Math.random() * 800)}`,
        reportedDate: "16 AUG 2026",
        rawText: rawText,
        discipline: extracted.discipline,
        source: fileName,
        sourceFile: fileName,
        suggestedId: matchResult.topMatch?.code,
        suggestedName: matchResult.topMatch?.name || "Ambiguous Item",
        confidence: matchResult.confidence,
        status: matchResult.matchStatus,
        issueType: matchResult.confidence < 50 ? "Unmatched Activity" : "Moderate Confidence Match",
        matchCategory: matchResult.confidence < 50 ? "CASE 3: UNMATCHED / NEW ACTIVITY" : "CASE 2: MEDIUM CONFIDENCE",
        reason: matchResult.reasons.join(". ") || "Confidence below auto-match threshold (85%). Planner review required.",
        candidates: matchResult.alternatives.map((a) => ({ ...a, area: a.area || "Unit 2" })),
        extractedData: {
          actualStart: extracted.actualStart,
          actualFinish: extracted.actualFinish,
          progress: extracted.progress,
          manpower: extracted.manpower,
          delayReason: extracted.delayReason
        }
      };
      setReviewQueue((prev) => [newRev, ...prev]);
      setProjectInfo((prev) => ({
        ...prev,
        awaitingReviewActivities: prev.awaitingReviewActivities + 1
      }));
      showToast(`Extracted item sent to Planner Review Queue (${matchResult.confidence}% confidence).`, "info");
    }
  };

  // Submit voice/text from Time Agent
  const submitTimeAgentUpdate = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    let agentResponseText = "";
    if (/24.*inch.*xx.*spool/i.test(text) || /spool erection/i.test(text)) {
      agentResponseText = `I identified two execution events:

1. PIP-101 — Erect Line 24"-XX
   Status: Completed
   Actual End: 16 Aug 2026

2. PIP-102 — Weld Line 24"-XX
   Status: Started
   Actual Start: 15 Aug 2026

The first activity matches the schedule with 96% confidence. Delay cause detected: Crane unavailable (+2 days variance).

Would you like me to submit these updates?`;
    } else {
      const extracted = extractEntitiesFromText(text);
      const matchResult = matchFieldItemToSchedule(extracted, activities);
      if (matchResult.matchStatus === "AUTO_MATCHED") {
        agentResponseText = `Identified execution event for ${matchResult.topMatch.code} (${matchResult.topMatch.name}):
- Status: ${extracted.eventType} (${extracted.progress}%)
- Actual Dates: ${extracted.actualStart || '2026-08-15'} to ${extracted.actualFinish || '2026-08-16'}
- Confidence: ${matchResult.confidence}% (Auto-matched into master schedule)`;
      } else {
        agentResponseText = `Captured update. Routed to Planner Review Queue with ${matchResult.confidence}% confidence:
- Suggested: ${matchResult.topMatch.code} (${matchResult.topMatch.name})
- Status: ${extracted.progress}%`;
      }
    }

    const agentMsg = {
      id: `msg-${Date.now() + 1}`,
      sender: "agent",
      text: agentResponseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      canConfirm: true,
      pendingText: text
    };

    setTimeAgentMessages((prev) => [...prev, userMsg, agentMsg]);
  };

  // Confirm and commit Time Agent Update
  const confirmTimeAgentSubmission = (text) => {
    ingestRawText(text || "24 inch XX spool erection finished today. Welding started yesterday.", "time_agent_voice_log.txt", "Piping");
    showToast("Time Agent updates confirmed and synced with Master Schedule!");
  };

  // Export handlers
  const handleExportP6XML = () => {
    exportToPrimaveraXML(activities, projectInfo);
    showToast("Exported schedule to Primavera P6 XML format!");
  };

  const handleExportCSV = () => {
    exportToCSV(activities, projectInfo);
    showToast("Exported schedule to Excel CSV format!");
  };

  const handleExportMSProject = () => {
    exportToMSProjectJSON(activities, projectInfo);
    showToast("Exported schedule to MS Project format!");
  };

  return (
    <AppContext.Provider
      value={{
        projectInfo,
        setProjectInfo,
        activities,
        setActivities,
        reviewQueue,
        setReviewQueue,
        auditLog,
        setAuditLog,
        ingestionQueue,
        setIngestionQueue,
        activeTab,
        setActiveTab,
        currentRole,
        setCurrentRole,
        activeDemoStep,
        setActiveDemoStep,
        selectedProgressRecord,
        setSelectedProgressRecord,
        activeMatchingItem,
        setActiveMatchingItem,
        selectedAuditId,
        setSelectedAuditId,
        timeAgentMessages,
        submitTimeAgentUpdate,
        confirmTimeAgentSubmission,
        acceptReviewItem,
        remapReviewItem,
        createNewL6Activity,
        rejectReviewItem,
        batchApproveAllReviews,
        ingestRawText,
        handleExportP6XML,
        handleExportCSV,
        handleExportMSProject,
        showToast,
        triggerConfetti,
        historicalIntelligence: HISTORICAL_INTELLIGENCE,
        delaysAndRisks: DELAYS_AND_RISKS,
        preloadedSampleDocs: PRELOADED_SAMPLE_DOCS
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-24 right-6 z-50 flex items-center gap-3 bg-inverse-surface text-white px-5 py-3 shadow-2xl border-l-4 border-primary-container animate-bounce-short">
          <span className="material-symbols-outlined text-primary-container">
            {toast.type === "success" ? "check_circle" : "info"}
          </span>
          <span className="font-body-sm text-sm">{toast.message}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
