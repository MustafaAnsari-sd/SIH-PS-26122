// SiteSync AI - Mock Data & Master WBS Hierarchy

export const INITIAL_PROJECT_INFO = {
  id: "PRJ-NEXUS-2026",
  name: "NEXUS EPC – Refinery Expansion",
  subTitle: "Phase 2 - Hydrocracker & Utility Units",
  location: "Jurong Island Industrial Complex",
  client: "Nexus Petrochemical Corp",
  currentDate: "2026-08-30",
  overallProgress: 68.4,
  plannedProgress: 76.8,
  variance: -8.4,
  totalActivities: 1228,
  completedActivities: 742,
  inProgressActivities: 286,
  delayedActivities: 47,
  awaitingReviewActivities: 18,
  averageConfidence: 93.2,
  activeContractors: 14,
  manpowerOnSite: 1840,
  safeManHours: "4.2M hrs"
};

// Hierarchical Master Schedule (L1 to L6 WBS)
export const INITIAL_SCHEDULE_ACTIVITIES = [
  // L4: Piping
  {
    id: "PIP-1045",
    code: "PIP-1045",
    name: "Erect Line 24\"-XX (Crude Overhead Line)",
    discipline: "Piping",
    area: "Area A - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Piping > Line Erection > PIP-1045",
    planStart: "2026-08-25",
    planFinish: "2026-08-28",
    actualStart: "2026-08-27",
    actualFinish: "2026-08-30",
    status: "DELAYED",
    progress: 100,
    varianceDays: 2,
    confidence: 95,
    sourceDoc: "daily_progress_30_aug.pdf",
    manpower: "8 Pipefitters, 4 Riggers",
    equipment: "50T Mobile Crane #04",
    delayReason: "Late release of hydrotest blinds from warehouse",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "PIP-1046",
    code: "PIP-1046",
    name: "Erect Line 24\"-XY (Reflux Return)",
    discipline: "Piping",
    area: "Area A - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Piping > Line Erection > PIP-1046",
    planStart: "2026-08-28",
    planFinish: "2026-08-31",
    actualStart: "2026-08-29",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 60,
    varianceDays: 1,
    confidence: 88,
    sourceDoc: "piping_progress.xlsx",
    manpower: "6 Pipefitters, 2 Riggers",
    equipment: "35T Crane #02",
    delayReason: "Joint welding inspection queue",
    auditVerifiedBy: null
  },
  {
    id: "PIP-1039",
    code: "PIP-1039",
    name: "Install Spring & Guide Pipe Supports (Area A)",
    discipline: "Piping",
    area: "Area A - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Piping > Supports > PIP-1039",
    planStart: "2026-08-20",
    planFinish: "2026-08-24",
    actualStart: "2026-08-20",
    actualFinish: "2026-08-24",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 98,
    sourceDoc: "daily_progress_24_aug.pdf",
    manpower: "4 Fitters",
    equipment: "Boom Lift #07",
    delayReason: "None",
    auditVerifiedBy: "M. Tan (QC Inspector)"
  },
  {
    id: "PIP-1048",
    code: "PIP-1048",
    name: "Hydrotest Line 24\"-XX (Package HT-21-04)",
    discipline: "Piping",
    area: "Area A - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Piping > Testing > PIP-1048",
    planStart: "2026-08-31",
    planFinish: "2026-09-02",
    actualStart: null,
    actualFinish: null,
    status: "NOT_STARTED",
    progress: 0,
    varianceDays: 0,
    confidence: 92,
    sourceDoc: "baseline_schedule_rev4.xer",
    manpower: "Hydrotest Crew (6 techs)",
    equipment: "Pressure Pump Rig P-99",
    delayReason: "Awaiting preceding spool sign-off",
    auditVerifiedBy: null
  },
  {
    id: "PIP-1052",
    code: "PIP-1052",
    name: "Golden Joint Welding on 18\" Transfer Line",
    discipline: "Piping",
    area: "Area C - Column V-201",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Piping > Welding > PIP-1052",
    planStart: "2026-08-24",
    planFinish: "2026-08-27",
    actualStart: "2026-08-24",
    actualFinish: "2026-08-29",
    status: "DELAYED",
    progress: 100,
    varianceDays: 2,
    confidence: 94,
    sourceDoc: "piping_progress.xlsx",
    manpower: "4 High-Pressure Welders, 2 NDT Techs",
    equipment: "X-Ray Crawler Rig",
    delayReason: "NDT film re-take required due to humidity",
    auditVerifiedBy: "R. Sharma (Welding Inspector)"
  },

  // L4: Civil & Structural
  {
    id: "CIV-021",
    code: "CIV-021",
    name: "Foundation F-102 Concrete Pour (Reboiler Base)",
    discipline: "Civil",
    area: "Area B - Equipment Yard",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Civil > Foundations > CIV-021",
    planStart: "2026-08-20",
    planFinish: "2026-08-25",
    actualStart: "2026-08-20",
    actualFinish: "2026-08-25",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 98,
    sourceDoc: "civil_site_diary_week34.pdf",
    manpower: "12 Concreters, 4 Masons",
    equipment: "Concrete Boom Pump 42m",
    delayReason: "None",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "CIV-024",
    code: "CIV-024",
    name: "Pedestal Grouting for Pump P-101/P-102",
    discipline: "Civil",
    area: "Area B - Equipment Yard",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Civil > Foundations > CIV-024",
    planStart: "2026-08-27",
    planFinish: "2026-08-30",
    actualStart: "2026-08-28",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 75,
    varianceDays: 1,
    confidence: 89,
    sourceDoc: "civil_site_diary_week34.pdf",
    manpower: "6 Grouting specialists",
    equipment: "Non-shrink grout mixer",
    delayReason: "Weather shift (high morning rainfall)",
    auditVerifiedBy: null
  },
  {
    id: "STR-442",
    code: "STR-442",
    name: "Structural Steel Frame Erection Tier 2 (Area A)",
    discipline: "Civil",
    area: "Area A - Piperack 101",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Structural > Tier 2 Framing > STR-442",
    planStart: "2026-08-26",
    planFinish: "2026-08-29",
    actualStart: "2026-08-26",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 80,
    varianceDays: 0,
    confidence: 88,
    sourceDoc: "daily_progress_30_aug.pdf",
    manpower: "10 Riggers, 4 Bolters",
    equipment: "80T Crawler Crane",
    delayReason: "None - on schedule",
    auditVerifiedBy: null
  },

  // L4: Electrical & Instrumentation
  {
    id: "ELE-302",
    code: "ELE-302",
    name: "Cable Tray Installation & Pulling Area B Substation",
    discipline: "Electrical",
    area: "Area B - Substation 03",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Electrical > Cable Trays > ELE-302",
    planStart: "2026-08-22",
    planFinish: "2026-08-27",
    actualStart: "2026-08-24",
    actualFinish: null,
    status: "DELAYED",
    progress: 55,
    varianceDays: 4,
    confidence: 78,
    sourceDoc: "electrical_progress.xlsx",
    manpower: "8 Electricians (4 short of planned 12)",
    equipment: "Cable Winch 5T",
    delayReason: "Subcontractor manpower shortage",
    auditVerifiedBy: null
  },
  {
    id: "ELE-315",
    code: "ELE-315",
    name: "Main Transformer TX-01 Glanding & Termination",
    discipline: "Electrical",
    area: "Area B - Substation 03",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Electrical > Transformers > ELE-315",
    planStart: "2026-08-28",
    planFinish: "2026-09-01",
    actualStart: "2026-08-29",
    actualFinish: null,
    status: "IN_PROGRESS",
    progress: 40,
    varianceDays: 1,
    confidence: 91,
    sourceDoc: "voice_time_agent_log_30aug.json",
    manpower: "4 High-Voltage certified jointers",
    equipment: "Hydraulic Crimper, Megger tester",
    delayReason: "Permit to work authorization delay",
    auditVerifiedBy: null
  },
  {
    id: "INS-501",
    code: "INS-501",
    name: "Instrument Air Tubing Hookup on Control Valves",
    discipline: "Instrumentation",
    area: "Area C - Column V-201",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Instrumentation > Tubing > INS-501",
    planStart: "2026-08-25",
    planFinish: "2026-08-29",
    actualStart: "2026-08-25",
    actualFinish: "2026-08-29",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 96,
    sourceDoc: "daily_progress_30_aug.pdf",
    manpower: "6 Instrument Techs",
    equipment: "Swagelok bending kits",
    delayReason: "None",
    auditVerifiedBy: "K. Lee (Lead I&C Engineer)"
  },

  // L4: Mechanical & Static Equipment
  {
    id: "MEC-201",
    code: "MEC-201",
    name: "Heavy Lift & Rigging of Deethanizer Column V-201",
    discipline: "Mechanical",
    area: "Area C - Process Unit",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Mechanical > Static Equipment > MEC-201",
    planStart: "2026-08-15",
    planFinish: "2026-08-18",
    actualStart: "2026-08-15",
    actualFinish: "2026-08-18",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 99,
    sourceDoc: "heavy_lift_signoff_rev1.pdf",
    manpower: "Specialist Rigging Team (18 personnel)",
    equipment: "600T Demag Heavy Crane",
    delayReason: "None",
    auditVerifiedBy: "Director of Construction"
  },
  {
    id: "MEC-210",
    code: "MEC-210",
    name: "Installation & Alignment of Centrifugal Pump P-101",
    discipline: "Mechanical",
    area: "Area B - Pump Shelter",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > Mechanical > Rotating Equipment > MEC-210",
    planStart: "2026-08-27",
    planFinish: "2026-08-30",
    actualStart: "2026-08-28",
    actualFinish: "2026-08-30",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 91,
    sourceDoc: "voice_time_agent_log_30aug.json",
    manpower: "4 Millwrights",
    equipment: "Laser Alignment Kit Easy-Laser",
    delayReason: "Resolved alignment ambiguity with P-102",
    auditVerifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "HSE-101",
    code: "HSE-101",
    name: "Confined Space Gas Testing & Permit Clearance",
    discipline: "HSE",
    area: "Area C - Column V-201",
    wbsLevel: "L6",
    wbsPath: "NEXUS > Phase 2 > Unit 21 > HSE > Safety Inspections > HSE-101",
    planStart: "2026-08-25",
    planFinish: "2026-08-30",
    actualStart: "2026-08-25",
    actualFinish: "2026-08-30",
    status: "COMPLETED",
    progress: 100,
    varianceDays: 0,
    confidence: 100,
    sourceDoc: "hse_daily_audit_30aug.pdf",
    manpower: "2 Safety Officers",
    equipment: "Multi-gas 4-in-1 Sniffers",
    delayReason: "None - 0 incidents",
    auditVerifiedBy: "Chief Safety Officer"
  }
];

