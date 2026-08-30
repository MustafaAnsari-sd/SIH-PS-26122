import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, reviewQueue } = useApp();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: 'dashboard' },
    { id: 'progress-intelligence', label: 'Progress Intelligence', icon: 'insights' },
    { id: 'data-ingestion', label: 'Data Ingestion', icon: 'upload_file' },
    { id: 'ai-activity-matching', label: 'AI Activity Matching', icon: 'join_inner' },
    {
      id: 'review-queue',
      label: 'Review Queue',
      icon: 'assignment_turned_in',
      badge: reviewQueue.length > 0 ? reviewQueue.length : null,
      badgeColor: 'bg-primary-container text-on-primary-fixed'
    },
    { id: 'schedule', label: 'Schedule', icon: 'calendar_today' },
    { id: 'delays-risks', label: 'Delays & Risks', icon: 'warning' },
    { id: 'historical-intelligence', label: 'Historical Intelligence', icon: 'history' },
    { id: 'audit-trail', label: 'Audit Trail', icon: 'policy' },
    { id: 'time-agent', label: 'Supervisor Time Agent', icon: 'mic', highlight: true }
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-inverse-surface z-50 flex flex-col border-r border-outline/10 shadow-xl">
      {/* Brand Header */}
      <div className="p-lg flex items-center gap-md border-b border-white/5">
        <div className="w-9 h-9 bg-primary-container flex items-center justify-center font-mono-data font-bold text-on-primary-fixed shadow-md">
          <span className="material-symbols-outlined text-[24px]">construction</span>
        </div>
        <div className="flex flex-col">
          <span className="font-h3 text-xl text-primary-container tracking-tight font-bold">
            SiteSync AI
          </span>
          <span className="font-mono-data text-[10px] text-tertiary-fixed tracking-wider uppercase">
            Execution Intelligence
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 py-md flex flex-col gap-xs overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-lg py-3 transition-all text-left ${
                isActive
                  ? 'bg-primary-container text-on-primary-fixed border-l-4 border-primary font-bold shadow-sm'
                  : item.highlight
                  ? 'text-primary-container hover:bg-white/10 border-l-4 border-transparent'
                  : 'text-surface-container hover:bg-white/5 border-l-4 border-transparent'
              }`}
            >
              <div className="flex items-center gap-md">
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-on-primary-fixed' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-body-md text-sm">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`font-mono-data text-[11px] font-bold px-2 py-0.5 rounded-none ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-md border-t border-white/10 bg-black/20 flex flex-col gap-1">
        <div className="flex items-center justify-between font-mono-data text-[10px] text-tertiary-fixed">
          <span>ENGINE: GEMINI 2.5 INFRA</span>
          <span className="text-[#2E7D32] flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-ping"></span>
            ACTIVE
          </span>
        </div>
        <span className="font-mono-data text-[9px] text-tertiary-fixed-dim">
          P6 EPPM XML SYNC READY
        </span>
      </div>
    </aside>
  );
}
