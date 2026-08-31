# SiteSync AI — Planning-to-Execution Bridge for Infrastructure Projects

[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Smart India Hackathon Problem Statement:**  
> *"Intelligent Data Capture & Schedule-Linking Layer for Infrastructure Project Management: Real-Time Actual Progress Tracking (Planning-to-Execution Bridge)."*  
> **Project:** Integrated Refinery Expansion — Demo Project  
> **Core Theme:** Industrial Precision (`#FFD700` High-Visibility Gold / `#1A1C1C` Dark Charcoal)

---

## 🎯 Core Product Concept & Slogan

```
┌─────────────────────────────────────────────────────────┐
│ PRIMAVERA / MS PROJECT = WHAT WAS PLANNED               │
│ SITE REPORTS / SUPERVISOR UPDATES = WHAT ACTUALLY HAPPENED │
│ OUR PLATFORM = THE INTELLIGENT BRIDGE BETWEEN THEM       │
└─────────────────────────────────────────────────────────┘
```

The platform does **NOT** replace Primavera or MS Project. It acts as an **intelligent data capture and schedule-linking layer** between messy field execution and formal planning systems.

```mermaid
flowchart LR
    subgraph FieldExecution["Messy Field Execution Data"]
        F1["Daily Reports (PDF)"]
        F2["Discipline Spreadsheets (XLSX/CSV)"]
        F3["Supervisor Voice / Time Agent"]
        F4["Site Diaries / Notes"]
    end

    subgraph SiteSyncEngine["SiteSync AI Layer (Our Platform)"]
        E1["Data Intake & Ingestion"]
        E2["AI Extraction & Event Parsing"]
        E3["Semantic Schedule Matcher"]
        E4["Confidence Evaluator"]
        E5{"Confidence Threshold"}
        E6["Auto-Commit Engine (>=85%)"]
        E7["Planner Review Queue (<85%)"]
        E8["Structured Progress Record"]
    end

    subgraph PlanningSystems["Baseline Planning Systems"]
        P1["Primavera P6 EPPM"]
        P2["MS Project / PMIS"]
        P3["L1-L6 WBS Hierarchy"]
    end

    subgraph Outcomes["Project Intelligence & Value"]
        O1["Baseline vs Actual Gantt"]
        O2["Delays & Risks Analytics"]
        O3["Complete Audit Trail"]
        O4["Institutional Memory & Knowledge Base"]
    end

    FieldExecution --> E1
    E1 --> E2
    E2 --> E3
    P1 & P2 & P3 <--> E3
    E3 --> E4
    E4 --> E5
    E5 -- "High (>=85%)" --> E6
    E5 -- "Medium/Low/Unmatched" --> E7
    E7 -- "Human Approval / Remap" --> E8
    E6 --> E8
    E8 --> O1 & O2 & O3 & O4
```

---

## 👥 Dual Role Experience & Role Switcher

The application features an interactive **Role Switcher** located in the top navigation header:

1. **Role 1 — Discipline Supervisor / Discipline Head (e.g. Piping Head - Marco Rossi)**
   - Upload daily reports, PDF files, spreadsheets, and free-text updates
   - Use conversational **Time Agent** to log speech notes
   - View extracted activities and confidence scores
   - Track discipline-specific progress

2. **Role 2 — Project Manager / Lead Planner (Dave Miller)**
   - Master executive overview dashboard across all 6 disciplines
   - Baseline vs Actual Gantt timeline with variance tracking
   - Approve, remap, or create new L6 activities in the **Planner Review Queue**
   - Delay root-cause analytics and early-warning risk mitigation
   - Execution Knowledge Base (Institutional Memory) and complete Audit Trail

---

## 🎬 11-Step Guided Presentation Story Walkthrough

The platform includes a built-in interactive **Demo Walkthrough Controller** on the bottom of the screen that steps through the complete presentation narrative for judges:

| Step | Phase | Description |
|---|---|---|
| **Step 1** | Baseline Imported | Project Manager imports Rev 4 baseline schedule from Primavera P6 (1,248 activities). |
| **Step 2** | Field Upload | Piping Head uploads messy Daily Progress Report with crane delay note. |
| **Step 3** | AI Extraction | AI parses text into structured events (Activity 1 complete 16 Aug, Activity 2 started 15 Aug, Delay: Crane unavailable). |
| **Step 4** | Semantic Mapping | Semantic engine maps *"24 inch XX spool erection"* to WBS node `PIP-101 (Erect Line 24"-XX)`. |
| **Step 5** | Confidence Scoring | Confidence calculated (96% High, 58% Secondary, 43% Tertiary). |
| **Step 6** | Auto-Processing | High-confidence activity (`PIP-101`) auto-committed to master actual progress record. |
| **Step 7** | Review Queue Routing | Ambiguous entry (*"Pipe erection completed in Unit 2"*, 61% confidence) routes to Planner Review Queue. |
| **Step 8** | Planner Approval | Planner validates and approves mapping (demonstrating safe human-in-the-loop AI). |
| **Step 9** | Gantt Timeline Sync | Dual-bar Gantt updates with actual finish (16 Aug) vs baseline plan (14 Aug) showing `+2d` variance. |
| **Step 10** | Executive Dashboard | Project KPIs update in real-time (67% actual progress, 96 delayed activities). |
| **Step 11** | Institutional Memory | Execution records index into Knowledge Base (24" Spool: 7.2d vs 5.8d benchmark, 23% delay frequency). |

---

## 🧩 Three Matching Cases Demonstrated

1. **CASE 1 — HIGH CONFIDENCE (Auto-Accepted)**
   - Field: *"24 inch XX spool erection completed"*
   - Schedule Match: `PIP-101` (Erect Line 24"-XX) • **96% Confidence**
   - Result: Automatically accepted & committed into schedule.

2. **CASE 2 — MEDIUM/LOW CONFIDENCE (Planner Review Required)**
   - Field: *"Pipe erection completed in Unit 2"*
   - Candidates: `PIP-101` (61%), `PIP-104` (57%), `PIP-108` (49%)
   - Result: Routed to Planner Review Queue with `[Match to PIP-101]`, `[Search Schedule]`, `[Create New Activity]`, `[Reject]`.

3. **CASE 3 — UNMATCHED ACTIVITY (Scope Gap / Field Addition)**
   - Field: *"Temporary pipe support installation completed"*
   - Schedule Match: No matching baseline activity.
   - Result: Marked as **UNMATCHED ACTIVITY** with 1-click **Create New L6 Activity** workflow.

---

## 🏛️ Comprehensive Multi-Discipline WBS

Covering all major infrastructure disciplines:
- **Piping:** `PIP-101` (Erect Line 24"-XX), `PIP-102` (Weld Line 24"-XX), `PIP-103` (Hydrotest Line 24"-XX), `PIP-104` (Erect Line 30"-YY)
- **Electrical:** `ELE-201` (Cable Tray Installation), `ELE-202` (Power Cable Pulling), `ELE-203` (Cable Termination)
- **Civil:** `CIV-301` (Foundation F-12), `CIV-302` (Equipment Foundation), `CIV-303` (Concrete Pouring)
- **Mechanical:** `MEC-401` (Pump Installation), `MEC-402` (Equipment Alignment)
- **Instrumentation:** `INS-501` (Instrument Installation), `INS-502` (Loop Checking)
- **HSE:** `HSE-601` (Safety Inspection), `HSE-602` (Permit Closure)

---

## 📊 Analytics & Institutional Memory

- **Delay Root Causes:** Crane unavailable (32%), Material unavailable (24%), Design change (14%), Access constraint (12%), Manpower shortage (10%), Weather (5%), Other (3%).
- **24" Spool Erection Historical Benchmark:** Historical average 5.8 days vs Current project 7.2 days, 23% historical delay frequency.
- **Interactive Query Assistant:** Natural language querying over 24,860 activities across 14 mega infrastructure projects.
- **15-Field Actual Progress Record Modal:** Deep inspection drawer containing complete provenance, WBS hierarchy, and planner signatures.

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build production bundle
npm run build
```