// Sample Preloaded Field Documents for Quick Test
export const PRELOADED_SAMPLE_DOCS = [
  {
    id: "sample-dpr-1",
    name: "daily_progress_30_aug.pdf",
    type: "Daily Progress Report (PDF)",
    discipline: "Piping & Civil",
    size: "2.4 MB",
    rawText: `DAILY PROGRESS REPORT - 30 AUG 2026
Location: Unit 21 Refinery Expansion - Area A & Area B
Submitted by: Foreman J. Smith (Piping Supervisor)

Summary of Activities:
1. Piping team completed erection of 24 inch Line XX in Area A piperack. Work started on 27 Aug and was completed today. Minor support work remains.
2. Structural team progressed with Structural Steel Frame Tier 2 erection in Area A. Currently 80% finished, 10 riggers deployed.
3. Instrument team completed tubing hookup on all control valves in Area C (100% completed today).
4. Foundation F-102 curing is finished and passed 28-day compression test with 35 MPa.

Delays & Blockers:
- Area B Substation electrical cable tray work is delayed 4 days due to subcontractor manpower deficit. Need 4 additional electricians urgently.`,
    extractedCount: 5,
    matchedConfidence: 95
  },
  {
    id: "sample-excel-1",
    name: "piping_discipline_tracker_rev3.xlsx",
    type: "Discipline Spreadsheet (XLSX)",
    discipline: "Piping",
    size: "856 KB",
    rawText: `[EXCEL SPREADSHEET EXTRACT: PIPING ISOMETRIC TRACKER]
Spool ID | Line Number | Area | Dia (inch) | Spool Status | Weld Joint Count | Weld Insp % | Start Date | Finish Date | Remarks
SP-21-001 | Line 24"-XX | Area A | 24 | ERECTED | 14/14 | 100% | 2026-08-27 | 2026-08-30 | Line erection completed on time
SP-21-002 | Line 24"-XY | Area A | 24 | IN PROGRESS | 8/14 | 60% | 2026-08-29 | - | Fit-up verified, root pass started
SP-21-044 | Line 18"-GJ | Area C | 18 | COMPLETED | 6/6 | 100% | 2026-08-24 | 2026-08-29 | Golden joint X-ray approved (+2d delay)
SP-21-098 | Line 12"-CS | Area B | 12 | ON HOLD | 0/8 | 0% | - | - | Pipe spool material not delivered by supplier`,
    extractedCount: 4,
    matchedConfidence: 93
  },
  {
    id: "sample-voice-1",
    name: "site_diary_supervisor_voice_transcript.txt",
    type: "Supervisor Voice Diary (Audio/Text)",
    discipline: "Mechanical & Electrical",
    size: "180 KB",
    rawText: `"SiteSync Time Agent log, 30th August, 3:30 PM. This is Dave, Rotating Equipment Lead.
We just finished the installation and laser alignment for centrifugal pump P-101 in Area B pump shelter. Started yesterday morning August 28 and completed today at 2:00 PM. Alignment tolerance within 0.03mm.
Also, electrical crew started glanding on Main Transformer TX-01 in Substation 03 yesterday 29th Aug, currently around 40% complete. However, we had a 3-hour delay this morning waiting for hot work permit clearance."`,
    extractedCount: 3,
    matchedConfidence: 91
  }
];

