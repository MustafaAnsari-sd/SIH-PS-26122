// SiteSync AI - Mock Data & Master WBS Hierarchy
// Integrated Refinery Expansion — Demo Project (Planning-to-Execution Bridge)

export const INITIAL_PROJECT_INFO = {
  id: "PRJ-IREP-2026",
  name: "Integrated Refinery Expansion — Demo Project",
  subTitle: "Phase 2 - Hydrocracker & Offsite Utilities Package",
  location: "Jurong Island Industrial Complex",
  client: "Integrated Petrochemical Corp",
  currentDate: "2026-08-16",
  plannedProgress: 72,
  actualProgress: 67,
  scheduleVariance: -5,
  totalActivities: 1248,
  completedActivities: 842,
  inProgressActivities: 279,
  delayedActivities: 96,
  atRiskActivities: 42,
  awaitingReviewActivities: 31,
  averageConfidence: 94.6,
  activeContractors: 16,
  manpowerOnSite: 1920,
  safeManHours: "4.8M hrs"
};

// Hierarchical Master Schedule (L1 to L6 WBS) with Multi-Discipline Activities
export const INITIAL_SCHEDULE_ACTIVITIES = [
  // ================= PIPING DISCIPLINE =================
  {
    id: "PIP-101",
    code: "PIP-101",
    name: "Erect Line 24\"-XX (Crude Overhead Line)",
    discipline: "Piping",
    area: "Unit 2 - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Piping > Line Erection > PIP-101",
    planStart: "2026-08-10",
    planFinish: "2026-08-14",
    actualStart: "2026-08-12",
    actualFinish: "2026-08-16",
    status: "DELAYED",
    progress: 100,
    varianceDays: 2,
    confidence: 96,
    sourceDoc: "piping_daily_report_16aug.pdf",
    sourceType: "Daily Report (PDF)",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "8 Pipefitters, 4 Riggers",
    equipment: "50T Mobile Crane #04",
    delayReason: "Crane unavailable during morning shift",
    submittedBy: "Foreman M. Rossi (Piping Supervisor)",
    timestamp: "2026-08-16 16:30",
    plannerApproval: "Auto-Approved (>95% confidence)",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "PIP-102",
    code: "PIP-102",
    name: "Weld Line 24\"-XX (Field Welds & Tie-ins)",
    discipline: "Piping",
    area: "Unit 2 - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Piping > Welding > PIP-102",
    planStart: "2026-08-14",
    planFinish: "2026-08-18",
    actualStart: "2026-08-15",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 45,
    varianceDays: 1,
    confidence: 94,
    sourceDoc: "piping_daily_report_16aug.pdf",
    sourceType: "Daily Report (PDF)",
    extractedEvent: "Started on 15 Aug 2026",
    manpower: "6 Certified Welders, 2 NDT Techs",
    equipment: "Welding Generators 400A",
    delayReason: "Preheat qualification delay",
    submittedBy: "Foreman M. Rossi (Piping Supervisor)",
    timestamp: "2026-08-16 16:30",
    plannerApproval: "Auto-Approved",
    auditVerifiedBy: "R. Sharma (Welding QC Inspector)"
  },
  {
    id: "PIP-103",
    code: "PIP-103",
    name: "Hydrotest Line 24\"-XX (Package HT-02)",
    discipline: "Piping",
    area: "Unit 2 - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Piping > Testing > PIP-103",
    planStart: "2026-08-19",
    planFinish: "2026-08-22",
    actualStart: null,
    actualFinish: null,
    status: "NOT_STARTED",
    progress: 0,
    varianceDays: 0,
    confidence: 92,
    sourceDoc: "baseline_schedule_rev4.xer",
    sourceType: "Primavera Baseline",
    extractedEvent: "Awaiting predecessor completion",
    manpower: "Hydrotest Crew (6 techs)",
    equipment: "Pressure Test Rig P-99",
    delayReason: "Pending weld NDT 100% sign-off",
    submittedBy: "Baseline Importer",
    timestamp: "2026-08-01 08:00",
    plannerApproval: "Baseline Approved",
    auditVerifiedBy: null
  },
  {
    id: "PIP-104",
    code: "PIP-104",
    name: "Erect Line 30\"-YY (Main Flare Header)",
    discipline: "Piping",
    area: "Unit 2 - Flare Corridor",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Piping > Flare Line > PIP-104",
    planStart: "2026-08-11",
    planFinish: "2026-08-15",
    actualStart: "2026-08-11",
    actualFinish: "2026-08-15",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 98,
    sourceDoc: "piping_isometrics_tracker.xlsx",
    sourceType: "Discipline Spreadsheet",
    extractedEvent: "Completed on 15 Aug 2026",
    manpower: "10 Fitters, 4 Riggers",
    equipment: "80T Crawler Crane",
    delayReason: "None - on schedule",
    submittedBy: "Foreman M. Rossi",
    timestamp: "2026-08-15 17:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },

  // ================= ELECTRICAL DISCIPLINE =================
  {
    id: "ELE-201",
    code: "ELE-201",
    name: "Cable Tray Installation (Substation 02 to Piperack)",
    discipline: "Electrical",
    area: "Unit 2 - Substation 02",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Electrical > Cable Trays > ELE-201",
    planStart: "2026-08-08",
    planFinish: "2026-08-12",
    actualStart: "2026-08-08",
    actualFinish: "2026-08-12",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 99,
    sourceDoc: "electrical_progress_week33.xlsx",
    sourceType: "Discipline Spreadsheet",
    extractedEvent: "Completed on 12 Aug 2026",
    manpower: "8 Electricians",
    equipment: "Scissor Lifts #02 & #03",
    delayReason: "None",
    submittedBy: "T. Vance (Electrical Lead)",
    timestamp: "2026-08-12 18:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "ELE-202",
    code: "ELE-202",
    name: "Power Cable Pulling (MV Feeder Cables 11kV)",
    discipline: "Electrical",
    area: "Unit 2 - Substation 02",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Electrical > Cable Pulling > ELE-202",
    planStart: "2026-08-13",
    planFinish: "2026-08-17",
    actualStart: "2026-08-14",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 60,
    varianceDays: 1,
    confidence: 89,
    sourceDoc: "site_diary_electrical.pdf",
    sourceType: "Site Diary (PDF)",
    extractedEvent: "Started on 14 Aug 2026",
    manpower: "12 Electricians (4 short of planned 16)",
    equipment: "Motorized Cable Winch 5T",
    delayReason: "Manpower shortage from subcontractor",
    submittedBy: "T. Vance (Electrical Lead)",
    timestamp: "2026-08-16 14:15",
    plannerApproval: "Auto-Approved",
    auditVerifiedBy: null
  },
  {
    id: "ELE-203",
    code: "ELE-203",
    name: "Cable Termination (Main Switchgear Incomer)",
    discipline: "Electrical",
    area: "Unit 2 - Substation 02",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Electrical > Terminations > ELE-203",
    planStart: "2026-08-15",
    planFinish: "2026-08-18",
    actualStart: "2026-08-15",
    actualFinish: "2026-08-16",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 92,
    sourceDoc: "electrical_daily_log_16aug.txt",
    sourceType: "Supervisor Note (Free Text)",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "4 High-Voltage Jointers",
    equipment: "Hydraulic Crimpers, Megger Tester",
    delayReason: "None",
    submittedBy: "T. Vance (Electrical Lead)",
    timestamp: "2026-08-16 15:45",
    plannerApproval: "Verified",
    auditVerifiedBy: "S. Al-Mansoor (Electrical QA/QC)"
  },

  // ================= CIVIL DISCIPLINE =================
  {
    id: "CIV-301",
    code: "CIV-301",
    name: "Foundation F-12 (Excavation & Rebar Binding)",
    discipline: "Civil",
    area: "Unit 2 - Foundation Block 12",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Civil > Foundations > CIV-301",
    planStart: "2026-08-04",
    planFinish: "2026-08-09",
    actualStart: "2026-08-04",
    actualFinish: "2026-08-09",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 99,
    sourceDoc: "civil_site_diary_aug.pdf",
    sourceType: "Site Diary (PDF)",
    extractedEvent: "Completed on 09 Aug 2026",
    manpower: "14 Barbenders, 6 Earthworkers",
    equipment: "CAT 320 Excavator",
    delayReason: "None",
    submittedBy: "G. Larson (Civil Supervisor)",
    timestamp: "2026-08-09 17:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "CIV-302",
    code: "CIV-302",
    name: "Equipment Foundation (Reboiler Base Formwork & Pour)",
    discipline: "Civil",
    area: "Unit 2 - Equipment Yard",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Civil > Equipment Bases > CIV-302",
    planStart: "2026-08-10",
    planFinish: "2026-08-15",
    actualStart: "2026-08-10",
    actualFinish: "2026-08-16",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 1,
    confidence: 97,
    sourceDoc: "civil_site_diary_aug.pdf",
    sourceType: "Site Diary (PDF)",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "16 Concreters, 4 Masons",
    equipment: "Schwing Stetter Boom Pump 42m",
    delayReason: "Rain interruption during final batch pour",
    submittedBy: "G. Larson (Civil Supervisor)",
    timestamp: "2026-08-16 11:30",
    plannerApproval: "Verified",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "CIV-303",
    code: "CIV-303",
    name: "Concrete Pouring (Piperack Bay 4 Anchor Pedestals)",
    discipline: "Civil",
    area: "Unit 2 - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Civil > Concrete Works > CIV-303",
    planStart: "2026-08-14",
    planFinish: "2026-08-17",
    actualStart: "2026-08-14",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 80,
    varianceDays: 0,
    confidence: 91,
    sourceDoc: "daily_progress_report_16aug.pdf",
    sourceType: "Daily Report (PDF)",
    extractedEvent: "In Progress (80%)",
    manpower: "10 Concreters, 2 Carpenters",
    equipment: "Transit Mixers x 3",
    delayReason: "None - on track",
    submittedBy: "G. Larson (Civil Supervisor)",
    timestamp: "2026-08-16 15:00",
    plannerApproval: "Auto-Approved",
    auditVerifiedBy: null
  },

  // ================= MECHANICAL DISCIPLINE =================
  {
    id: "MEC-401",
    code: "MEC-401",
    name: "Pump Installation (Centrifugal Charge Pump P-101)",
    discipline: "Mechanical",
    area: "Unit 2 - Pump Shelter",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Mechanical > Rotating Equipment > MEC-401",
    planStart: "2026-08-11",
    planFinish: "2026-08-14",
    actualStart: "2026-08-11",
    actualFinish: "2026-08-14",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 95,
    sourceDoc: "rotating_equipment_signoff.pdf",
    sourceType: "Equipment Sign-off (PDF)",
    extractedEvent: "Completed on 14 Aug 2026",
    manpower: "4 Millwrights, 2 Riggers",
    equipment: "Overhead Gantry Crane 10T",
    delayReason: "None",
    submittedBy: "D. Miller (Mechanical Lead)",
    timestamp: "2026-08-14 17:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "MEC-402",
    code: "MEC-402",
    name: "Equipment Alignment (Laser Alignment Pump P-101/P-102)",
    discipline: "Mechanical",
    area: "Unit 2 - Pump Shelter",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Mechanical > Alignment > MEC-402",
    planStart: "2026-08-15",
    planFinish: "2026-08-17",
    actualStart: "2026-08-15",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 75,
    varianceDays: 0,
    confidence: 93,
    sourceDoc: "supervisor_time_agent_log.txt",
    sourceType: "Time Agent Voice Log",
    extractedEvent: "In Progress (75%)",
    manpower: "3 Millwrights",
    equipment: "Laser Alignment Kit (Easy-Laser E710)",
    delayReason: "None - tolerance checked to 0.02mm",
    submittedBy: "D. Miller (Mechanical Lead)",
    timestamp: "2026-08-16 16:00",
    plannerApproval: "Auto-Approved",
    auditVerifiedBy: null
  },

  // ================= INSTRUMENTATION DISCIPLINE =================
  {
    id: "INS-501",
    code: "INS-501",
    name: "Instrument Installation (Control Valves & Transmitters)",
    discipline: "Instrumentation",
    area: "Unit 2 - Column V-201",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Instrumentation > In-line Instruments > INS-501",
    planStart: "2026-08-12",
    planFinish: "2026-08-16",
    actualStart: "2026-08-12",
    actualFinish: "2026-08-16",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 98,
    sourceDoc: "instrument_daily_tracker.xlsx",
    sourceType: "Discipline Spreadsheet",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "6 Instrument Techs",
    equipment: "Swagelok Bending Kits & Calibration Rig",
    delayReason: "None",
    submittedBy: "K. Lee (I&C Supervisor)",
    timestamp: "2026-08-16 14:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "K. Lee (Lead I&C Engineer)"
  },
  {
    id: "INS-502",
    code: "INS-502",
    name: "Loop Checking (DCS Loop Calibration Package 04)",
    discipline: "Instrumentation",
    area: "Unit 2 - Control Room 01",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > Instrumentation > Loop Checks > INS-502",
    planStart: "2026-08-16",
    planFinish: "2026-08-20",
    actualStart: "2026-08-16",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 25,
    varianceDays: 0,
    confidence: 90,
    sourceDoc: "daily_progress_report_16aug.pdf",
    sourceType: "Daily Report (PDF)",
    extractedEvent: "Started on 16 Aug 2026",
    manpower: "4 Commissioning Engineers",
    equipment: "Fluke 754 Process Calibrator",
    delayReason: "None - communications verified with DCS",
    submittedBy: "K. Lee (I&C Supervisor)",
    timestamp: "2026-08-16 17:00",
    plannerApproval: "Auto-Approved",
    auditVerifiedBy: null
  },

  // ================= HSE DISCIPLINE =================
  {
    id: "HSE-601",
    code: "HSE-601",
    name: "Safety Inspection (Confined Space Gas Testing Unit 2)",
    discipline: "HSE",
    area: "Unit 2 - Process Area",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > HSE > Safety Inspections > HSE-601",
    planStart: "2026-08-10",
    planFinish: "2026-08-16",
    actualStart: "2026-08-10",
    actualFinish: "2026-08-16",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 100,
    sourceDoc: "hse_daily_audit_16aug.pdf",
    sourceType: "Safety Audit (PDF)",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "2 Safety Officers",
    equipment: "Multi-gas 4-in-1 Sniffers",
    delayReason: "None - 0 incidents / 100% compliant",
    submittedBy: "S. Thorne (HSE Lead)",
    timestamp: "2026-08-16 12:00",
    plannerApproval: "Verified",
    auditVerifiedBy: "Chief Safety Officer"
  },
  {
    id: "HSE-602",
    code: "HSE-602",
    name: "Permit Closure (Hot Work & Crane Lift Permits)",
    discipline: "HSE",
    area: "Unit 2 - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "IREP > Unit 2 > HSE > Permits > HSE-602",
    planStart: "2026-08-16",
    planFinish: "2026-08-16",
    actualStart: "2026-08-16",
    actualFinish: "2026-08-16",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 100,
    sourceDoc: "hse_daily_audit_16aug.pdf",
    sourceType: "Safety Audit (PDF)",
    extractedEvent: "Completed on 16 Aug 2026",
    manpower: "1 Permit Coordinator",
    equipment: "PTW Digital Tablet System",
    delayReason: "None",
    submittedBy: "S. Thorne (HSE Lead)",
    timestamp: "2026-08-16 18:30",
    plannerApproval: "Verified",
    auditVerifiedBy: "Chief Safety Officer"
  }
];

// Sample Preloaded Field Documents for Realistic Demonstration
export const PRELOADED_SAMPLE_DOCS = [
  {
    id: "sample-dpr-1",
    name: "piping_daily_report_16aug.pdf",
    type: "Daily Progress Report (PDF)",
    discipline: "Piping",
    size: "1.8 MB",
    rawText: `Unit 2 piping work update: 24 inch XX spool erection completed on 16 Aug. Welding started on 15 Aug. Some work was delayed because the crane was unavailable.`,
    extractedCount: 2,
    matchedConfidence: 96
  },
  {
    id: "sample-excel-1",
    name: "piping_isometrics_tracker.xlsx",
    type: "Discipline Spreadsheet (XLSX)",
    discipline: "Piping",
    size: "640 KB",
    rawText: `[EXCEL SPREADSHEET EXTRACT: PIPING ISOMETRIC TRACKER]
Spool ID | Line Number | Area | Dia (inch) | Spool Status | Weld Joint Count | Weld Insp % | Start Date | Finish Date | Remarks
SP-201 | Line 24"-XX | Unit 2 | 24 | ERECTED | 14/14 | 100% | 2026-08-12 | 2026-08-16 | Crane unavailable delay +2d
SP-202 | Line 24"-XX | Unit 2 | 24 | WELDING | 6/14 | 45% | 2026-08-15 | - | Preheat qualification completed
SP-204 | Line 30"-YY | Unit 2 | 30 | ERECTED | 16/16 | 100% | 2026-08-11 | 2026-08-15 | Flare corridor spool complete`,
    extractedCount: 3,
    matchedConfidence: 95
  },
  {
    id: "sample-voice-1",
    name: "supervisor_voice_transcript_16aug.txt",
    type: "Supervisor Voice Diary (Audio/Text)",
    discipline: "Piping & Mechanical",
    size: "120 KB",
    rawText: `"SiteSync Time Agent log, 16 August, 4:30 PM. This is Marco Rossi, Piping Supervisor.
24 inch XX spool erection finished today. Welding started yesterday. We had a 2-day slip because crane 4 was unavailable during the morning shift. Also mechanical crew completed pump P-101 laser alignment today."`,
    extractedCount: 3,
    matchedConfidence: 96
  },
  {
    id: "sample-review-ambiguous",
    name: "unit2_ambiguous_site_note.txt",
    type: "Site Diary Note (Free Text)",
    discipline: "Piping",
    size: "45 KB",
    rawText: `Pipe erection completed in Unit 2. Work finished this afternoon with 8 pipefitters deployed.`,
    extractedCount: 1,
    matchedConfidence: 61
  },
  {
    id: "sample-review-unmatched",
    name: "temporary_support_field_ticket.pdf",
    type: "Field Change Ticket (PDF)",
    discipline: "Piping",
    size: "310 KB",
    rawText: `Temporary pipe support installation completed for vibration dampening near tie-in point Unit 2. New field fabrication scope.`,
    extractedCount: 1,
    matchedConfidence: 38
  }
];

// Planner Review Queue Items (Demonstrating 3 Matching Cases)
export const INITIAL_REVIEW_QUEUE = [
  // CASE 2: Medium/Low Confidence Ambiguous Match
  {
    id: "REV-201",
    reportedDate: "16 AUG 2026",
    rawText: "Pipe erection completed in Unit 2",
    discipline: "Piping",
    source: "Site Diary Note",
    sourceFile: "unit2_ambiguous_site_note.txt",
    suggestedId: "PIP-101",
    suggestedName: "Erect Line 24\"-XX",
    confidence: 61,
    status: "NEEDS_REVIEW",
    issueType: "Ambiguous Schedule Match",
    matchCategory: "CASE 2: MEDIUM CONFIDENCE",
    reason: "Field description lacks line number tag; multiple candidate lines exist in Unit 2.",
    candidates: [
      { id: "PIP-101", code: "PIP-101", name: "Erect Line 24\"-XX", confidence: 61, area: "Unit 2 - Piperack 101" },
      { id: "PIP-104", code: "PIP-104", name: "Erect Line 30\"-YY", confidence: 57, area: "Unit 2 - Flare Corridor" },
      { id: "PIP-108", code: "PIP-108", name: "Erect Line 36\"-ZZ (Cooling Water Return)", confidence: 49, area: "Unit 2 - Utility Yard" }
    ],
    extractedData: {
      actualStart: "2026-08-12",
      actualFinish: "2026-08-16",
      progress: 100,
      manpower: "8 Pipefitters",
      delayReason: "None specified"
    }
  },

  // CASE 3: Unmatched / New Activity Case
  {
    id: "REV-202",
    reportedDate: "16 AUG 2026",
    rawText: "Temporary pipe support installation completed",
    discipline: "Piping",
    source: "Field Change Ticket (PDF)",
    sourceFile: "temporary_support_field_ticket.pdf",
    suggestedId: null,
    suggestedName: "Unmatched Activity / Scope Gap",
    confidence: 38,
    status: "UNMATCHED",
    issueType: "No Baseline Activity Match",
    matchCategory: "CASE 3: UNMATCHED / NEW ACTIVITY",
    reason: "No suitable baseline activity found in Primavera schedule. Field micro-scope requires planner action to create a new L6 activity or link to auxiliary WBS node.",
    candidates: [
      { id: "PIP-101", code: "PIP-101", name: "Erect Line 24\"-XX", confidence: 38, area: "Unit 2" },
      { id: "PIP-102", code: "PIP-102", name: "Weld Line 24\"-XX", confidence: 29, area: "Unit 2" }
    ],
    extractedData: {
      actualStart: "2026-08-15",
      actualFinish: "2026-08-16",
      progress: 100,
      manpower: "4 Welders",
      delayReason: "Field change addition"
    }
  },

  // Additional Review Queue Item for Electrical
  {
    id: "REV-203",
    reportedDate: "16 AUG 2026",
    rawText: "Cable pull completed near boundary rack without tag",
    discipline: "Electrical",
    source: "Daily Excel Log",
    sourceFile: "electrical_progress_week33.xlsx",
    suggestedId: "ELE-202",
    suggestedName: "Power Cable Pulling (MV Feeder Cables 11kV)",
    confidence: 58,
    status: "NEEDS_REVIEW",
    issueType: "Missing Tag Identifier",
    matchCategory: "CASE 2: MEDIUM CONFIDENCE",
    reason: "Cable pull detected without specific circuit tag. Suggests ELE-202 based on area co-location.",
    candidates: [
      { id: "ELE-202", code: "ELE-202", name: "Power Cable Pulling (MV Feeder 11kV)", confidence: 58, area: "Unit 2 - Substation 02" },
      { id: "ELE-201", code: "ELE-201", name: "Cable Tray Installation", confidence: 44, area: "Unit 2 - Substation 02" }
    ],
    extractedData: {
      actualStart: "2026-08-14",
      actualFinish: "2026-08-16",
      progress: 60,
      manpower: "8 Electricians"
    }
  }
];

// Historical Intelligence & Institutional Memory
export const HISTORICAL_INTELLIGENCE = {
  projectsAnalyzed: 14,
  activitiesRecorded: 24860,
  historicalDelayEvents: 3412,
  executionPatternsIdentified: 148,
  
  // Benchmark highlight from prompt
  featuredBenchmark: {
    activity: "24\" Spool Erection",
    discipline: "Piping",
    historicalAvgDuration: "5.8 days",
    currentProjectDuration: "7.2 days",
    historicalDelayFrequency: "23%",
    commonDelayCauses: [
      { name: "Crane availability", pct: 38, impact: "+1.6 days avg" },
      { name: "Material availability", pct: 26, impact: "+2.1 days avg" },
      { name: "Welding clearance / NDT queues", pct: 21, impact: "+1.2 days avg" },
      { name: "Access constraints / SIMOPS", pct: 15, impact: "+0.9 days avg" }
    ],
    summaryNote: "Structured actual-progress data from completed projects becomes reusable execution knowledge for future planning, benchmarking and forecasting."
  },

  disciplineBenchmarks: [
    {
      discipline: "Piping",
      cpi: 0.82,
      spi: 0.79,
      avgVarianceDays: 1.8,
      riskLevel: "High",
      topDelayCause: "Crane availability & spool staging lag"
    },
    {
      discipline: "Electrical",
      cpi: 0.91,
      spi: 0.86,
      avgVarianceDays: 1.2,
      riskLevel: "Medium",
      topDelayCause: "Subcontractor manpower availability"
    },
    {
      discipline: "Civil",
      cpi: 1.04,
      spi: 0.99,
      avgVarianceDays: 0.3,
      riskLevel: "Low",
      topDelayCause: "Weather & curing humidity windows"
    },
    {
      discipline: "Mechanical",
      cpi: 1.08,
      spi: 1.02,
      avgVarianceDays: -0.1,
      riskLevel: "Low",
      topDelayCause: "Heavy rigging clearance"
    },
    {
      discipline: "Instrumentation",
      cpi: 1.02,
      spi: 1.05,
      avgVarianceDays: -0.2,
      riskLevel: "Low",
      topDelayCause: "Calibration bench turnaround"
    },
    {
      discipline: "HSE",
      cpi: 1.00,
      spi: 1.00,
      avgVarianceDays: 0.0,
      riskLevel: "Low",
      topDelayCause: "Permit authorization cycle"
    }
  ],

  durationBenchmarks: [
    {
      activityType: "24\" Pipe Spool Erection (per 100m)",
      plannedAvg: 4.5,
      actualAvg: 5.8,
      unit: "days",
      variancePct: "+29%",
      occurrences: 62,
      confidence: 96
    },
    {
      activityType: "Heavy Equipment Foundation Pour (>50m3)",
      plannedAvg: 5.0,
      actualAvg: 5.3,
      unit: "days",
      variancePct: "+6%",
      occurrences: 44,
      confidence: 98
    },
    {
      activityType: "Substation Cable Pulling (per 1000m)",
      plannedAvg: 3.5,
      actualAvg: 5.1,
      unit: "days",
      variancePct: "+46%",
      occurrences: 78,
      confidence: 92
    },
    {
      activityType: "Centrifugal Pump Laser Alignment",
      plannedAvg: 2.0,
      actualAvg: 2.2,
      unit: "days",
      variancePct: "+10%",
      occurrences: 56,
      confidence: 95
    }
  ],

  heuristicsRules: [
    {
      id: "HR-101",
      trigger: "24\" Spool Erection with Mobile Crane > 50T",
      risk: "Crane availability bottleneck adds 1.4x duration slip",
      confidence: 94,
      action: "Pre-book crane slot 48h in advance with logistics team",
      discipline: "Piping"
    },
    {
      id: "HR-204",
      trigger: "Substation Cable Tray Pulling > 500m",
      risk: "Subcontractor manpower absenteeism drops daily pull rate from 120m to 70m/day",
      confidence: 91,
      action: "Assign minimum 2 dedicated winch crews with standby jointers",
      discipline: "Electrical"
    },
    {
      id: "HR-308",
      trigger: "Major Concrete Foundation Pour (>50m3)",
      risk: "Batch plant delivery delays if scheduled during morning traffic window (07:00-09:30)",
      confidence: 96,
      action: "Schedule batch pours starting at 05:00 AM or night shift",
      discipline: "Civil"
    }
  ],

  presetQueries: [
    {
      query: "What is the historical average duration of 24-inch pipe spool erection in refinery projects?",
      answer: "Based on 62 historical occurrences across 14 EPC refinery projects, 24-inch pipe spool erection averages 5.8 actual days per 100 meters, compared to a planned baseline of 4.5 days (+29% variance). On the current Integrated Refinery project, it is trending at 7.2 days (+24% above historical norm). Top root causes: Crane availability (38%), Material staging lag (26%), and weld NDT inspection queues (21%). Recommendation: Apply a 1.28x duration buffer during L5 schedule calibration."
    },
    {
      query: "Why does Electrical Cable Tray and MV cable pulling frequently slip behind schedule?",
      answer: "Analysis of 78 past substation cable pulling packages reveals an average schedule variance of +1.6 days. The primary root cause in 68% of delayed events is subcontractor electrician shortage and permit-to-work turnaround times. Projects that deployed motorized 5T winches and pre-cleared weekly block permits reduced slippage by 54%."
    },
    {
      query: "How reliable are Civil foundation cure times across past project data?",
      answer: "Civil foundation pours demonstrate high schedule fidelity (SPI 0.99, average variance +0.3 days across 44 major equipment foundations). Automated maturity meters embedded during 28-day curing correlated with 98% confidence in achieving target 35 MPa compression strength on planned milestone dates."
    }
  ]
};

// Delay Root Causes & Risk Distribution matching prompt requirements
export const DELAYS_AND_RISKS = {
  activeCriticalDelays: 12,
  causes: [
    { name: "Crane unavailable", pct: 32, count: 28, color: "#1a1c1c", impact: "High" },
    { name: "Material unavailable", pct: 24, count: 21, color: "#5c5f60", impact: "High" },
    { name: "Design change", pct: 14, count: 12, color: "#705d00", impact: "Medium" },
    { name: "Access constraint", pct: 12, count: 10, color: "#c8c6c5", impact: "Medium" },
    { name: "Manpower shortage", pct: 10, count: 9, color: "#e2e2e2", impact: "Critical" },
    { name: "Weather", pct: 5, count: 4, color: "#ffd700", impact: "Low" },
    { name: "Other", pct: 3, count: 2, color: "#dadada", impact: "Low" }
  ],
  disciplineDelays: [
    { discipline: "Piping", count: 8, pct: 58, color: "#1a1c1c" },
    { discipline: "Electrical", count: 3, pct: 22, color: "#ffd700" },
    { discipline: "Civil", count: 2, pct: 14, color: "#5c5f60" },
    { discipline: "Mechanical", count: 1, pct: 6, color: "#c8c6c5" }
  ],
  aiRiskSignals: [
    {
      id: "RSK-01",
      title: "Crane Availability Bottleneck in Unit 2 Piperack",
      description: "Repeated piping delays (PIP-101, PIP-104) due to 50T crane scheduling conflicts. 3 downstream hydrotest packages (PIP-103) are at immediate risk of critical path slippage.",
      confidence: 96,
      impact: "HIGH",
      color: "#ba1a1a",
      recommendedAction: "Mobilize secondary 70T rough-terrain crane to dedicated Unit 2 zone for 14 days."
    },
    {
      id: "RSK-02",
      title: "Electrical Subcontractor Manpower Deficit",
      description: "Cable pulling in Substation 02 (ELE-202) is operating with 12 of 16 planned electricians. Trajectory projects a 4-day critical slip to substation energization milestone.",
      confidence: 92,
      impact: "CRITICAL",
      color: "#ba1a1a",
      recommendedAction: "Issue formal cure notice to electrical subcontractor and authorize 4 certified jointers on night shift."
    },
    {
      id: "RSK-03",
      title: "NDT Film Turnaround Queue for Tie-in Welds",
      description: "Radiographic testing queue averaging 36 hours turnaround vs 12 hours planned, impacting Golden Joint closures on 24\" lines.",
      confidence: 88,
      impact: "MEDIUM",
      color: "#705d00",
      recommendedAction: "Deploy digital radiography (DR) crawler rig to accelerate weld sign-offs to real-time."
    }
  ]
};

// Initial Audit Trail Log
export const INITIAL_AUDIT_LOG = [
  {
    id: "AUD-101",
    timestamp: "2026-08-16 16:30",
    activityId: "PIP-101",
    activityName: "Erect Line 24\"-XX",
    discipline: "Piping",
    sourceDoc: "piping_daily_report_16aug.pdf",
    rawStatement: "Unit 2 piping work update: 24 inch XX spool erection completed on 16 Aug. Some work was delayed because the crane was unavailable.",
    extractedLogic: "Event: Completed | Actual End: 2026-08-16 | Baseline End: 2026-08-14 | Variance: +2 days (DELAYED) | Delay: Crane unavailable",
    matchedNode: "PIP-101 (Erect Line 24\"-XX)",
    confidence: 96,
    finalAction: "Auto-Approved by Semantic Matching Engine (>95%)",
    status: "VERIFIED",
    verifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "AUD-102",
    timestamp: "2026-08-16 15:45",
    activityId: "ELE-203",
    activityName: "Cable Termination (Main Switchgear Incomer)",
    discipline: "Electrical",
    sourceDoc: "electrical_daily_log_16aug.txt",
    rawStatement: "Cable termination on Main Switchgear Incomer completed today with 4 certified jointers.",
    extractedLogic: "Event: Completed | Actual End: 2026-08-16 | Progress: 100% | Variance: 0 days",
    matchedNode: "ELE-203 (Cable Termination Switchgear)",
    confidence: 92,
    finalAction: "Verified & Committed to Baseline",
    status: "VERIFIED",
    verifiedBy: "S. Al-Mansoor (Electrical QA/QC)"
  },
  {
    id: "AUD-103",
    timestamp: "2026-08-16 11:30",
    activityId: "CIV-302",
    activityName: "Equipment Foundation (Reboiler Base Formwork & Pour)",
    discipline: "Civil",
    sourceDoc: "civil_site_diary_aug.pdf",
    rawStatement: "Reboiler base foundation formwork and final concrete pour completed on 16 Aug.",
    extractedLogic: "Event: Completed | Actual End: 2026-08-16 | Progress: 100% | Variance: +1 day",
    matchedNode: "CIV-302 (Equipment Foundation Reboiler)",
    confidence: 97,
    finalAction: "Auto-Merged into Master Schedule",
    status: "VERIFIED",
    verifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "AUD-104",
    timestamp: "2026-08-15 17:00",
    activityId: "PIP-104",
    activityName: "Erect Line 30\"-YY (Main Flare Header)",
    discipline: "Piping",
    sourceDoc: "piping_isometrics_tracker.xlsx",
    rawStatement: "SP-204 Line 30-YY erected 16/16 joints completed on 15 Aug.",
    extractedLogic: "Event: Completed | Actual End: 2026-08-15 | Variance: 0 days | Status: ON TRACK",
    matchedNode: "PIP-104 (Erect Line 30\"-YY)",
    confidence: 98,
    finalAction: "Discipline Spreadsheet Parsed & Committed",
    status: "VERIFIED",
    verifiedBy: "M. Rossi (Piping Supervisor)"
  }
];
