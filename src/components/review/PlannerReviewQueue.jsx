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
    showToast
  } = useApp();

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState('all');
  const [selectedItemForAction, setSelectedItemForAction] = useState(null);
  const [actionType, setActionType] = useState(null); // 'remap' or 'create-l6'
  const [targetRemapId, setTargetRemapId] = useState("");
  const [newL6Code, setNewL6Code] = useState("");
  const [newL6Name, setNewL6Name] = useState("");
  const [newL6Discipline, setNewL6Discipline] = useState("Piping");

  // Filtering
  const filteredQueue = reviewQueue.filter((item) => {
    if (activeFilter === 'needs-review' && item.status !== 'NEEDS_REVIEW') return false;
    if (activeFilter === 'unmatched' && item.status !== 'UNMATCHED') return false;
    if (selectedDiscipline !== 'all' && item.discipline.toLowerCase() !== selectedDiscipline.toLowerCase()) return false;
    return true;
  });

  const openRemapModal = (item) => {
    setSelectedItemForAction(item);
    setActionType('remap');
    setTargetRemapId(item.suggestedId || activities[0]?.id);
  };

  const openCreateL6Modal = (item) => {
    setSelectedItemForAction(item);
    setActionType('create-l6');
    setNewL6Code(`ACT-${Math.floor(1000 + Math.random() * 9000)}`);
    setNewL6Name(item.rawText);
    setNewL6Discipline(item.discipline);
  };

  const handleExecuteRemap = () => {
    if (!selectedItemForAction || !targetRemapId) return;
    remapReviewItem(selectedItemForAction.id, targetRemapId);
    setSelectedItemForAction(null);
    setActionType(null);
  };

  const handleExecuteCreateL6 = () => {
    if (!selectedItemForAction || !newL6Code || !newL6Name) return;
    createNewL6Activity(selectedItemForAction.id, newL6Code, newL6Name, newL6Discipline, "Area B");
    setSelectedItemForAction(null);
    setActionType(null);
  };

  return (
    <div className="flex flex-col w-full gap-xl">
      {/* Header & Stats Strip */}
      <div className="flex flex-col xl:flex-row justify-between gap-xl p-lg bg-surface-container-lowest border border-outline-variant shadow-sm">
        <div className="flex flex-col justify-center max-w-2xl">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary text-3xl">assignment_turned_in</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              Planner Review Queue
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-1">
            Review and validate AI-suggested schedule mappings from daily progress reports and site diaries. Accurate mapping ensures micro-activities remain synchronized with field reality.
          </p>
        </div>

        <div className="flex flex-wrap gap-md items-center">
          <div className="flex flex-col bg-surface p-3 shadow-sm min-w-[140px] border border-outline-variant">
            <span className="font-label-caps text-[10px] text-on-surface-variant mb-xs font-bold uppercase">To Review</span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl font-bold text-on-surface leading-none">{reviewQueue.length}</span>
              <span className="font-mono-data text-[10px] text-error font-bold mb-0.5">Active</span>
            </div>
          </div>

          <div className="flex flex-col bg-surface p-3 shadow-sm min-w-[140px] border border-outline-variant">
            <span className="font-label-caps text-[10px] text-on-surface-variant mb-xs font-bold uppercase">Auto-Matched</span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl font-bold text-[#2E7D32] leading-none">82</span>
              <span className="font-mono-data text-[10px] text-on-surface-variant mb-0.5">Today</span>
            </div>
          </div>

          <div className="flex flex-col bg-surface p-3 shadow-sm min-w-[140px] border border-outline-variant">
            <span className="font-label-caps text-[10px] text-on-surface-variant mb-xs font-bold uppercase">Average Confidence</span>
            <div className="flex items-end gap-sm">
              <span className="font-mono-data text-2xl font-bold text-primary leading-none">86%</span>
            </div>
          </div>

          {reviewQueue.length > 0 && (
            <button
              onClick={batchApproveAllReviews}
              className="bg-primary-container text-on-primary-fixed px-md py-3 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors shadow-sm flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">done_all</span>
              BATCH APPROVE ALL
            </button>
          )}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-md bg-surface-container border border-outline-variant gap-md">
        <div className="flex flex-wrap gap-xs w-full sm:w-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-colors ${
              activeFilter === 'all'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface text-on-surface hover:bg-surface-variant'
            }`}
          >
            All Items ({reviewQueue.length})
          </button>
          <button
            onClick={() => setActiveFilter('needs-review')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-colors flex items-center gap-1 ${
              activeFilter === 'needs-review'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface text-on-surface hover:bg-surface-variant'
            }`}
          >
            Needs Review
            <span className="bg-primary-container text-on-primary-fixed px-1.5 py-0.2 text-[10px]">
              {reviewQueue.filter((r) => r.status === 'NEEDS_REVIEW').length}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter('unmatched')}
            className={`font-label-caps text-xs px-3 py-1.5 font-bold transition-colors flex items-center gap-1 ${
              activeFilter === 'unmatched'
                ? 'bg-inverse-surface text-white'
                : 'bg-surface text-on-surface hover:bg-surface-variant'
            }`}
          >
            Unmatched
            <span className="bg-error text-white px-1.5 py-0.2 text-[10px]">
              {reviewQueue.filter((r) => r.status === 'UNMATCHED').length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-sm">
          <span className="font-label-caps text-xs text-on-surface-variant font-bold">Discipline:</span>
          <select
            value={selectedDiscipline}
            onChange={(e) => setSelectedDiscipline(e.target.value)}
            className="bg-surface border border-outline-variant p-1 font-body-sm text-xs focus:outline-none"
          >
            <option value="all">All Disciplines</option>
            <option value="piping">Piping</option>
            <option value="civil">Civil</option>
            <option value="electrical">Electrical</option>
            <option value="mechanical">Mechanical</option>
          </select>
        </div>
      </div>

      {/* Review Table */}
      <div className="bg-surface shadow-sm border border-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-surface-container-high border-b border-surface-variant font-label-caps text-[11px] text-on-surface-variant uppercase">
              <th className="p-3">Date</th>
              <th className="p-3">Activity Reported (Site Terms)</th>
              <th className="p-3">Discipline</th>
              <th className="p-3">Suggested WBS Node</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Source</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-variant font-body-sm text-xs">
            {filteredQueue.length > 0 ? (
              filteredQueue.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-3 font-mono-data text-on-surface font-semibold">{item.reportedDate}</td>
                  <td className="p-3 max-w-xs">
                    <span className="font-bold text-on-surface block truncate" title={item.rawText}>
                      "{item.rawText}"
                    </span>
                    <span className="text-tertiary text-[11px] block mt-0.5">{item.reason}</span>
                  </td>
                  <td className="p-3 font-medium text-on-surface-variant">{item.discipline}</td>
                  <td className="p-3 font-mono-data text-on-surface">
                    {item.suggestedId ? (
                      <div>
                        <span className="font-bold bg-surface-variant px-1.5 py-0.5 mr-1">{item.suggestedId}</span>
                        <span className="text-xs font-body-sm">{item.suggestedName}</span>
                      </div>
                    ) : (
                      <span className="text-error font-bold italic">Unmapped / New</span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-xs">
                      <span className="font-mono-data font-bold text-xs w-8">{item.confidence}%</span>
                      <div className="w-14 h-2 bg-surface-variant relative overflow-hidden">
                        <div
                          className={`h-full ${
                            item.confidence >= 85
                              ? 'bg-primary'
                              : item.confidence >= 50
                              ? 'bg-primary-container border border-primary'
                              : 'bg-error'
                          }`}
                          style={{ width: `${item.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-tertiary font-mono-data text-[11px]">{item.source}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 font-label-caps text-[10px] font-bold ${
                        item.status === 'NEEDS_REVIEW'
                          ? 'bg-primary-container text-on-primary-fixed'
                          : 'bg-error text-white'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {item.suggestedId && (
                        <button
                          onClick={() => acceptReviewItem(item.id)}
                          className="bg-primary-container text-on-primary-fixed p-1.5 hover:bg-primary-fixed transition-colors font-bold text-xs shadow-sm"
                          title="Accept and link to suggested WBS node"
                        >
                          <span className="material-symbols-outlined text-[16px] block">check</span>
                        </button>
                      )}
                      <button
                        onClick={() => openRemapModal(item)}
                        className="bg-surface border border-outline-variant text-on-surface p-1.5 hover:bg-surface-variant transition-colors text-xs"
                        title="Remap to different WBS node"
                      >
                        <span className="material-symbols-outlined text-[16px] block">shuffle</span>
                      </button>
                      <button
                        onClick={() => openCreateL6Modal(item)}
                        className="bg-surface border border-outline-variant text-on-surface p-1.5 hover:bg-surface-variant transition-colors text-xs"
                        title="Create new L6 micro-activity in schedule"
                      >
                        <span className="material-symbols-outlined text-[16px] block">add_box</span>
                      </button>
                      <button
                        onClick={() => rejectReviewItem(item.id)}
                        className="bg-surface border border-outline-variant text-error p-1.5 hover:bg-error-container transition-colors text-xs"
                        title="Reject report entry"
                      >
                        <span className="material-symbols-outlined text-[16px] block">close</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="p-lg text-center font-mono-data text-tertiary">
                  All review queue items resolved. Master schedule synchronized!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Remap Modal */}
      {actionType === 'remap' && selectedItemForAction && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-md animate-fade-in">
          <div className="bg-surface p-lg border-2 border-primary max-w-lg w-full shadow-2xl flex flex-col gap-md">
            <div className="flex justify-between items-center pb-sm border-b border-surface-variant">
              <h3 className="font-h3 text-lg font-bold text-on-surface">Remap Field Report to WBS Node</h3>
              <button onClick={() => setActionType(null)} className="text-secondary hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-3 bg-surface-container-low border border-outline-variant text-xs">
              <span className="text-tertiary block font-label-caps uppercase font-bold">Field Report Statement:</span>
              <p className="font-body-md text-sm text-on-surface italic mt-1 font-medium">
                "{selectedItemForAction.rawText}"
              </p>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-label-caps text-xs text-on-surface font-bold">Select Master Schedule Activity:</label>
              <select
                value={targetRemapId}
                onChange={(e) => setTargetRemapId(e.target.value)}
                className="p-2 bg-surface border border-outline-variant font-mono-data text-xs"
              >
                {activities.map((act) => (
                  <option key={act.id} value={act.id}>
                    {act.code} - {act.name} ({act.discipline} | {act.area})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-sm mt-md">
              <button
                onClick={() => setActionType(null)}
                className="bg-surface border border-outline-variant px-md py-sm font-label-caps text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteRemap}
                className="bg-primary-container text-on-primary-fixed px-lg py-sm font-label-caps text-xs font-bold hover:bg-primary-fixed shadow-sm"
              >
                Confirm Remap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create New L6 Activity Modal */}
      {actionType === 'create-l6' && selectedItemForAction && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-md animate-fade-in">
          <div className="bg-surface p-lg border-2 border-primary max-w-lg w-full shadow-2xl flex flex-col gap-md">
            <div className="flex justify-between items-center pb-sm border-b border-surface-variant">
              <h3 className="font-h3 text-lg font-bold text-on-surface">Create New L6 Micro-Activity in Schedule</h3>
              <button onClick={() => setActionType(null)} className="text-secondary hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-sm text-xs">
              <div>
                <label className="font-label-caps block text-tertiary mb-1 font-bold">Activity Code (L6 ID):</label>
                <input
                  type="text"
                  value={newL6Code}
                  onChange={(e) => setNewL6Code(e.target.value)}
                  className="w-full p-2 bg-surface-container-lowest border border-outline-variant font-mono-data"
                />
              </div>
              <div>
                <label className="font-label-caps block text-tertiary mb-1 font-bold">Activity Name / Scope:</label>
                <input
                  type="text"
                  value={newL6Name}
                  onChange={(e) => setNewL6Name(e.target.value)}
                  className="w-full p-2 bg-surface-container-lowest border border-outline-variant font-body-sm font-medium"
                />
              </div>
              <div>
                <label className="font-label-caps block text-tertiary mb-1 font-bold">Discipline:</label>
                <select
                  value={newL6Discipline}
                  onChange={(e) => setNewL6Discipline(e.target.value)}
                  className="w-full p-2 bg-surface-container-lowest border border-outline-variant font-body-sm"
                >
                  <option value="Piping">Piping</option>
                  <option value="Civil">Civil</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Instrumentation">Instrumentation</option>
                  <option value="HSE">HSE</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-sm mt-md">
              <button
                onClick={() => setActionType(null)}
                className="bg-surface border border-outline-variant px-md py-sm font-label-caps text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteCreateL6}
                className="bg-primary text-on-primary px-lg py-sm font-label-caps text-xs font-bold hover:bg-black shadow-sm"
              >
                Add Activity to WBS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