// Planner Review Queue Items (Requiring human-in-the-loop decision)
export const INITIAL_REVIEW_QUEUE = [
  {
    id: "REV-101",
    reportedDate: "30 AUG 2026",
    rawText: "Pump installation and initial alignment completed in pump shelter Area B.",
    discipline: "Mechanical",
    source: "Site Diary (Voice)",
    sourceFile: "site_diary_supervisor_voice_transcript.txt",
    suggestedId: "MEC-210",
    suggestedName: "Installation & Alignment of Centrifugal Pump P-101",
    confidence: 61,
    status: "NEEDS_REVIEW",
    issueType: "Ambiguous Equipment Tag",
    reason: "AI cannot differentiate between P-101, P-102, or P-103 in Area B.",
    candidates: [
      { id: "MEC-210", name: "Installation & Alignment of Pump P-101", confidence: 61, area: "Area B" },
      { id: "MEC-211", name: "Installation & Alignment of Pump P-102", confidence: 58, area: "Area B" },
      { id: "MEC-212", name: "Installation & Alignment of Pump P-103", confidence: 54, area: "Area C" }
    ],
    extractedData: {
      actualStart: "2026-08-28",
      actualFinish: "2026-08-30",
      progress: 100,
      manpower: "4 Millwrights"
    }
  },
  {
    id: "REV-102",
    reportedDate: "30 AUG 2026",
    rawText: "Cable tray pull without tag - 150 meters installed near boundary rack.",
    discipline: "Electrical",
    source: "Daily Excel Log",
    sourceFile: "electrical_progress.xlsx",
    suggestedId: null,
    suggestedName: "Unmapped / New Activity",
    confidence: 42,
    status: "UNMATCHED",
    issueType: "Granularity Mismatch",
    reason: "Description contains field-level micro segment not explicitly defined in baseline WBS.",
    candidates: [
      { id: "ELE-302", name: "Cable Tray Installation Area B Substation", confidence: 42, area: "Area B" },
      { id: "ELE-308", name: "Perimeter Lighting Cable Conduit Pull", confidence: 38, area: "Area B" }
    ],
    extractedData: {
      actualStart: "2026-08-30",
      actualFinish: null,
      progress: 45,
      quantity: "150m"
    }
  },
  {
    id: "REV-103",
    reportedDate: "30 AUG 2026",
    rawText: "Heavy crane staging for Column V-201 derigging and hook release.",
    discipline: "Mechanical",
    source: "Daily Progress Report",
    sourceFile: "daily_progress_30_aug.pdf",
    suggestedId: "MEC-201",
    suggestedName: "Heavy Lift & Rigging of Deethanizer Column V-201",
    confidence: 76,
    status: "NEEDS_REVIEW",
    issueType: "Post-Activity Verification",
    reason: "Activity was marked 100% completed earlier; verify if this is auxiliary derigging step.",
    candidates: [
      { id: "MEC-201", name: "Heavy Lift & Rigging of Column V-201", confidence: 76, area: "Area C" },
      { id: "MEC-202", name: "Column V-201 Internal Trays Installation", confidence: 49, area: "Area C" }
    ],
    extractedData: {
      actualStart: "2026-08-30",
      actualFinish: "2026-08-30",
      progress: 100
    }
  }
];

