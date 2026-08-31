import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function FieldDataIngestion() {
  const {
    ingestionQueue,
    preloadedSampleDocs,
    ingestRawText,
    setActiveTab,
    showToast
  } = useApp();

  const [selectedDiscipline, setSelectedDiscipline] = useState("Piping");
  const [reportingDate, setReportingDate] = useState("2026-08-16");
  const [activeInputType, setActiveInputType] = useState("Daily Report");
  const [dragActive, setDragActive] = useState(false);
  const [pastedText, setPastedText] = useState(
    `Unit 2 piping work update: 24 inch XX spool erection completed on 16 Aug. Welding started on 15 Aug. Some work was delayed because the crane was unavailable.`
  );
  const [selectedFileName, setSelectedFileName] = useState("piping_daily_report_16aug.pdf");

  // Multi-stage processing simulation
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);

  const STAGES = [
    { id: 1, name: "1. Ingesting Data Payload", desc: "Validating file signature, discipline & schema" },
    { id: 2, name: "2. Extracting Execution Events", desc: "Parsing activities, dates, milestones & delay causes" },
    { id: 3, name: "3. Identifying Activities", desc: "Normalizing field slang with construction taxonomy" },
    { id: 4, name: "4. Matching Baseline Schedule", desc: "Searching Primavera L5/L6 master schedule tree" },
    { id: 5, name: "5. Calculating Confidence Score", desc: "Evaluating semantic similarity & boundary gates" },
    { id: 6, name: "6. Generating Structured Progress", desc: "Creating auditable progress record for master sync" }
  ];

  const handleStartProcessing = (textToProcess, fileName) => {
    setIsProcessing(true);
    setCurrentStage(1);

    const stepInterval = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev >= 6) {
          clearInterval(stepInterval);
          setTimeout(() => {
            setIsProcessing(false);
            ingestRawText(textToProcess || pastedText, fileName || selectedFileName, selectedDiscipline);
            setActiveTab('progress-intelligence');
          }, 400);
          return 6;
        }
        return prev + 1;
      });
    }, 450);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        setPastedText(content);
        handleStartProcessing(content, file.name);
      };
      reader.readAsText(file);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        setPastedText(content);
        handleStartProcessing(content, file.name);
      };
      reader.readAsText(file);
    }
  };

  const handleLoadSample = (sample) => {
    setSelectedFileName(sample.name);
    setSelectedDiscipline(sample.discipline.includes("Piping") ? "Piping" : sample.discipline.includes("Electrical") ? "Electrical" : "Civil");
    setPastedText(sample.rawText);
    handleStartProcessing(sample.rawText, sample.name);
  };

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col gap-xs pb-xs border-b border-surface-variant">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-3xl text-primary material-symbols-fill">
            cloud_upload
          </span>
          <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
            Data Intake Layer
          </h1>
        </div>
        <p className="font-body-md text-xs md:text-sm text-on-surface-variant max-w-3xl">
          Discipline heads upload heterogeneous site execution data (Free-text DPRs, PDF reports, Excel spreadsheets, Site Diaries). The platform ingests, extracts execution events, and maps them to the baseline master schedule.
        </p>
      </div>

      {/* Upload Setup Form Bar */}
      <div className="bg-surface p-md border border-outline-variant shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-md">
        {/* Discipline Selector */}
        <div className="flex flex-col gap-1">
          <label className="font-label-caps text-[11px] font-bold text-on-surface uppercase flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-primary">engineering</span>
            Discipline:
          </label>
          <select
            value={selectedDiscipline}
            onChange={(e) => setSelectedDiscipline(e.target.value)}
            className="bg-surface-container-low border border-outline-variant p-2 font-body-sm text-xs focus:outline-none focus:border-primary font-bold text-on-surface"
          >
            <option value="Piping">Piping (Piping Head)</option>
            <option value="Electrical">Electrical (Electrical Head)</option>
            <option value="Civil">Civil (Civil Head)</option>
            <option value="Mechanical">Mechanical (Mechanical Head)</option>
            <option value="Instrumentation">Instrumentation (I&C Head)</option>
            <option value="HSE">HSE (Safety Officer)</option>
          </select>
        </div>

        {/* Reporting Date */}
        <div className="flex flex-col gap-1">
          <label className="font-label-caps text-[11px] font-bold text-on-surface uppercase flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-primary">calendar_today</span>
            Reporting Date:
          </label>
          <input
            type="date"
            value={reportingDate}
            onChange={(e) => setReportingDate(e.target.value)}
            className="bg-surface-container-low border border-outline-variant p-2 font-mono-data text-xs focus:outline-none focus:border-primary font-bold text-on-surface"
          />
        </div>

        {/* Input Format Tabs */}
        <div className="flex flex-col gap-1">
          <label className="font-label-caps text-[11px] font-bold text-on-surface uppercase flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-primary">file_present</span>
            Input Type:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
            {["Daily Report", "PDF", "Excel / CSV", "Free Text"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setActiveInputType(type)}
                className={`py-1.5 px-1 text-[11px] font-label-caps font-bold transition-all border ${
                  activeInputType === type
                    ? 'bg-inverse-surface text-primary-container border-inverse-surface'
                    : 'bg-surface-container-low border-outline-variant/60 text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Ingestion Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl">
        {/* Left Column: Drag & Drop Zone + Text Box (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-lg">
          {/* Drag & Drop Upload Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative bg-surface p-lg border-2 border-dashed transition-all flex flex-col items-center justify-center min-h-[220px] text-center shadow-sm ${
              dragActive ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary'
            }`}
          >
            <div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center mb-sm group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-[28px] text-on-surface-variant material-symbols-fill">
                upload_file
              </span>
            </div>
            <h3 className="font-h3 text-lg text-on-surface font-bold mb-xs">
              Upload Daily Progress Report ({activeInputType})
            </h3>
            <p className="font-body-md text-xs text-on-surface-variant mb-md max-w-md">
              Drag and drop daily report files (PDF, XLSX, CSV, TXT) or select from device.
            </p>

            <label className="bg-primary text-on-primary font-label-caps text-xs px-lg py-2 font-bold cursor-pointer hover:bg-on-surface hover:text-white transition-colors flex items-center gap-xs shadow-sm">
              <span className="material-symbols-outlined text-[16px]">add</span>
              BROWSE FILE
              <input type="file" onChange={handleFileInput} className="hidden" accept=".pdf,.csv,.xlsx,.txt" />
            </label>
          </div>

          {/* Direct Text Input Box */}
          <div className="bg-surface p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">edit_note</span>
                <span className="font-label-caps text-xs font-bold text-on-surface uppercase">
                  Direct Field Execution Text Input / Supervisor Remarks
                </span>
              </div>
              <span className="font-mono-data text-[11px] text-tertiary">
                {selectedDiscipline} • {reportingDate}
              </span>
            </div>

            <textarea
              rows={4}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Enter raw site progress remarks..."
              className="w-full bg-surface-container-low border border-outline-variant p-3 font-mono-data text-xs text-on-surface focus:outline-none focus:border-primary leading-relaxed"
            />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-md">
              <span className="font-mono-data text-[11px] text-tertiary">
                Target Pipeline: Extraction → Semantic Match (L5/L6) → Master Schedule Sync
              </span>

              <button
                onClick={() => handleStartProcessing()}
                disabled={isProcessing || !pastedText.trim()}
                className="w-full sm:w-auto bg-primary-container text-on-primary-fixed font-label-caps text-xs font-bold px-lg py-2.5 hover:bg-primary-fixed transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                <span>PROCESS & EXTRACT EXECUTION EVENTS</span>
              </button>
            </div>
          </div>

          {/* Quick Preloaded Samples Tester */}
          <div className="bg-surface-container-lowest p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
              <span className="font-label-caps text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                CLICK TO TEST REAL SITE REPORT EXAMPLES:
              </span>
              <span className="font-mono-data text-[10px] text-tertiary">1-CLICK INTAKE PIPELINE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-sm">
              {preloadedSampleDocs.slice(0, 3).map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleLoadSample(sample)}
                  className="p-3 bg-surface hover:bg-primary-container/20 border border-outline-variant text-left transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      {sample.type.includes('PDF') ? 'picture_as_pdf' : sample.type.includes('XLSX') ? 'table_view' : 'mic'}
                    </span>
                    <span className="font-mono-data text-xs font-bold text-on-surface truncate group-hover:text-primary">
                      {sample.name}
                    </span>
                  </div>
                  <span className="font-body-sm text-[11px] text-on-surface-variant line-clamp-2">
                    {sample.rawText}
                  </span>
                  <div className="mt-2 flex items-center justify-between font-mono-data text-[10px] text-tertiary pt-1 border-t border-outline-variant/30">
                    <span>{sample.discipline}</span>
                    <span className="text-[#2E7D32] font-bold">CLICK TO INGEST →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 6-Stage Pipeline Progress & Recent Queue (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-lg">
          {/* 6-Stage Realistic Pipeline State Card */}
          <div className="bg-surface p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
              <span className="font-label-caps text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px] text-primary">psychology</span>
                6-Stage Ingestion Pipeline
              </span>
              <span className={`font-mono-data text-[10px] px-2 py-0.5 font-bold ${
                isProcessing ? 'bg-primary-container text-on-primary-fixed animate-pulse' : 'bg-surface-container text-tertiary'
              }`}>
                {isProcessing ? `STAGE ${currentStage} OF 6` : 'IDLE / READY'}
              </span>
            </div>

            <div className="flex flex-col gap-sm">
              {STAGES.map((stg) => {
                const isComplete = currentStage > stg.id;
                const isCurrent = currentStage === stg.id;
                return (
                  <div
                    key={stg.id}
                    className={`p-2.5 border transition-all flex items-start gap-2.5 ${
                      isCurrent
                        ? 'bg-primary-container/20 border-primary shadow-sm'
                        : isComplete
                        ? 'bg-[#E8F5E9]/50 border-[#A5D6A7]'
                        : 'bg-surface-container-low border-outline-variant/40 opacity-70'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono-data font-bold ${
                      isComplete
                        ? 'bg-[#2E7D32] text-white'
                        : isCurrent
                        ? 'bg-primary text-white animate-spin-slow'
                        : 'bg-surface-variant text-tertiary'
                    }`}>
                      {isComplete ? '✓' : stg.id}
                    </div>
                    <div>
                      <span className={`font-label-caps text-xs font-bold block ${
                        isCurrent ? 'text-primary' : isComplete ? 'text-[#2E7D32]' : 'text-on-surface'
                      }`}>
                        {stg.name}
                      </span>
                      <span className="font-body-sm text-[11px] text-on-surface-variant">
                        {stg.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Ingestion Queue */}
          <div className="bg-surface p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
            <span className="font-label-caps text-xs font-bold text-on-surface uppercase pb-xs border-b border-surface-variant">
              Recent Processed Documents
            </span>
            <div className="flex flex-col gap-2">
              {ingestionQueue.slice(0, 4).map((q) => (
                <div key={q.id} className="p-2 bg-surface-container-low border border-outline-variant/30 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <span className="material-symbols-outlined text-[16px] text-primary shrink-0">
                      {q.icon}
                    </span>
                    <span className="font-mono-data font-bold truncate">{q.fileName}</span>
                  </div>
                  <span className="font-mono-data text-[10px] bg-[#E8F5E9] text-[#2E7D32] px-1.5 py-0.2 font-bold shrink-0">
                    {q.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
