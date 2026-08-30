# SiteSync AI — Construction Execution Intelligence Platform

[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Stitch Project ID:** `12407557102137906657`  
> **Problem Statement ID:** PS26122  
> **Design Theme:** Industrial Precision (`#FFD700` High-Visibility Yellow / `#1A1C1C` Dark Charcoal)

---

## 🏗️ Project Overview

In mega infrastructure projects (refineries, power plants, transport corridors, industrial complexes), master schedules cascade from macro milestones (**L1**) down to micro executable activities (**L5/L6**) across diverse engineering disciplines—**Civil, Piping, Electrical, Mechanical, Instrumentation, and HSE**.

While planned baselines are structured in **Oracle Primavera P6** or **MS Project**, actual site progress flows through heterogeneous, unstructured channels:
- Free-text Daily Progress Reports (PDF/TXT)
- Discipline-specific spreadsheets (Excel joint trackers, concrete pour logs)
- Site supervisor diaries and verbal/voice field updates

Because field terminology (*"spool erected in Area A"*) differs from formal WBS codes (*`PIP-1045`*), progress data becomes fragmented, schedule reconciliation lags by weeks, and hard-won project execution knowledge is lost after closeout.

**SiteSync AI** solves this problem by providing an automated AI pipeline for multi-format ingestion, voice-driven site logging, fuzzy semantic matching to L5/L6 WBS nodes, live Gantt chart synchronization, delay attribution analytics, and a queryable institutional memory knowledge base.

---

## ✨ Key Features & Modules

1. **Executive Overview Dashboard**
   - Real-time KPIs: Overall Progress %, Completed, In Progress, Delayed (+2.8d net slip), Awaiting Review.
   - S-Curve Progress visualizer with Planned vs Actual variance tracking.
   - Discipline progress meters with industrial delay caution striping.
   - Critical alerts and live execution feed.

2. **Multi-Format Field Data Ingestion Hub**
   - Drag & drop upload for PDF Daily Reports, CSV/XLSX Discipline Spreadsheets, and TXT/Audio notes.
   - Preloaded sample test suite for 1-click parsing demonstrations.
   - 6-stage interactive data pipeline visualizer (`Ingest -> Extract -> Normalize -> Match -> Review -> Sync P6`).
   - Processing queue with file status and extraction latency logs.

3. **Supervisor Conversational & Voice "Time Agent"**
   - Natural language logging with Web Speech API integration.
   - Quick voice chips for instant field simulations.
   - Real-time entity extraction inspector (parses disciplines, dates, status, progress %, manpower, delays).

4. **AI Progress Intelligence (Extraction Studio)**
   - Split-screen comparison: Raw unstructured source report with colored token highlights vs structured attribute card.
   - Explainable NLP reasoning chain displaying engineering structural taxonomy logic.

5. **AI Schedule Matching & Semantic Entity Linking Engine**
   - Weighted Levenshtein & token Jaccard similarity algorithms.
   - Primary WBS match with confidence scoring (>85% Auto-Matched, 50–85% Needs Review, <50% Unmatched).
   - Alternative candidate ranking table.
   - Interactive auto-match threshold tuning slider.

6. **Planner Review Queue (Human-in-the-Loop Workbench)**
   - Triage table for ambiguous reports (e.g. differentiating between pumps P-101, P-102, P-103).
   - Interactive actions: **Accept Match (✓)**, **Remap to WBS Node (🔀)**, **Create New L6 Micro-Activity (➕)**, and **Batch Approve All**.

7. **Master Schedule Performance & Interactive Gantt (L1–L6)**
   - Multi-tier hierarchical WBS view across all engineering disciplines.
   - Dual timeline bars: gray top bar for planned baseline vs colored bottom bar with caution stripes for delayed activities.
   - Real-time variance calculation (`+2d`, `0d`, `-1d`).
   - **One-click Export to Oracle Primavera P6 XML, MS Project JSON, and Excel CSV**.

8. **Delays & Risks Analytics**
   - Root-cause Pareto chart (Manpower Shortage 35%, Material Availability 28%, Equipment Breakdown 15%, Weather Shift 12%).
   - Discipline delay distribution radial donut chart.
   - Predictive AI Early-Warning risk signals with actionable mitigation plan generator.

9. **Historical Intelligence & Institutional Memory**
   - Cross-project execution pattern repository (18,642 activities across 12 completed projects).
   - Actual vs Planned duration benchmarks with variance percentages.
   - Discipline Cost & Schedule Performance Index (CPI/SPI) norms.
   - AI Heuristic Rule Engine (e.g. Rule `#HR-402`: Pipe erection in monsoon seasons incurs +35% duration variance).
   - **Interactive AI Knowledge Query Assistant** with natural language Q&A.

10. **Project Audit Trail & Governance Log**
    - Complete chain-of-custody tracking: Foreman Raw Statement -> AI Extracted Logic -> Matched WBS Node -> Planner Verification Signature.

---

## 🚀 Quick Start & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/sitesync-ai.git

# 2. Navigate to project directory
cd sitesync-ai

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

The production bundle will be generated in the `dist/` directory.

---

## 🌐 Deploying to Vercel

### Option A: Deploy via GitHub (Recommended)
1. Push this repository to GitHub (see instructions below).
2. Go to [vercel.com](https://vercel.com/) and sign in with your GitHub account.
3. Click **"Add New..."** -> **"Project"**.
4. Select your `sitesync-ai` repository.
5. Keep default build settings (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
6. Click **"Deploy"**!

### Option B: Deploy via Vercel CLI

```bash
npm i -g vercel
vercel
```

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite
- **Styling & Design System:** Tailwind CSS, Google Fonts (`IBM Plex Sans`, `IBM Plex Mono`, `Hanken Grotesk`), Material Symbols Outlined
- **Animations & Effects:** Canvas Confetti, CSS Micro-animations
- **Matching & NLP Engine:** Levenshtein Distance, Jaccard Token Overlap, Web Speech API
- **Export Formats:** Oracle Primavera P6 XML Schema, MS Project JSON, RFC 4180 CSV

---

## 📄 License

This project is licensed under the MIT License.