// Historical Intelligence & Institutional Memory
export const HISTORICAL_INTELLIGENCE = {
  projectsAnalyzed: 12,
  activitiesRecorded: 18642,
  historicalDelayEvents: 2841,
  executionPatternsIdentified: 126,
  disciplineBenchmarks: [
    {
      discipline: "Civil",
      cpi: 1.02,
      spi: 0.98,
      avgVarianceDays: 0.4,
      riskLevel: "Low",
      topDelayCause: "Weather / Concrete curing humidity"
    },
    {
      discipline: "Piping",
      cpi: 0.78,
      spi: 0.82,
      avgVarianceDays: 1.6,
      riskLevel: "High",
      topDelayCause: "Spool delivery & weld NDT clearance"
    },
    {
      discipline: "Mechanical",
      cpi: 1.10,
      spi: 1.04,
      avgVarianceDays: -0.2,
      riskLevel: "Low",
      topDelayCause: "Heavy crane mobilization windows"
    },
    {
      discipline: "Electrical",
      cpi: 0.92,
      spi: 0.88,
      avgVarianceDays: 2.1,
      riskLevel: "Medium",
      topDelayCause: "Subcontractor manpower availability"
    }
  ],
  durationBenchmarks: [
    {
      activityType: "24\" Pipe Spool Erection (per 100m)",
      plannedAvg: 4.2,
      actualAvg: 5.8,
      unit: "days",
      variancePct: "+38%",
      occurrences: 48,
      confidence: 94
    },
    {
      activityType: "Major Equipment Foundation Pour (>50m3)",
      plannedAvg: 5.0,
      actualAvg: 5.2,
      unit: "days",
      variancePct: "+4%",
      occurrences: 32,
      confidence: 97
    },
    {
      activityType: "Cable Tray Pulling Substation (per 500m)",
      plannedAvg: 3.5,
      actualAvg: 5.6,
      unit: "days",
      variancePct: "+60%",
      occurrences: 64,
      confidence: 91
    },
    {
      activityType: "Hydrotest Package Sign-off",
      plannedAvg: 2.0,
      actualAvg: 3.1,
      unit: "days",
      variancePct: "+55%",
      occurrences: 52,
      confidence: 89
    }
  ],
  heuristicsRules: [
    {
      id: "HR-402",
      trigger: "Pipe Erection in monsoon season (Nov-Jan)",
      risk: "+35% duration variance from welding shelter delays",
      confidence: 92,
      action: "Buffer L5 schedule by 1.4x for outdoor piperacks",
      discipline: "Piping"
    },
    {
      id: "HR-511",
      trigger: "Substation Cable Tray Pulling > 300m",
      risk: "Manpower bottleneck; avg daily rate drops from 80m to 45m/day",
      confidence: 88,
      action: "Assign minimum 2 dedicated winch crews",
      discipline: "Electrical"
    },
    {
      id: "HR-209",
      trigger: "Large Static Column Heavy Lift (>100T)",
      risk: "Wind speed > 20 knots causes 1-2 day staging hold",
      confidence: 95,
      action: "Require 72-hour weather window lock before crane mobilization",
      discipline: "Mechanical"
    },
    {
      id: "HR-318",
      trigger: "Multiple Contractor Co-location in Area B",
      risk: "Simultaneous Operations (SIMOPS) permit conflicts",
      confidence: 86,
      action: "Enforce staggered work shift planning (Day: Piping / Night: Electrical)",
      discipline: "HSE"
    }
  ],
  presetQueries: [
    {
      query: "What is the historical average duration of 24-inch pipe spool erection in refinery projects?",
      answer: "Based on 48 historical occurrences across 12 EPC refinery projects, 24-inch pipe spool erection averages 5.8 actual days per 100 meters, compared to a planned baseline of 4.2 days (+38% variance). The primary root cause is material staging lag (28%) and weld NDT inspection queues (24%). Recommendation: Apply a 1.35x duration factor during L5 schedule calibration."
    },
    {
      query: "Why does Electrical Cable Tray pulling frequently slip behind schedule?",
      answer: "Analysis of 64 past substation cable tray activities reveals a recurring -12% schedule performance index (SPI 0.88). The root cause in 74% of delayed events is subcontractor electrician absenteeism and permit-to-work turnaround times. Sites that pre-cleared weekly block permits reduced slippage by 62%."
    },
    {
      query: "How reliable are Civil foundation cure times across past project data?",
      answer: "Civil foundation pours have high schedule fidelity (SPI 0.98, average variance +0.4 days across 32 major equipment pours). Temperature and humidity sensors embedded during 28-day curing correlated with 97% confidence in achieving target MPa on planned milestone dates."
    }
  ]
};

