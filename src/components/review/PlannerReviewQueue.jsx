import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function PlannerReviewQueue() {
  const {
    reviewQueue,
    activities,
    acceptReviewItem,
    remapReviewItem,
    createNewL6Activity,
    rejectReviewItem,
    batchApproveAllReviews,
    setSelectedProgressRecord,
    showToast
  } = useApp();

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedItemForAction, setSelectedItemForAction] = useState(null);
  const [actionType, setActionType] = useState(null); // 'remap' or 'create-l6' or 'search'
  const [targetRemapId, setTargetRemapId] = useState("PIP-101");
  const [newL6Code, setNewL6Code] = useState("PIP-112");
  const [newL6Name, setNewL6Name] = useState("Temporary Pipe Support Installation (Area Unit 2)");
  const [newL6Discipline, setNewL6Discipline] = useState("Piping");
  const [searchScheduleQuery, setSearchScheduleQuery] = useState("");

  const filteredQueue = reviewQueue.filter((item) => {
    if (activeFilter === 'needs-review' && item.status !== 'NEEDS_REVIEW') return false;
    if (activeFilter === 'unmatched' && item.status !== 'UNMATCHED') return false;
    if (selectedDiscipline !== 'all' && item.discipline.toLowerCase() !== selectedDiscipline.toLowerCase()) return false;
    return true;
  });

  const openRemapModal = (item) => {
    setSelectedItemForAction(item);
    setActionType('remap');
    setTargetRemapId(item.suggestedId || "PIP-101");
  };

  const openCreateL6Modal = (item) => {
    setSelectedItemForAction(item);
    setActionType('create-l6');
    setNewL6Code(`PIP-${Math.floor(110 + Math.random() * 800)}`);
    setNewL6Name(item.rawText);
    setNewL6Discipline(item.discipline || "Piping");
  };

  const openSearchModal = (item) => {
    setSelectedItemForAction(item);
    setActionType('search');
    setSearchScheduleQuery(item.rawText);
  };

  const handleExecuteRemap = () => {
    if (!selectedItemForAction || !targetRemapId) return;
    remapReviewItem(selectedItemForAction.id, targetRemapId);
    setSelectedItemForAction(null);
    setActionType(null);
  };

  const handleExecuteCreateL6 = () => {
    if (!selectedItemForAction || !newL6Code || !newL6Name) return;
    createNewL6Activity(selectedItemForAction.id, newL6Code, newL6Name, newL6Discipline, "Unit 2 - Piperack 101");
    setSelectedItemForAction(null);
    setActionType(null);
  };

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header & Safe AI Callout */}
      <div className="flex flex-col gap-xs pb-xs border-b border-surface-variant">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">assignment_turned_in</span>
          <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
            Planner Review Queue (Human-in-the-Loop)
          </h1>
        </div>
        <p className="font-body-md text-xs md:text-sm text-on-surface-variant max-w-3xl">
          Review, disambiguate, or create new L6 schedule activities for field entries below the auto-commit confidence threshold (85%).
        </p>
      </div>

      {/* Safe AI Principle Callout Banner */}
      <div className="p-md bg-[#FFF8E1] border-l-4 border-[#F57F17] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-md">
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined text-[#F57F17] text-[24px] shrink-0 mt-0.5">verified_user</span>
          <div>
            <h3 className="font-h3 text-sm font-bold text-[#F57F17] uppercase tracking-wide">
              Safe AI Engineering Principle: Human Oversight Mandatory
            </h3>
            <p className="font-body-sm text-xs text-on-surface mt-0.5 max-w-3xl">
              We never assume AI extraction is infallible. High-confidence items (&gt;85%) are processed automatically; medium-confidence (50-84%) and unmatched (&lt;50%) items require planner validation before touching the Primavera master schedule.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-xs shrink-0 font-mono-data text-xs">
          <span className="bg-white px-2 py-1 border border-[#FFE082] text-on-surface font-bold">
            {reviewQueue.length} Pending Actions
          </span>
          {reviewQueue.length > 0 && (
            <button
              onClick={batchApproveAllReviews}
              className="bg-[#F57F17] text-white px-3 py-1 font-label-caps text-xs font-bold hover:bg-[#E65100] transition-colors shadow-sm"
            >
              APPROVE ALL
            </button>
          )}
        </div>
      </div>

      {/* 3 Case Demonstrator Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md font-mono-data text-xs">
        <div className="p-3 bg-[#E8F5E9] border border-[#A5D6A7] flex flex-col gap-1">
          <span className="font-label-caps text-[10px] text-[#2E7D32] font-bold uppercase">Case 1: High Confidence (&gt;85%)</span>
          <span className="font-bold text-on-surface">"24 inch XX spool erection completed"</span>
          <span className="text-[#2E7D32] font-bold">→ PIP-101 (96% Conf) • Auto-Accepted</span>
        </div>

        <div className="p-3 bg-[#FFF8E1] border border-[#FFE082] flex flex-col gap-1">
          <span className="font-label-caps text-[10px] text-[#F57F17] font-bold uppercase">Case 2: Medium Confidence (50-84%)</span>
          <span className="font-bold text-on-surface">"Pipe erection completed in Unit 2"</span>
          <span className="text-[#F57F17] font-bold">→ PIP-101 (61% Conf) • Review Required</span>
        </div>

        <div className="p-3 bg-error-container/30 border border-error/30 flex flex-col gap-1">
          <span className="font-label-caps text-[10px] text-error font-bold uppercase">Case 3: Unmatched / Scope Gap (&lt;50%)</span>
          <span className="font-bold text-on-surface">"Temporary pipe support completed"</span>
          <span className="text-error font-bold">→ Unmatched Activity • Create L6 Option</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between p-md bg-surface border border-outline-variant gap-md">
        <div className="flex flex-wrap items-center gap-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            All Queue Items ({reviewQueue.length})
          </button>

          <button
            onClick={() => setActiveFilter('needs-review')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-all flex items-center gap-1 ${
              activeFilter === 'needs-review'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            Medium Confidence (Review)
            <span className="bg-[#F57F17] text-white px-1.5 py-0.2 text-[10px] font-mono-data">
              {reviewQueue.filter((r) => r.status === 'NEEDS_REVIEW').length}
            </span>
          </button>

          <button
            onClick={() => setActiveFilter('unmatched')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-all flex items-center gap-1 ${
              activeFilter === 'unmatched'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            Unmatched / Scope Gaps
            <span className="bg-error text-white px-1.5 py-0.2 text-[10px] font-mono-data">
              {reviewQueue.filter((r) => r.status === 'UNMATCHED').length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono-data">
          <span className="text-tertiary">Discipline Filter:</span>
          <select
            value={selectedDiscipline}
            onChange={(e) => setSelectedDiscipline(e.target.value)}
            className="bg-surface-container-low border border-outline-variant p-1 font-body-sm text-xs font-bold"
          >
            <option value="all">All Disciplines</option>
            <option value="piping">Piping</option>
            <option value="electrical">Electrical</option>
            <option value="civil">Civil</option>
          </select>
        </div>
      </div>

      {/* Review Queue Cards */}
      <div className="flex flex-col gap-lg">
        {filteredQueue.length === 0 ? (
          <div className="p-xl bg-surface border border-outline-variant text-center flex flex-col items-center justify-center gap-sm">
            <span className="material-symbols-outlined text-4xl text-[#2E7D32]">check_circle</span>
            <h3 className="font-h3 text-lg font-bold text-on-surface">Review Queue is Clear!</h3>
            <p className="font-body-md text-xs text-on-surface-variant">
              All field updates have been validated and committed into the Primavera master schedule.
            </p>
          </div>
        ) : (
          filteredQueue.map((item) => (
            <div
              key={item.id}
              className={`p-lg bg-surface border-2 shadow-sm flex flex-col gap-md transition-all ${
                item.status === 'UNMATCHED'
                  ? 'border-error/60 bg-error-container/10'
                  : 'border-[#FFE082] bg-white'
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm pb-xs border-b border-surface-variant">
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-xs font-bold bg-surface-container px-2 py-0.5 border border-outline-variant">
                    {item.id}
                  </span>
                  <span className="font-label-caps text-xs text-tertiary font-bold uppercase">
                    Discipline: {item.discipline} • Reported: {item.reportedDate}
                  </span>
                  <span className={`font-mono-data text-[11px] font-bold px-2 py-0.5 ${
                    item.status === 'UNMATCHED'
                      ? 'bg-error text-white'
                      : 'bg-[#FFF8E1] text-[#F57F17] border border-[#FFE082]'
                  }`}>
                    {item.status === 'UNMATCHED' ? 'UNMATCHED ACTIVITY' : 'REQUIRES PLANNER REVIEW'}
                  </span>
                </div>

                <span className="font-mono-data text-xs font-bold text-tertiary">
                  Source: {item.sourceFile || item.source}
                </span>
              </div>

              {/* Raw Statement & Issue Description */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
                {/* Raw Input Box */}
                <div className="lg:col-span-6 p-md bg-surface-container-low border border-outline-variant/40 flex flex-col gap-1">
                  <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold">
                    Detected Site Statement (Raw Input)
                  </span>
                  <p className="font-body-md text-sm text-on-surface font-bold italic">
                    "{item.rawText}"
                  </p>
                  <span className="font-mono-data text-[11px] text-error font-semibold mt-1">
                    Issue: {item.reason}
                  </span>
                </div>

                {/* Candidate Matches Ranking Box */}
                <div className="lg:col-span-6 p-md bg-surface-container-low border border-outline-variant/40 flex flex-col gap-2">
                  <span className="font-label-caps text-[10px] text-tertiary uppercase font-bold flex items-center justify-between">
                    <span>Potential Schedule Matches (Evaluated)</span>
                    <span className="text-primary font-bold">TOP CONFIDENCE: {item.confidence}%</span>
                  </span>

                  <div className="flex flex-col gap-1.5">
                    {item.candidates?.map((cand) => (
                      <div
                        key={cand.id || cand.code}
                        className="p-2 bg-surface border border-outline-variant/30 text-xs flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono-data font-bold text-primary">{cand.code || cand.id}</span>
                          <span className="font-body-sm font-medium truncate">{cand.name}</span>
                        </div>
                        <span className={`font-mono-data font-bold px-1.5 py-0.2 ${
                          cand.confidence >= 60 ? 'bg-[#FFF8E1] text-[#F57F17]' : 'bg-surface-container text-tertiary'
                        }`}>
                          {cand.confidence}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center justify-between gap-md pt-xs border-t border-surface-variant">
                <span className="font-mono-data text-[11px] text-tertiary">
                  Clicking an action creates an auditable planner governance record.
                </span>

                <div className="flex flex-wrap items-center gap-xs">
                  {/* Option 1: Direct Match button */}
                  {item.suggestedId && (
                    <button
                      onClick={() => acceptReviewItem(item.id)}
                      className="bg-primary text-on-primary font-label-caps text-xs px-md py-2 font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[16px]">check</span>
                      <span>Match to {item.suggestedId}</span>
                    </button>
                  )}

                  {/* Option 2: Search Schedule */}
                  <button
                    onClick={() => openSearchModal(item)}
                    className="bg-surface border border-outline-variant font-label-caps text-xs px-md py-2 font-bold text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">search</span>
                    <span>Search Schedule</span>
                  </button>

                  {/* Option 3: Create New Activity (For Case 3) */}
                  <button
                    onClick={() => openCreateL6Modal(item)}
                    className="bg-primary-container text-on-primary-fixed font-label-caps text-xs px-md py-2 font-bold hover:bg-primary-fixed transition-colors flex items-center gap-1 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[16px]">add_box</span>
                    <span>Create New Activity (L6)</span>
                  </button>

                  {/* Option 4: Reject */}
                  <button
                    onClick={() => rejectReviewItem(item.id)}
                    className="bg-surface-container border border-outline-variant font-label-caps text-xs px-md py-2 font-bold text-error hover:bg-error-container/40 transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">close</span>
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: Remap / Search Modal */}
      {actionType === 'search' && selectedItemForAction && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface border-2 border-outline-variant max-w-xl w-full p-lg shadow-2xl flex flex-col gap-md">
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
              <h3 className="font-h3 text-base font-bold text-on-surface">
                Search Master Schedule for Match
              </h3>
              <button onClick={() => setActionType(null)} className="text-secondary hover:text-black">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-sm">
              <span className="font-body-sm text-xs text-on-surface-variant">
                Select target WBS activity from master schedule:
              </span>

              <select
                value={targetRemapId}
                onChange={(e) => setTargetRemapId(e.target.value)}
                className="bg-surface-container-low border border-outline-variant p-2 font-mono-data text-xs font-bold"
              >
                {activities.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.code} — {a.name} ({a.discipline})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-sm pt-xs border-t border-surface-variant">
              <button
                onClick={() => setActionType(null)}
                className="bg-surface border border-outline-variant px-md py-2 font-label-caps text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteRemap}
                className="bg-primary text-on-primary px-lg py-2 font-label-caps text-xs font-bold hover:bg-black"
              >
                Confirm Match to {targetRemapId}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create New L6 Activity */}
      {actionType === 'create-l6' && selectedItemForAction && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface border-2 border-outline-variant max-w-lg w-full p-lg shadow-2xl flex flex-col gap-md">
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
              <h3 className="font-h3 text-base font-bold text-on-surface">
                Create New L6 Master Schedule Activity
              </h3>
              <button onClick={() => setActionType(null)} className="text-secondary hover:text-black">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-sm text-xs">
              <div className="flex flex-col gap-1">
                <label className="font-label-caps font-bold">Activity Code (WBS L6):</label>
                <input
                  type="text"
                  value={newL6Code}
                  onChange={(e) => setNewL6Code(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant p-2 font-mono-data font-bold"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-caps font-bold">Activity Description:</label>
                <input
                  type="text"
                  value={newL6Name}
                  onChange={(e) => setNewL6Name(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant p-2 font-body-sm font-medium"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-caps font-bold">Discipline:</label>
                <select
                  value={newL6Discipline}
                  onChange={(e) => setNewL6Discipline(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant p-2 font-body-sm"
                >
                  <option value="Piping">Piping</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Civil">Civil</option>
                  <option value="Mechanical">Mechanical</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-sm pt-xs border-t border-surface-variant">
              <button
                onClick={() => setActionType(null)}
                className="bg-surface border border-outline-variant px-md py-2 font-label-caps text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteCreateL6}
                className="bg-primary-container text-on-primary-fixed px-lg py-2 font-label-caps text-xs font-bold hover:bg-primary-fixed shadow-sm"
              >
                Create & Commit L6 Activity
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
