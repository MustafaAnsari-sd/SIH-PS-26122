import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function HistoricalIntelligence() {
  const { historicalIntelligence, handleExportCSV, showToast } = useApp();

  const [queryInput, setQueryInput] = useState('');
  const [activeQueryResult, setActiveQueryResult] = useState(historicalIntelligence.presetQueries[0]);
  const [isSearching, setIsSearching] = useState(false);

  const handleRunQuery = (customQueryText) => {
    const q = customQueryText || queryInput;
    if (!q.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      const matchedPreset = historicalIntelligence.presetQueries.find((p) =>
        p.query.toLowerCase().includes(q.toLowerCase()) || q.toLowerCase().includes(p.query.slice(0, 15).toLowerCase())
      );

      if (matchedPreset) {
        setActiveQueryResult(matchedPreset);
      } else {
        setActiveQueryResult({
          query: q,
          answer: `Based on 24,860 activities analyzed across 14 mega infrastructure projects, activities matching "${q}" average a +1.6 day duration variance (Confidence: 94%). The primary historical root drivers are logistics staging delays (38%) and subcontractor manpower availability (28%). Recommendation: Apply a 1.25x duration factor during baseline L5 calibration.`
        });
      }
      showToast("Historical knowledge repository queried successfully!");
    }, 500);
  };

  const feat = historicalIntelligence.featuredBenchmark;

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-xs border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">history_edu</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              Execution Knowledge Base (Institutional Memory)
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5 max-w-3xl">
            Structured actual-progress data from completed projects becomes reusable execution knowledge for future planning, benchmarking, and forecasting.
          </p>
        </div>

        <div className="flex gap-xs">
          <button
            onClick={handleExportCSV}
            className="bg-surface-container border border-outline-variant text-on-surface px-md py-2 font-label-caps text-xs font-bold hover:bg-surface-variant transition-colors flex items-center gap-1 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            EXPORT KNOWLEDGE GRAPH
          </button>
        </div>
      </div>

      {/* Institutional Memory Core Statement Banner */}
      <div className="p-md bg-inverse-surface text-white border-l-4 border-primary-container shadow-md flex items-center justify-between">
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined text-primary-container text-[24px] shrink-0 mt-0.5">psychology_alt</span>
          <div>
            <h3 className="font-h3 text-sm font-bold text-primary-container uppercase tracking-wide">
              The Institutional Memory Cycle
            </h3>
            <p className="font-body-sm text-xs text-white/90 mt-0.5 max-w-4xl">
              Every field progress record validated by the platform feeds directly into the enterprise knowledge base. Real durations, actual delays, and subcontractor productivity norms calibrate future master schedules.
            </p>
          </div>
        </div>
        <span className="hidden xl:inline font-mono-data text-xs text-tertiary-fixed font-bold">
          24,860 HISTORICAL ACTIVITIES
        </span>
      </div>

      {/* Featured Benchmark Card: 24" Spool Erection (Matching Hackathon Requirement) */}
      <div className="bg-surface p-lg border-2 border-primary/40 shadow-sm flex flex-col gap-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-xs border-b border-surface-variant gap-sm">
          <div className="flex items-center gap-2">
            <span className="font-mono-data text-xs bg-primary-container text-on-primary-fixed px-2 py-0.5 font-bold">
              FEATURED BENCHMARK
            </span>
            <h3 className="font-h3 text-lg font-bold text-on-surface">
              Activity: {feat.activity} ({feat.discipline})
            </h3>
          </div>
          <span className="font-mono-data text-xs text-tertiary">
            BASED ON 62 OCCURRENCES ACROSS 14 MEGA PROJECTS
          </span>
        </div>

        {/* 4 Core Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-md font-mono-data">
          <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
            <span className="text-[10px] text-tertiary font-label-caps uppercase font-bold">Historical Avg Duration</span>
            <span className="text-2xl font-bold text-secondary">{feat.historicalAvgDuration}</span>
            <span className="text-[10px] text-tertiary">Per 100m Line Spool</span>
          </div>

          <div className="p-3 bg-error-container/30 border border-error/30 flex flex-col gap-1">
            <span className="text-[10px] text-error font-label-caps uppercase font-bold">Current Project Duration</span>
            <span className="text-2xl font-bold text-error">{feat.currentProjectDuration}</span>
            <span className="text-[10px] text-error font-semibold">+24% Above Norm</span>
          </div>

          <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
            <span className="text-[10px] text-tertiary font-label-caps uppercase font-bold">Historical Delay Frequency</span>
            <span className="text-2xl font-bold text-on-surface">{feat.historicalDelayFrequency}</span>
            <span className="text-[10px] text-tertiary">1 in 4 packages delayed</span>
          </div>

          <div className="p-3 bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1">
            <span className="text-[10px] text-tertiary font-label-caps uppercase font-bold">Confidence Score</span>
            <span className="text-2xl font-bold text-[#2E7D32]">96%</span>
            <span className="text-[10px] text-[#2E7D32]">High Statistical Power</span>
          </div>
        </div>

        {/* Common Delay Causes Breakdown */}
        <div className="p-md bg-surface-container-low border border-outline-variant/40 flex flex-col gap-2">
          <span className="font-label-caps text-xs text-on-surface font-bold uppercase">
            Common Delay Causes for 24" Spool Erection:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-sm text-xs font-mono-data">
            {feat.commonDelayCauses.map((cause) => (
              <div key={cause.name} className="p-2 bg-surface border border-outline-variant/30 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-on-surface">{cause.name}</span>
                  <span className="text-error font-bold">{cause.pct}%</span>
                </div>
                <span className="text-[10px] text-tertiary">Impact: {cause.impact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive AI Knowledge Query Assistant */}
      <div className="bg-surface p-lg border border-outline-variant shadow-sm flex flex-col gap-md">
        <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">smart_toy</span>
            <h3 className="font-h3 text-base text-on-surface font-bold">
              Institutional Memory Query Assistant
            </h3>
          </div>
          <span className="font-mono-data text-xs text-tertiary">
            NLP KNOWLEDGE GRAPH
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-sm">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Ask anything (e.g. 'What is the historical average duration of 24-inch pipe spool erection?')"
            className="flex-1 bg-surface-container-low border border-outline-variant p-2.5 text-xs text-on-surface font-body-sm focus:outline-none focus:border-primary font-medium"
            onKeyDown={(e) => e.key === 'Enter' && handleRunQuery()}
          />
          <button
            onClick={() => handleRunQuery()}
            disabled={isSearching}
            className="bg-primary-container text-on-primary-fixed font-label-caps text-xs font-bold px-lg py-2.5 hover:bg-primary-fixed transition-colors flex items-center justify-center gap-1 shadow-sm disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
            <span>{isSearching ? 'QUERYING...' : 'QUERY REPOSITORY'}</span>
          </button>
        </div>

        {/* Preset Sample Queries */}
        <div className="flex flex-wrap items-center gap-xs text-xs font-mono-data">
          <span className="font-label-caps text-[10px] font-bold text-tertiary">PRESET QUESTIONS:</span>
          {historicalIntelligence.presetQueries.map((pq, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQueryInput(pq.query);
                handleRunQuery(pq.query);
              }}
              className="bg-surface-container hover:bg-primary-container/30 text-on-surface px-2 py-1 text-[11px] transition-colors border border-outline-variant/40"
            >
              "{pq.query.slice(0, 48)}..."
            </button>
          ))}
        </div>

        {/* Query Result Box */}
        {activeQueryResult && (
          <div className="p-md bg-surface-container-low border-l-4 border-l-primary border-t border-r border-b border-outline-variant/40 flex flex-col gap-1.5 animate-fade-in text-xs">
            <div className="flex items-center justify-between font-label-caps text-[10px] text-primary font-bold">
              <span>SYNTHESIZED HISTORICAL INSIGHT:</span>
              <span className="font-mono-data text-tertiary">14 Mega Projects Analyzed</span>
            </div>
            <p className="font-body-md text-xs sm:text-sm text-on-surface leading-relaxed font-medium">
              {activeQueryResult.answer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