// Delay Root Causes & Risk Distribution
export const DELAYS_AND_RISKS = {
  activeCriticalDelays: 8,
  causes: [
    { name: "Manpower Shortage", pct: 35, count: 18, color: "#1a1c1c" },
    { name: "Material Availability", pct: 28, count: 14, color: "#5c5f60" },
    { name: "Equipment Breakdown", pct: 15, count: 8, color: "#c8c6c5" },
    { name: "Weather / Environment", pct: 12, count: 6, color: "#e2e2e2" },
    { name: "Design Revisions", pct: 10, count: 5, color: "#dadada" }
  ],
  disciplineDelays: [
    { discipline: "Piping", count: 8, pct: 60, color: "#1a1c1c" },
    { discipline: "Civil", count: 4, pct: 30, color: "#5c5f60" },
    { discipline: "Electrical", count: 2, pct: 10, color: "#ffd700" }
  ],
  aiRiskSignals: [
    {
      id: "RSK-01",
      title: "Systemic Material Delay Pattern in Piping Area A",
      description: "Repeated piping delays detected around material availability. Analysis of historical data suggests a supply chain bottleneck for 12\" and 24\" carbon steel pipe spools affecting Area A and C.",
      confidence: 88,
      impact: "HIGH",
      color: "#f57f17",
      recommendedAction: "Pre-order replacement fittings from local stockist to prevent critical path slippage."
    },
    {
      id: "RSK-02",
      title: "Electrical Schedule Variance Increasing",
      description: "Electrical activities (Cable Tray pulling in Area B Substation) show compounding schedule variance over the last 14 days. Current trajectory projects a 12-day critical path delay to main power energization if mitigation is not implemented.",
      confidence: 92,
      impact: "CRITICAL",
      color: "#ba1a1a",
      recommendedAction: "Authorize 4 additional certified electricians on night shift to recover 3 days."
    },
    {
      id: "RSK-03",
      title: "Weather Window Risk for Heavy Rigging",
      description: "Meteorological forecasts predict high wind gusts (>25 knots) next Thursday, coinciding with scheduled V-202 column lifting. Historical memory suggests high probability of rigging suspension.",
      confidence: 85,
      impact: "MEDIUM",
      color: "#705d00",
      recommendedAction: "Advance crane positioning by 24 hours to utilize the Wednesday morning low-wind slot."
    }
  ]
};

