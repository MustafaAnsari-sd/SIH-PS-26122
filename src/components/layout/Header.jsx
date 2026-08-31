import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const {
    projectInfo,
    currentRole,
    setCurrentRole,
    reviewQueue,
    setActiveTab,
    showToast
  } = useApp();

  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerLiveSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      showToast("Real-time actual progress reconciled with Primavera P6 Master Schedule!");
    }, 1200);
  };

  return (
    <header className="fixed top-0 left-72 right-0 h-16 bg-surface-container-lowest border-b border-surface-variant z-40 flex items-center justify-between px-xl shadow-sm">
      {/* Left: Project Selector & Slogan Indicator */}
      <div className="flex items-center gap-md">
        <div className="flex items-center gap-sm bg-surface-container-low px-md py-1.5 border border-outline-variant">
          <span className="material-symbols-outlined text-secondary text-[20px]">account_tree</span>
          <span className="font-label-caps text-xs font-bold text-on-surface truncate max-w-[260px] md:max-w-none">
            {projectInfo.name}
          </span>
          <span className="material-symbols-outlined text-secondary text-[16px]">expand_more</span>
        </div>

        <span className="bg-[#2E7D32] text-white font-label-caps text-[10px] px-2 py-0.5 font-bold tracking-wider leading-none">
          P6 SYNCED
        </span>

        <span className="hidden 2xl:inline-block font-mono-data text-xs text-on-surface-variant bg-surface-container px-2 py-0.5 border border-outline-variant/40">
          WBS Level: L1–L6 • 1,248 Master Nodes
        </span>
      </div>

      {/* Center: Core Thesis Tagline */}
      <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-surface-container-low border border-outline-variant/40 text-xs font-mono-data">
        <span className="text-secondary font-semibold">PLAN:</span>
        <span className="text-on-surface font-bold">PRIMAVERA</span>
        <span className="text-tertiary">|</span>
        <span className="text-secondary font-semibold">ACTUAL:</span>
        <span className="text-on-surface font-bold">SITE REPORTS</span>
        <span className="text-tertiary">|</span>
        <span className="text-primary font-bold">OUR PLATFORM = THE BRIDGE</span>
      </div>

      {/* Right: Role Switcher, Notifications & User Profile */}
      <div className="flex items-center gap-md">
        {/* Interactive Role Switcher */}
        <div className="flex items-center bg-surface-container p-0.5 border border-outline-variant">
          <button
            onClick={() => {
              setCurrentRole('supervisor');
              showToast("Switched to Discipline Supervisor (Piping Head) mode");
            }}
            className={`px-2.5 py-1 text-xs font-label-caps font-bold transition-all flex items-center gap-1 ${
              currentRole === 'supervisor'
                ? 'bg-inverse-surface text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
            title="Discipline Supervisor / Piping Head Role"
          >
            <span className="material-symbols-outlined text-[14px]">engineering</span>
            <span>PIPING HEAD</span>
          </button>

          <button
            onClick={() => {
              setCurrentRole('planner');
              showToast("Switched to Project Manager / Lead Planner mode");
            }}
            className={`px-2.5 py-1 text-xs font-label-caps font-bold transition-all flex items-center gap-1 ${
              currentRole === 'planner'
                ? 'bg-inverse-surface text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
            title="Project Manager / Lead Planner Role"
          >
            <span className="material-symbols-outlined text-[14px]">manage_accounts</span>
            <span>LEAD PLANNER</span>
          </button>
        </div>

        {/* Sync Action Button */}
        <button
          onClick={triggerLiveSync}
          disabled={isSyncing}
          className="hidden sm:flex items-center gap-1.5 bg-surface-container border border-surface-variant px-3 py-1.5 font-label-caps text-xs text-on-surface hover:bg-surface-variant transition-colors"
          title="Reconcile with Primavera P6 / MS Project"
        >
          <span className={`material-symbols-outlined text-[16px] text-primary ${isSyncing ? 'animate-spin' : ''}`}>
            sync
          </span>
          <span>{isSyncing ? 'SYNCING...' : 'SYNC P6'}</span>
        </button>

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
                <span className="font-label-caps text-xs font-bold text-on-surface">Execution Alerts</span>
                <span className="font-mono-data text-[10px] text-tertiary">{reviewQueue.length} Pending Review</span>
              </div>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                <div
                  onClick={() => {
                    setActiveTab('delays-risks');
                    setShowNotificationModal(false);
                  }}
                  className="p-2 bg-error-container/40 border-l-2 border-error text-xs cursor-pointer hover:bg-error-container/60"
                >
                  <span className="font-bold text-on-error-container block">Piping Unit 2: +2d Delay</span>
                  <span className="text-on-surface-variant text-[11px]">Crane unavailable during morning shift</span>
                </div>
                <div
                  onClick={() => {
                    setActiveTab('review-queue');
                    setShowNotificationModal(false);
                  }}
                  className="p-2 bg-[#FFF8E1] border-l-2 border-[#F57F17] text-xs cursor-pointer hover:bg-[#FFF3E0]"
                >
                  <span className="font-bold text-[#F57F17] block">Ambiguous Site Entry Reported</span>
                  <span className="text-on-surface-variant text-[11px]">"Pipe erection completed in Unit 2" requires review</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-8 bg-surface-variant hidden md:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-sm">
          <div className="flex flex-col items-end hidden xl:flex">
            <span className="font-body-sm text-xs font-bold text-on-surface">
              {currentRole === 'planner' ? 'Dave Miller' : 'Marco Rossi'}
            </span>
            <span className="font-mono-data text-[10px] text-on-surface-variant">
              {currentRole === 'planner' ? 'Lead Project Planner' : 'Piping Discipline Head'}
            </span>
          </div>
          <div className="w-9 h-9 rounded-none bg-inverse-surface text-primary-container font-mono-data font-bold flex items-center justify-center border border-outline-variant shadow-sm text-xs">
            {currentRole === 'planner' ? 'DM' : 'MR'}
          </div>
        </div>
      </div>
    </header>
  );
}
