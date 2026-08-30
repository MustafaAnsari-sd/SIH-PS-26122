import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const { projectInfo, setProjectInfo, handleExportP6XML, showToast, reviewQueue } = useApp();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerLiveSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      showToast("Real-time schedule reconciled with master Primavera P6!");
    }, 1200);
  };

  return (
    <header className="fixed top-0 left-72 right-0 h-16 bg-surface-container-lowest border-b border-surface-variant z-40 flex items-center justify-between px-xl shadow-sm">
      {/* Left: Project Selector & Live Status */}
      <div className="flex items-center gap-lg">
        <div className="flex items-center gap-sm bg-surface-container-low px-md py-1.5 border border-outline-variant">
          <span className="material-symbols-outlined text-secondary text-[20px]">account_tree</span>
          <span className="font-label-caps text-xs font-bold text-on-surface">
            {projectInfo.name}
          </span>
          <span className="material-symbols-outlined text-secondary text-[16px]">expand_more</span>
        </div>
        <span className="bg-[#2E7D32] text-white font-label-caps text-[10px] px-2 py-0.5 font-bold tracking-wider leading-none">
          LIVE
        </span>
        <span className="hidden xl:inline-block font-mono-data text-xs text-on-surface-variant">
          WBS Level: L1–L6
        </span>
      </div>

      {/* Right: Date, Notifications, Quick Sync & User Profile */}
      <div className="flex items-center gap-lg">
        <button
          onClick={triggerLiveSync}
          disabled={isSyncing}
          className="hidden md:flex items-center gap-1.5 bg-surface-container border border-surface-variant px-3 py-1.5 font-label-caps text-xs text-on-surface hover:bg-surface-variant transition-colors"
          title="Trigger manual bidirectional sync with Primavera P6"
        >
          <span className={`material-symbols-outlined text-[16px] text-primary ${isSyncing ? 'animate-spin' : ''}`}>
            sync
          </span>
          <span>{isSyncing ? 'SYNCING...' : 'SYNC P6'}</span>
        </button>

        <div className="flex flex-col items-end">
          <span className="font-mono-data text-xs font-semibold text-on-surface-variant">
            30 AUG 2026
          </span>
          <span className="font-mono-data text-[10px] text-tertiary">
            CYCLE: DAY 14 / W4
          </span>
        </div>

        <div className="flex items-center gap-md">
          {/* Notifications button */}
          <div className="relative">
            <button
              onClick={() => setShowNotificationModal(!showNotificationModal)}
              className="relative p-1.5 text-on-surface-variant hover:text-primary transition-colors border border-outline-variant bg-surface"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              {reviewQueue.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-error rounded-full animate-pulse"></span>
              )}
            </button>

            {showNotificationModal && (
              <div className="absolute right-0 mt-2 w-80 bg-surface shadow-2xl border border-outline-variant p-md z-50 flex flex-col gap-sm">
                <div className="flex items-center justify-between pb-xs border-b border-surface-variant">
                  <span className="font-label-caps text-xs font-bold text-on-surface">Active Alerts</span>
                  <span className="font-mono-data text-[10px] text-tertiary">{reviewQueue.length + 2} new</span>
                </div>
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                  <div className="p-2 bg-error-container/40 border-l-2 border-error text-xs">
                    <span className="font-bold text-on-error-container block">Piping Area A Delayed +2d</span>
                    <span className="text-on-surface-variant text-[11px]">Material lag on Line 24"-XX</span>
                  </div>
                  <div className="p-2 bg-[#FFF8E1] border-l-2 border-[#F57F17] text-xs">
                    <span className="font-bold text-[#F57F17] block">{reviewQueue.length} Items Require Review</span>
                    <span className="text-on-surface-variant text-[11px]">Ambiguous equipment tags reported</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-8 bg-surface-variant"></div>

          {/* User Profile */}
          <div className="flex items-center gap-sm">
            <div className="flex flex-col items-end hidden lg:flex">
              <span className="font-body-sm text-xs font-bold text-on-surface">
                Dave Miller
              </span>
              <span className="font-mono-data text-[10px] text-on-surface-variant">
                Lead Project Planner
              </span>
            </div>
            <div className="w-9 h-9 rounded-none bg-inverse-surface text-primary-container font-mono-data font-bold flex items-center justify-center border border-outline-variant shadow-sm">
              DM
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
