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

  // Ingestion Queue State
  const [ingestionQueue, setIngestionQueue] = useState([
    {
      id: "QUEUE-001",
      fileName: "daily_progress_30_aug.pdf",
      fileType: "Daily Report",
      size: "2.4 MB",
      timestamp: "14:28:05",
      duration: "1.2s",
      status: "PROCESSED",
      itemCount: 4,
      icon: "picture_as_pdf"
    },
    {
      id: "QUEUE-002",
      fileName: "piping_progress.xlsx",
      fileType: "Spreadsheet",
      size: "856 KB",
      timestamp: "14:25:12",
      duration: "0.8s",
      status: "PROCESSED",
      itemCount: 4,
      icon: "table_view"
    },
    {
      id: "QUEUE-003",
      fileName: "civil_site_diary_week34.pdf",
      fileType: "Site Diary",
      size: "4.1 MB",
      timestamp: "14:31:45",
      duration: "1.9s",
      status: "PROCESSED",
      itemCount: 2,
      icon: "picture_as_pdf"
    },
    {
      id: "QUEUE-004",
      fileName: "baseline_schedule_revB.csv",
      fileType: "Schedule Baseline",
      size: "12 MB",
      timestamp: "10:15:00",
      duration: "3.4s",
      status: "IMPORTED",
      itemCount: 1228,
      icon: "event"
    }
  ]);

  // Active matching state for drilldown
  const [activeMatchingItem, setActiveMatchingItem] = useState({
    inputReportCode: "FR-20240524-A",
    rawText: '24 inch Line XX erection completed in Area A',
    discipline: "Piping",
    area: "Area A",
    extractedData: {
      actualStart: "2026-08-27",
      actualFinish: "2026-08-30",
      progress: 100
    },
    primaryMatch: INITIAL_SCHEDULE_ACTIVITIES.find((a) => a.id === "PIP-1045") || INITIAL_SCHEDULE_ACTIVITIES[0],
    confidence: 95,
    matchReason: "Matched using activity terminology, discipline, location and semantic similarity to historical piping reports.",
    alternatives: [
      { id: "PIP-1046", name: "Erect Line 24\"-XY", confidence: 61 },
      { id: "PIP-1039", name: "Install Pipe Supports", confidence: 48 },
      { id: "PIP-1048", name: "Hydrotest Line 24\"-XX", confidence: 32 }
    ]
  });

  // Selected audit trail detail
  const [selectedAuditId, setSelectedAuditId] = useState(INITIAL_AUDIT_LOG[0]?.id || "AUD-901");

  // Time Agent Messages
  const [timeAgentMessages, setTimeAgentMessages] = useState([
    {
      id: "msg-1",
      sender: "agent",
      text: "Hello Dave! I am your SiteSync Time Agent. Speak or type your site progress updates naturally across any discipline. I will extract start/end dates, milestones, and sync them with your master schedule.",
      timestamp: "10:00 AM"
    }
  ]);

  // Notification Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Trigger celebration confetti on big milestones / approvals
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

    // Update target activity in schedule
    if (item.suggestedId) {
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id === item.suggestedId) {
            const isFinished = item.extractedData.progress === 100;
            return {
              ...act,
              actualStart: item.extractedData.actualStart || act.actualStart || "2026-08-28",
              actualFinish: isFinished ? item.extractedData.actualFinish || "2026-08-30" : act.actualFinish,
              status: isFinished ? "COMPLETED" : "IN_PROGRESS",
              progress: item.extractedData.progress || 100,
              confidence: 98,
              auditVerifiedBy: "Planner Verified"
            };
          }
          return act;
        })
      );
    }

    // Add to Audit Log
    const newAudit = {
      id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ", " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      activityId: item.suggestedId || "NEW-ACT",
      activityName: item.suggestedName,
      discipline: item.discipline,
      sourceDoc: item.sourceFile,
      rawStatement: item.rawText,
      extractedLogic: `Actual: ${item.extractedData.actualStart || 'N/A'} to ${item.extractedData.actualFinish || 'In Prog'} | ${item.extractedData.progress}%`,
      matchedNode: `${item.suggestedId || 'Manual'} (${item.suggestedName})`,
      confidence: 100,
      finalAction: "Approved & Committed by Planner",
      status: "VERIFIED",
      verifiedBy: "J. Doe (Lead Planner)"
    };

    setAuditLog((prev) => [newAudit, ...prev]);

    // Remove from Review Queue
    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));

    // Update Project KPIs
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
    const targetAct = activities.find((a) => a.id === newActivityId);
    if (!item || !targetAct) return;

    setActivities((prev) =>
      prev.map((act) => {
        if (act.id === newActivityId) {
          return {
            ...act,
            actualStart: item.extractedData.actualStart || act.actualStart || "2026-08-28",
            actualFinish: item.extractedData.actualFinish || act.actualFinish || "2026-08-30",
            status: item.extractedData.progress === 100 ? "COMPLETED" : "IN_PROGRESS",
            progress: item.extractedData.progress || 100,
            confidence: 96,
            auditVerifiedBy: "Planner Remapped"
          };
        }
        return act;
      })
    );

    setReviewQueue((prev) => prev.filter((r) => r.id !== reviewId));

    const newAudit = {
      id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ", " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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

  // Create new L6 activity from unmatched item
  const createNewL6Activity = (reviewId, newCode, newName, discipline, area) => {
    const item = reviewQueue.find((r) => r.id === reviewId);
    const newAct = {
      id: newCode || `NEW-${Math.floor(100 + Math.random() * 900)}`,
      code: newCode || `NEW-${Math.floor(100 + Math.random() * 900)}`,
      name: newName || item?.rawText || "Field Created Activity",
      discipline: discipline || item?.discipline || "General",
      area: area || "Area B",
      wbsLevel: "L6",
      wbsPath: `NEXUS > Phase 2 > Unit 21 > ${discipline || "General"} > Field Additions > ${newCode}`,
      planStart: "2026-08-30",
      planFinish: "2026-09-02",
      actualStart: item?.extractedData?.actualStart || "2026-08-30",
      actualFinish: item?.extractedData?.actualFinish || null,
      status: item?.extractedData?.progress === 100 ? "COMPLETED" : "IN_PROGRESS",
      progress: item?.extractedData?.progress || 50,
      varianceDays: 0,
      confidence: 100,
      sourceDoc: item?.sourceFile || "Field Added",
      manpower: "Assigned Crew",
      equipment: "Standard site tooling",
      delayReason: "None - new micro-activity",
      auditVerifiedBy: "Planner Created L6"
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
  const ingestRawText = (rawText, fileName = "field_upload.txt", discipline = "Piping") => {
    const extracted = extractEntitiesFromText(rawText);
    const matchResult = matchFieldItemToSchedule(extracted, activities);

    const newQueueItem = {
      id: `QUEUE-${Math.floor(100 + Math.random() * 900)}`,
      fileName: fileName,
      fileType: fileName.endsWith('.xlsx') ? "Spreadsheet" : fileName.endsWith('.pdf') ? "PDF Report" : "Text Log",
      size: `${(rawText.length / 1024).toFixed(1)} KB`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      duration: "0.9s",
      status: "PROCESSED",
      itemCount: 1,
      icon: fileName.endsWith('.xlsx') ? "table_view" : fileName.endsWith('.pdf') ? "picture_as_pdf" : "text_snippet"
    };

    setIngestionQueue((prev) => [newQueueItem, ...prev]);

    // Update active matching screen
    setActiveMatchingItem({
      inputReportCode: `FR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(10 + Math.random() * 90)}`,
      rawText: rawText,
      discipline: extracted.discipline,
      area: extracted.location,
      extractedData: {
        actualStart: extracted.actualStart,
        actualFinish: extracted.actualFinish,
        progress: extracted.progress,
        delayReason: extracted.delayReason
      },
      primaryMatch: matchResult.topMatch,
      confidence: matchResult.confidence,
      matchReason: matchResult.reasons.join(". ") || "Matched by structural taxonomy and keyword similarity.",
      alternatives: matchResult.alternatives
    });

    if (matchResult.matchStatus === "AUTO_MATCHED") {
      // Auto update activity
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id === matchResult.topMatch.id) {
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
        id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ", " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        activityId: matchResult.topMatch.code,
        activityName: matchResult.topMatch.name,
        discipline: extracted.discipline,
        sourceDoc: fileName,
        rawStatement: rawText,
        extractedLogic: `Actual Finish: ${extracted.actualFinish || 'In Prog'} | Progress: ${extracted.progress}%`,
        matchedNode: `${matchResult.topMatch.code} (${matchResult.topMatch.name})`,
        confidence: matchResult.confidence,
        finalAction: `Auto-accepted (Confidence ${matchResult.confidence}%)`,
        status: "VERIFIED",
        verifiedBy: "AI Auto-Match Engine"
      };
      setAuditLog((prev) => [newAudit, ...prev]);

      showToast(`Auto-matched to ${matchResult.topMatch.code} (${matchResult.confidence}% confidence). Schedule updated!`);
      triggerConfetti();
    } else {
      // Add to review queue
      const newRev = {
        id: `REV-${Math.floor(100 + Math.random() * 900)}`,
        reportedDate: "30 AUG 2026",
        rawText: rawText,
        discipline: extracted.discipline,
        source: fileName,
        sourceFile: fileName,
        suggestedId: matchResult.topMatch?.code,
        suggestedName: matchResult.topMatch?.name || "Ambiguous Item",
        confidence: matchResult.confidence,
        status: matchResult.matchStatus,
        issueType: matchResult.confidence < 50 ? "Unmatched Terminology" : "Moderate Confidence Match",
        reason: matchResult.reasons.join(". ") || "Confidence below auto-match threshold (85%). Planner review required.",
        candidates: matchResult.alternatives.map((a) => ({ ...a, area: a.area || "Area A" })),
        extractedData: {
          actualStart: extracted.actualStart,
          actualFinish: extracted.actualFinish,
          progress: extracted.progress,
          manpower: extracted.manpower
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

    // Add user message
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const extracted = extractEntitiesFromText(text);
    const matchResult = matchFieldItemToSchedule(extracted, activities);

    let agentResponseText = "";
    if (matchResult.matchStatus === "AUTO_MATCHED") {
      agentResponseText = `Got it! I parsed your update:
- Discipline: ${extracted.discipline}
- Activity: ${matchResult.topMatch.code} (${matchResult.topMatch.name})
- Status: ${extracted.eventType} (${extracted.progress}%)
- Actual Dates: ${extracted.actualStart || 'N/A'} to ${extracted.actualFinish || 'Ongoing'}
- Confidence: ${matchResult.confidence}% (Auto-merged into master schedule!)`;
    } else {
      agentResponseText = `I have captured your report. It has been routed to the Planner Review Queue with ${matchResult.confidence}% confidence:
- Suggested Activity: ${matchResult.topMatch.code} (${matchResult.topMatch.name})
- Progress: ${extracted.progress}%
- Remarks: ${extracted.delayReason || "None"}`;
    }

    const agentMsg = {
      id: `msg-${Date.now() + 1}`,
      sender: "agent",
      text: agentResponseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      extracted: extracted,
      matched: matchResult.topMatch
    };

    setTimeAgentMessages((prev) => [...prev, userMsg, agentMsg]);

    // Process ingestion
    ingestRawText(text, "time_agent_voice_log.txt", extracted.discipline);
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
        activeMatchingItem,
        setActiveMatchingItem,
        selectedAuditId,
        setSelectedAuditId,
        timeAgentMessages,
        submitTimeAgentUpdate,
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
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-inverse-surface text-white px-5 py-3 shadow-2xl border-l-4 border-primary-container animate-bounce-short">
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
