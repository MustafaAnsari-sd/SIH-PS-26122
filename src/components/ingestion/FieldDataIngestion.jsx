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

  const [dragActive, setDragActive] = useState(false);
  const [pipelineProgress, setPipelineProgress] = useState(45);
  const [pastedText, setPastedText] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("supervisor_daily_log.txt");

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
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        ingestRawText(content, file.name, "General");
      };
      reader.readAsText(file);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        ingestRawText(content, file.name, "General");
      };
      reader.readAsText(file);
    }
  };

  const handleLoadSample = (sample) => {
    ingestRawText(sample.rawText, sample.name, sample.discipline);
  };

  const handlePastedSubmit = (e) => {
    e.preventDefault();
    if (!pastedText.trim()) return;
    ingestRawText(pastedText, selectedFileName, "General");
    setPastedText("");
  };

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header */}
      <div className="flex flex-col gap-xs">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-3xl text-primary material-symbols-fill">
            cloud_upload
          </span>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
            Field Data Ingestion
          </h1>
        </div>
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-3xl">
          Bring fragmented site execution data into one structured pipeline. Handles free-text DPRs, discipline spreadsheets, and voice diaries.
        </p>
        <div className="mt-xs font-mono-data text-xs text-tertiary uppercase tracking-widest flex items-center gap-sm">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          Ingestion Engine Ready • Model: Gemini 2.5 Multi-Discipline
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-xl">
        {/* Left Column: Upload & Pipeline (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-xl">
          {/* Drag & Drop Upload Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative bg-surface p-lg border-2 border-dashed transition-all flex flex-col items-center justify-center min-h-[260px] text-center shadow-sm ${
              dragActive ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary'
            }`}
          >
            <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-md group-hover:bg-primary transition-colors">
              <span className="material-symbols-outlined text-[32px] text-on-surface-variant material-symbols-fill">
                upload_file
              </span>
            </div>
            <h3 className="font-h3 text-xl text-on-surface font-bold mb-xs">
              Drag & Drop Site Progress Documents
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant mb-md max-w-md">
              Upload Daily Progress Reports (PDF/TXT), Discipline Spreadsheets (CSV/XLSX), or Master Schedules (XER/MPP)
            </p>

            <label className="bg-primary text-on-primary font-label-caps text-xs px-lg py-sm font-bold cursor-pointer hover:bg-on-surface hover:text-surface transition-colors flex items-center gap-xs shadow-sm">
              <span className="material-symbols-outlined text-[16px]">add</span>
              SELECT LOCAL FILE
              <input type="file" onChange={handleFileInput} className="hidden" accept=".pdf,.csv,.xlsx,.txt,.xer,.mpp" />
            </label>

            {/* Formats Footer */}
            <div className="w-full mt-lg pt-md border-t border-outline-variant/40 flex flex-wrap justify-center items-center gap-md font-mono-data text-xs text-on-surface-variant">
              <span className="font-label-caps text-[10px] text-tertiary font-bold">SUPPORTED:</span>
              <span className="bg-surface-container px-2 py-0.5 border border-outline-variant">PDF Reports</span>
              <span className="bg-surface-container px-2 py-0.5 border border-outline-variant">CSV / XLSX Spreadsheets</span>
              <span className="bg-surface-container px-2 py-0.5 border border-outline-variant">TXT / Audio Notes</span>
              <span className="bg-surface-container px-2 py-0.5 border border-outline-variant">Primavera XER</span>
            </div>
          </div>

          {/* Quick Preloaded Samples Tester */}
          <div className="bg-surface-container-lowest p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">science</span>
                CLICK TO TEST REAL SAMPLE DOCUMENTS:
              </span>
              <span className="font-mono-data text-[10px] text-tertiary">1-CLICK PARSE & MATCH</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-sm">
              {preloadedSampleDocs.map((sample) => (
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
                    {sample.discipline} • {sample.type}
                  </span>
                  <div className="mt-2 flex items-center justify-between font-mono-data text-[10px] text-tertiary pt-1 border-t border-outline-variant/30">
                    <span>{sample.size}</span>
                    <span className="text-[#2E7D32] font-bold">CLICK TO INGEST →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Direct Text Input Box */}
          <div className="bg-surface p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-xs font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">edit_note</span>
                OR PASTE FREE-TEXT SITE REPORT / SUPERVISOR NOTES:
              </span>
            </div>
            <form onSubmit={handlePastedSubmit} className="flex flex-col gap-sm">
              <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Example: Piping team completed erection of 24 inch Line XX in Area A piperack today. Started on 27 Aug. 8 fitters deployed. Minor support work remains."
                rows={3}
                className="w-full p-sm bg-surface-container-lowest border border-outline-variant text-sm font-body-sm focus:outline-none focus:border-primary"
              />
              <div className="flex justify-between items-center">
                <span className="font-mono-data text-[11px] text-tertiary">
                  AI will extract: Discipline, Start/Finish Dates, Progress %, WBS Node match.
                </span>
                <button
                  type="submit"
                  disabled={!pastedText.trim()}
                  className="bg-inverse-surface text-primary-container font-label-caps text-xs font-bold px-lg py-sm hover:bg-black transition-colors disabled:opacity-50"
                >
                  EXTRACT & MATCH
                </button>
              </div>
            </form>
          </div>

          {/* 6-Stage Processing Pipeline Visualization */}
          <div className="bg-surface rounded-none shadow-sm p-lg border border-outline-variant/40">
            <h3 className="font-label-caps text-xs text-on-surface-variant mb-lg uppercase tracking-wider font-bold flex items-center gap-sm">
              <span className="material-symbols-outlined text-[16px] text-primary">schema</span>
              Data Processing Pipeline
            </h3>
            <div className="relative w-full overflow-hidden pb-2">
              <div className="absolute top-4 left-0 w-full h-[2px] bg-surface-variant -translate-y-1/2 z-0"></div>
              <div className="absolute top-4 left-0 w-[65%] h-[2px] bg-primary -translate-y-1/2 z-0 transition-all duration-1000"></div>
              <div className="relative z-10 flex justify-between items-center w-full px-xs">
                {/* Step 1 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md ring-4 ring-surface">
                    <span className="material-symbols-outlined text-[16px] text-on-primary">input</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-on-surface text-center font-bold">1. Ingest</span>
                </div>
                {/* Step 2 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md ring-4 ring-surface">
                    <span className="material-symbols-outlined text-[16px] text-on-primary">content_cut</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-on-surface text-center font-bold">2. Extract</span>
                </div>
                {/* Step 3 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md ring-4 ring-surface">
                    <span className="material-symbols-outlined text-[16px] text-on-primary">data_object</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-on-surface text-center font-bold">3. Normalize</span>
                </div>
                {/* Step 4 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-primary-container border-2 border-primary flex items-center justify-center shadow-md ring-4 ring-surface animate-pulse">
                    <span className="material-symbols-outlined text-[16px] text-on-primary-fixed">join_inner</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-primary font-bold text-center">4. Match</span>
                </div>
                {/* Step 5 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center ring-4 ring-surface">
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant">assignment_turned_in</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-on-surface-variant text-center">5. Review</span>
                </div>
                {/* Step 6 */}
                <div className="flex flex-col items-center gap-xs group w-20">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center ring-4 ring-surface">
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant">sync</span>
                  </div>
                  <span className="font-mono-data text-[11px] text-on-surface-variant text-center">6. Sync P6</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ingestion Processing Queue Table */}
          <div className="bg-surface shadow-sm overflow-hidden flex flex-col border border-outline-variant/40">
            <div className="p-md border-b border-surface-variant bg-surface-container-lowest flex justify-between items-center">
              <h3 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider font-bold flex items-center gap-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary">list_alt</span>
                Processing Queue & File Log
              </h3>
              <span className="font-mono-data text-xs bg-surface-container-high px-2 py-0.5 text-on-surface-variant font-bold">
                {ingestionQueue.length} Files Processed
              </span>
            </div>

            <div className="flex flex-col w-full divide-y divide-surface-variant">
              {ingestionQueue.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-md hover:bg-surface-container-low transition-colors"
                >
                  <div className="flex items-center gap-md">
                    <div className="w-9 h-9 bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono-data text-sm text-on-surface font-bold">{item.fileName}</span>
                      <span className="font-body-sm text-xs text-on-surface-variant">
                        {item.fileType} • {item.size} • {item.itemCount} Extracted Items
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-md">
                    <div className="hidden sm:flex flex-col items-end">
                      <span className="font-mono-data text-xs text-on-surface">{item.timestamp}</span>
                      <span className="font-body-sm text-[10px] text-tertiary">Latency: {item.duration}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 font-label-caps text-[10px] font-bold flex items-center gap-1 ${
                        item.status === 'PROCESSED'
                          ? 'bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7]'
                          : 'bg-primary-container text-on-primary-fixed'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {item.status === 'PROCESSED' ? 'check_circle' : 'sync'}
                      </span>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Supervisor Updates & Integration Status (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-lg">
          {/* Time Agent Quick Card */}
          <div className="bg-inverse-surface text-white p-lg shadow-lg relative overflow-hidden flex flex-col">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary-container text-[24px]">flash_on</span>
              <h2 className="font-h3 text-xl text-white font-bold tracking-tight">
                Supervisor Time Agent
              </h2>
            </div>
            <p className="font-body-sm text-xs text-tertiary-fixed-dim mb-lg border-l-2 border-primary-container pl-sm">
              Site supervisors can report progress naturally via voice or text without filling rigid forms. AI extracts entities, matches WBS nodes, and auto-links them.
            </p>

            <div className="flex flex-col gap-md">
              <button
                onClick={() => setActiveTab('time-agent')}
                className="w-full bg-[#2a2c2c] hover:bg-[#383a3a] border border-white/10 p-lg flex flex-col items-center justify-center gap-sm transition-all shadow-sm group hover:border-primary-container"
              >
                <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[28px] text-primary-container">mic</span>
                </div>
                <span className="font-label-caps text-sm text-white font-bold">Open Voice / Conversational Agent</span>
                <span className="font-mono-data text-[10px] text-tertiary-fixed">CLICK TO SPEAK IN SITE TERMS</span>
              </button>
            </div>
          </div>

          {/* Active Integrations Card */}
          <div className="bg-surface p-md border border-outline-variant shadow-sm flex flex-col gap-sm">
            <div className="flex items-center gap-2 pb-xs border-b border-surface-variant">
              <span className="material-symbols-outlined text-primary text-[18px]">sync_alt</span>
              <h4 className="font-label-caps text-xs text-on-surface uppercase font-bold">
                PMIS & Schedule Connectors
              </h4>
            </div>
            <div className="flex flex-col gap-2 font-mono-data text-xs">
              <div className="flex justify-between items-center p-2 bg-surface-container-low">
                <span>Oracle Primavera P6 EPPM</span>
                <span className="text-[#2E7D32] font-bold">CONNECTED</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-surface-container-low">
                <span>Autodesk Construction Cloud</span>
                <span className="text-[#2E7D32] font-bold">SYNCED</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-surface-container-low">
                <span>Procore Daily Log API</span>
                <span className="text-[#2E7D32] font-bold">ACTIVE</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-surface-container-low">
                <span>SharePoint Site Diary Folder</span>
                <span className="text-secondary font-bold">IDLE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
