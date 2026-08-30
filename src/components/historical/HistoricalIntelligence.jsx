import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function HistoricalIntelligence() {
  const { historicalIntelligence, handleExportCSV, showToast } = useApp();

  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [queryInput, setQueryInput] = useState('');
  const [activeQueryResult, setActiveQueryResult] = useState(historicalIntelligence.presetQueries[0]);
  const [isSearching, setIsSearching] = useState(false);

  const handleRunQuery = (customQueryText) => {
    const q = customQueryText || queryInput;
    if (!q.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      // Search in preset queries or generate smart synthesized response
      const matchedPreset = historicalIntelligence.presetQueries.find((p) =>
        p.query.toLowerCase().includes(q.toLowerCase()) || q.toLowerCase().includes(p.query.slice(0, 15).toLowerCase())
      );

      if (matchedPreset) {
        setActiveQueryResult(matchedPreset);
      } else {
        setActiveQueryResult({
          query: q,
          answer: `Based on an analysis of 18,642 activities across 12 completed infrastructure projects, activities matching "${q}" have an average schedule variance of +1.4 days (Confidence: 89%). Historical records indicate subcontractor staffing and material staging are the primary predictive drivers. Recommendation: Include a 15% duration buffer during baseline L5 schedule calibration.`
        });
      }
      showToast("Historical knowledge graph queried successfully!");
    }, 600);
  };

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-md border-b-2 border-surface-variant">
        <div>
          <h1 className="font-h1 text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
            Historical Execution Intelligence
          </h1>
          <p className="font-body-lg text-sm text-on-surface-variant max-w-3xl mt-xs">
            Turn completed project execution into reusable organizational knowledge. Query actual durations, recurring delay patterns, and discipline productivity norms.
          </p>
        </div>
        <div className="flex flex-wrap gap-sm">
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-outline-variant hover:border-primary px-md py-sm font-label-caps text-xs text-on-surface font-bold transition-colors flex items-center gap-xs"
          >
            <span className="material-symbols-outlined text-[16px]">ios_share</span> Export Knowledge Base
          </button>
        </div>
      </div>

      {/* Interactive AI Knowledge Query Bar */}
      <div className="bg-inverse-surface p-lg text-white shadow-lg flex flex-col gap-md">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary-container text-[24px]">psychology_alt</span>
          <h3 className="font-h3 text-lg text-white font-bold tracking-tight">
            Institutional Memory Query Assistant
          </h3>
          <span className="ml-auto font-mono-data text-[10px] text-tertiary-fixed">
            18,642 ACTIVITIES INDEXED ACROSS 12 EPC MEGA PROJECTS
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-sm">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Ask anything (e.g. 'What is the historical average duration of 24-inch pipe spool erection?')"
            className="flex-1 bg-black/40 border border-white/20 p-3 text-sm text-white font-body-sm focus:outline-none focus:border-primary-container"
            onKeyDown={(e) => e.key === 'Enter' && handleRunQuery()}
          />
          <button
            onClick={() => handleRunQuery()}
            disabled={isSearching}
            className="bg-primary-container text-on-primary-fixed font-label-caps text-xs font-bold px-lg py-3 hover:bg-primary-fixed transition-colors flex items-center justify-center gap-1 shadow-sm disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
            {isSearching ? 'QUERYING...' : 'SEARCH REPOSITORY'}
          </button>
        </div>

        {/* Preset sample questions */}
        <div className="flex flex-wrap items-center gap-xs text-xs font-mono-data text-tertiary-fixed">
          <span className="font-label-caps text-[10px] font-bold text-primary-container">PRESET QUERIES:</span>
          {historicalIntelligence.presetQueries.map((pq, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQueryInput(pq.query);
                handleRunQuery(pq.query);
              }}
              className="bg-white/10 hover:bg-white/20 text-white px-2 py-1 text-[11px] transition-colors border border-white/10"
            >
              "{pq.query.slice(0, 45)}..."
            </button>
          ))}
        </div>

        {/* Query Result Card */}
        {activeQueryResult && (
          <div className="mt-xs p-md bg-black/50 border-l-4 border-primary-container text-xs flex flex-col gap-1.5 animate-fade-in">
            <div className="flex items-center justify-between font-label-caps text-[10px] text-primary-container font-bold">
              <span>SYNTHESIZED INSTITUTIONAL INSIGHT:</span>
              <span className="font-mono-data">CONFIDENCE: 94% • 12 PAST PROJECTS</span>
            </div>
            <p className="font-body-md text-sm text-white leading-relaxed">
              {activeQueryResult.answer}
            </p>
          </div>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
        <div className="bg-surface-container border border-outline-variant p-md flex flex-col gap-xs hover:border-primary transition-colors">
          <span className="font-label-caps text-xs text-on-surface-variant flex items-center gap-1 font-bold uppercase">
            <span className="material-symbols-outlined text-[16px] text-secondary">domain</span> Projects Analyzed
          </span>
          <div className="flex items-end gap-sm">
            <span className="font-mono-data text-3xl text-on-surface font-bold leading-none">
              {historicalIntelligence.projectsAnalyzed}
            </span>
            <span className="text-tertiary font-mono-data text-xs mb-0.5">/ 15 in database</span>
          </div>
        </div>

        <div className="bg-surface-container border border-outline-variant p-md flex flex-col gap-xs hover:border-primary transition-colors">
          <span className="font-label-caps text-xs text-on-surface-variant flex items-center gap-1 font-bold uppercase">
            <span className="material-symbols-outlined text-[16px] text-secondary">analytics</span> Activities Recorded
          </span>
          <span className="font-mono-data text-3xl text-on-surface font-bold leading-none">
            {historicalIntelligence.activitiesRecorded.toLocaleString()}
          </span>
        </div>

        <div className="bg-error-container border border-error/20 p-md flex flex-col gap-xs">
          <span className="font-label-caps text-xs text-on-error-container flex items-center gap-1 font-bold uppercase">
            <span className="material-symbols-outlined text-[16px] text-error">warning</span> Hist. Delay Events
          </span>
          <span className="font-mono-data text-3xl text-on-error-container font-bold leading-none">
            {historicalIntelligence.historicalDelayEvents.toLocaleString()}
          </span>
        </div>

        <div className="bg-primary-container border border-primary/20 p-md flex flex-col gap-xs">
          <span className="font-label-caps text-xs text-on-primary-fixed flex items-center gap-1 font-bold uppercase">
            <span className="material-symbols-outlined text-[16px] text-on-primary-fixed">pattern</span> Learned Patterns
          </span>
          <span className="font-mono-data text-3xl text-on-primary-fixed font-bold leading-none">
            {historicalIntelligence.executionPatternsIdentified}
          </span>
        </div>
      </div>

      {/* Main Insight Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Left Column: Patterns & Benchmarks (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-lg">
          <h2 className="font-h3 text-xl text-on-surface border-b-2 border-surface-variant pb-xs flex items-center gap-sm font-bold">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            Actual vs Planned Duration Benchmarks
          </h2>

          {/* Benchmark Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {historicalIntelligence.durationBenchmarks.map((bm, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest border border-outline-variant p-lg shadow-sm flex flex-col justify-between hover:border-primary transition-all"
              >
                <div className="flex justify-between items-start mb-md">
                  <div>
                    <span className="bg-surface-container-high px-1.5 py-0.5 font-mono-data text-[10px] text-tertiary border border-outline-variant font-bold">
                      {bm.occurrences} SAMPLES
                    </span>
                    <h3 className="font-h2 text-base text-on-surface font-bold mt-1">{bm.activityType}</h3>
                  </div>
                  <div className="bg-error/10 border border-error/30 px-2 py-1 flex flex-col items-end">
                    <span className="font-label-caps text-[9px] text-error font-bold">AVG SLIP</span>
                    <span className="font-mono-data text-sm text-error font-bold">{bm.variancePct}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-md bg-surface-container-low p-md border border-outline-variant border-dashed text-xs">
                  <div className="flex flex-col gap-xs">
                    <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase">
                      Planned Benchmark
                    </span>
                    <div className="flex items-end gap-1">
                      <span className="font-mono-data text-xl text-on-surface font-bold">{bm.plannedAvg}</span>
                      <span className="text-tertiary mb-0.5">{bm.unit}</span>
                    </div>
                    <div className="w-full h-2 bg-surface-variant mt-1 relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-secondary w-[60%]"></div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-xs">
                    <span className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase">
                      Historical Actual
                    </span>
                    <div className="flex items-end gap-1">
                      <span className="font-mono-data text-xl text-error font-bold">{bm.actualAvg}</span>
                      <span className="text-tertiary mb-0.5">{bm.unit}</span>
                    </div>
                    <div className="w-full h-2 bg-surface-variant mt-1 relative overflow-hidden">
                      <div className="absolute top-0 left-0 h-full bg-error caution-stripes w-[85%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recurring Delay Pattern Alert Card */}
          <div className="bg-inverse-surface border border-outline/20 p-lg shadow-sm text-white">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary-container text-[24px]">warning_amber</span>
              <h3 className="font-label-caps text-xs text-primary-container tracking-widest uppercase font-bold">
                Systemic Cross-Project Delay Pattern
              </h3>
            </div>
            <p className="font-body-lg text-sm text-surface-container-high border-l-4 border-primary-container pl-md py-xs leading-relaxed italic">
              "Pipe erection and spool welding in refinery revamps consistently experience material staging lags (avg +1.6 days variance). Sites that implemented pre-assembled modular spools reduced variance by 42%."
            </p>
            <div className="mt-md flex flex-wrap items-center gap-sm">
              <span className="px-2 py-1 bg-white/10 text-white font-mono-data text-xs border border-white/20">
                CONFIDENCE: 92%
              </span>
              <span className="px-2 py-1 bg-white/10 text-white font-mono-data text-xs border border-white/20">
                SAMPLE SIZE: 48 ACTIVITIES
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Discipline Productivity CPI (1 col) */}
        <div className="lg:col-span-1 flex flex-col gap-md">
          <h2 className="font-h3 text-xl text-on-surface border-b-2 border-surface-variant pb-xs font-bold">
            Discipline Productivity Norms
          </h2>

          <div className="bg-surface-container-lowest border border-outline-variant p-md flex-1 flex flex-col shadow-sm justify-between">
            <div className="flex flex-col gap-md">
              <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
                Cost Performance Index (CPI &gt; 1.0 is favorable)
              </span>

              <div className="flex flex-col gap-4 font-mono-data text-xs">
                {historicalIntelligence.disciplineBenchmarks.map((db) => (
                  <div key={db.discipline} className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <span className="font-body-sm font-bold text-on-surface">{db.discipline}</span>
                      <span className={`font-bold ${db.cpi >= 1.0 ? 'text-[#2E7D32]' : 'text-error'}`}>
                        {db.cpi} CPI (SPI {db.spi})
                      </span>
                    </div>
                    <div className="w-full h-3 bg-surface-container relative overflow-hidden">
                      <div
                        className={`h-full ${db.cpi >= 1.0 ? 'bg-[#2E7D32]' : 'bg-error'}`}
                        style={{ width: `${Math.min(100, db.cpi * 75)}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-tertiary truncate">Top cause: {db.topDelayCause}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant text-[11px] font-mono-data text-tertiary mt-md">
              * Knowledge graph dynamically recalibrates when new project daily reports are verified.
            </div>
          </div>
        </div>
      </div>

      {/* Heuristics Rules Engine Table */}
      <div className="flex flex-col gap-sm mt-md">
        <h2 className="font-h3 text-xl text-on-surface border-b-2 border-surface-variant pb-xs font-bold flex justify-between items-center">
          <span>AI-Generated Schedule Heuristics Rules</span>
          <span className="font-mono-data text-xs text-tertiary font-normal">
            Automatically applied during schedule matching
          </span>
        </h2>

        <div className="bg-surface-container-lowest border border-outline-variant overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant font-label-caps text-[10px] text-on-surface-variant uppercase font-bold">
                <th className="p-3">Rule ID</th>
                <th className="p-3">Discipline</th>
                <th className="p-3">Activity Trigger Condition</th>
                <th className="p-3">Historical Risk Pattern</th>
                <th className="p-3">Confidence</th>
                <th className="p-3">Recommended Mitigation Action</th>
              </tr>
            </thead>
            <tbody className="font-mono-data text-xs divide-y divide-surface-variant">
              {historicalIntelligence.heuristicsRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-3 font-bold text-primary">{rule.id}</td>
                  <td className="p-3 font-medium text-on-surface-variant">{rule.discipline}</td>
                  <td className="p-3 font-body-sm font-bold text-on-surface">{rule.trigger}</td>
                  <td className="p-3 text-error font-body-sm">{rule.risk}</td>
                  <td className="p-3 font-bold">{rule.confidence}%</td>
                  <td className="p-3 font-body-sm text-on-surface-variant font-medium">{rule.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