// Initial Audit Trail Log
export const INITIAL_AUDIT_LOG = [
  {
    id: "AUD-901",
    timestamp: "2026-08-30 11:05 AM",
    activityId: "PIP-1045",
    activityName: "Erect Line 24\"-XX",
    discipline: "Piping",
    sourceDoc: "daily_progress_30_aug.pdf",
    rawStatement: "Piping team completed erection of 24 inch Line XX in Area A piperack. Work started on 27 Aug and was completed today.",
    extractedLogic: "Actual Start: 2026-08-27 | Actual Finish: 2026-08-30 | Progress: 100%",
    matchedNode: "PIP-1045 (Erect Line 24\"-XX)",
    confidence: 95,
    finalAction: "Auto-accepted by AI Engine, Verified by J. Doe",
    status: "VERIFIED",
    verifiedBy: "J. Doe (Lead Planner)"
  },
  {
    id: "AUD-902",
    timestamp: "2026-08-30 10:45 AM",
    activityId: "CIV-021",
    activityName: "Foundation F-102 Concrete Pour",
    discipline: "Civil",
    sourceDoc: "civil_site_diary_week34.pdf",
    rawStatement: "Foundation F-102 curing is finished and passed 28-day compression test with 35 MPa.",
    extractedLogic: "Actual Finish: 2026-08-25 | Progress: 100% | Variance: 0 days",
    matchedNode: "CIV-021 (Foundation F-102)",
    confidence: 98,
    finalAction: "Auto-Merged into Master Schedule",
    status: "VERIFIED",
    verifiedBy: "Auto AI Rule (>95% confidence)"
  },
  {
    id: "AUD-903",
    timestamp: "2026-08-30 09:30 AM",
    activityId: "INS-501",
    activityName: "Instrument Air Tubing Hookup",
    discipline: "Instrumentation",
    sourceDoc: "daily_progress_30_aug.pdf",
    rawStatement: "Instrument team completed tubing hookup on all control valves in Area C (100% completed today).",
    extractedLogic: "Actual Finish: 2026-08-29 | Progress: 100%",
    matchedNode: "INS-501 (Instrument Air Tubing Hookup)",
    confidence: 96,
    finalAction: "Verified by K. Lee (Lead I&C Engineer)",
    status: "VERIFIED",
    verifiedBy: "K. Lee"
  },
  {
    id: "AUD-904",
    timestamp: "2026-08-29 05:15 PM",
    activityId: "PIP-1052",
    activityName: "Golden Joint Welding on 18\" Transfer Line",
    discipline: "Piping",
    sourceDoc: "piping_progress.xlsx",
    rawStatement: "SP-21-044 Line 18-GJ completed 6/6 welds, golden joint X-ray approved (+2d delay).",
    extractedLogic: "Actual Finish: 2026-08-29 | Variance: +2 days | Status: DELAYED",
    matchedNode: "PIP-1052 (Golden Joint Welding 18\")",
    confidence: 94,
    finalAction: "Approved with Delay Root-Cause: NDT Film Re-take",
    status: "VERIFIED",
    verifiedBy: "R. Sharma (Welding Inspector)"
  }
];
