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
    }, 1000);
  };

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-surface border-b border-outline-variant/60 z-30 flex items-center justify-between px-4 lg:px-6 shadow-sm">
      {/* Left: Project Selector & Live Status */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 border border-outline-variant/70">
          <span className="material-symbols-outlined text-secondary text-[18px]">account_tree</span>
          <span className="font-label-caps text-xs font-bold text-on-surface truncate max-w-[200px] sm:max-w-[280px] lg:max-w-[340px]">
            {projectInfo.name}
          </span>
        </div>

        <span className="bg-[#2E7D32] text-white font-label-caps text-[10px] px-2 py-1 font-bold tracking-wider leading-none shrink-0">
          P6 SYNCED
        </span>
      </div>

      {/* Right Controls: Role Switcher, Quick Sync, Alerts, Profile */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Role Switcher */}
        <div className="flex items-center bg-surface-container p-0.5 border border-outline-variant">
          <button
            onClick={() => {
              setCurrentRole('supervisor');
              showToast("Switched to Discipline Supervisor (Piping Head) mode");
            }}
            className={`px-3 py-1 text-xs font-label-caps font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              currentRole === 'supervisor'
                ? 'bg-inverse-surface text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
            title="Discipline Supervisor / Piping Head View"
          >
            <span className="material-symbols-outlined text-[15px]">engineering</span>
            <span>PIPING HEAD</span>
          </button>

          <button
            onClick={() => {
              setCurrentRole('planner');
              showToast("Switched to Project Manager / Lead Planner mode");
            }}
            className={`px-3 py-1 text-xs font-label-caps font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              currentRole === 'planner'
                ? 'bg-inverse-surface text-primary-container shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
            title="Project Manager / Lead Planner View"
          >
            <span className="material-symbols-outlined text-[15px]">manage_accounts</span>
            <span>LEAD PLANNER</span>
          </button>
        </div>

        {/* Sync Button */}
        <button
          onClick={triggerLiveSync}
          disabled={isSyncing}
          className="hidden sm:flex items-center gap-1.5 bg-surface-container border border-outline-variant px-3 py-1 font-label-caps text-xs font-bold text-on-surface hover:bg-surface-variant transition-colors whitespace-nowrap"
          title="Reconcile with Primavera P6"
        >
          <span className={`material-symbols-outlined text-[16px] text-primary ${isSyncing ? 'animate-spin' : ''}`}>
            sync
          </span>
          <span>{isSyncing ? 'SYNCING...' : 'SYNC P6'}</span>
        </button>

        {/* Alerts Notification Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotificationModal(!showNotificationModal)}
            className="relative p-1.5 text-on-surface-variant hover:text-primary transition-colors border border-outline-variant bg-surface"
            title="Notifications & Alerts"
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
                  <span className="font-bold text-[#F57F17] block">{reviewQueue.length} Items Require Review</span>
                  <span className="text-on-surface-variant text-[11px]">Ambiguous field entries require planner mapping</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-7 bg-outline-variant/60 hidden md:block"></div>

        {/* User Profile Badge */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-end hidden lg:flex">
            <span className="font-body-sm text-xs font-bold text-on-surface leading-none">
              {currentRole === 'planner' ? 'Dave Miller' : 'Marco Rossi'}
            </span>
            <span className="font-mono-data text-[10px] text-on-surface-variant mt-0.5">
              {currentRole === 'planner' ? 'Lead Planner' : 'Piping Head'}
            </span>
          </div>
          <div className="w-8 h-8 bg-inverse-surface text-primary-container font-mono-data font-bold flex items-center justify-center border border-outline-variant shadow-sm text-xs">
            {currentRole === 'planner' ? 'DM' : 'MR'}
          </div>
        </div>
      </div>
    </header>
  );
}
