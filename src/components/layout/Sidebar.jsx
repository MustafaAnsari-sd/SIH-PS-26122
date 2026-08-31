import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, reviewQueue, currentRole } = useApp();

  const navItems = [
    { id: 'overview', label: 'Project Overview', icon: 'dashboard' },
    { id: 'data-ingestion', label: 'Data Intake', icon: 'upload_file' },
    { id: 'progress-intelligence', label: 'AI Extraction', icon: 'document_scanner' },
    { id: 'ai-activity-matching', label: 'Schedule Mapping', icon: 'join_inner' },
    {
      id: 'review-queue',
      label: 'Review Queue',
      icon: 'assignment_turned_in',
      badge: reviewQueue.length > 0 ? reviewQueue.length : null,
      badgeColor: 'bg-primary-container text-on-primary-fixed font-bold'
    },
    { id: 'time-agent', label: 'Time Agent', icon: 'record_voice_over', highlight: true },
    { id: 'schedule', label: 'Progress Timeline', icon: 'timeline' },
    { id: 'delays-risks', label: 'Analytics', icon: 'analytics' },
    { id: 'historical-intelligence', label: 'Execution Knowledge', icon: 'history_edu' },
    { id: 'audit-trail', label: 'Audit Trail', icon: 'policy' }
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-inverse-surface z-40 flex flex-col border-r border-outline/10 shadow-xl">
      {/* Brand Header */}
      <div className="p-4 flex items-center gap-3 border-b border-white/10">
        <div className="w-9 h-9 bg-primary-container flex items-center justify-center font-mono-data font-bold text-on-primary-fixed shadow-md shrink-0">
          <span className="material-symbols-outlined text-[22px]">construction</span>
        </div>
        <div className="flex flex-col truncate">
          <span className="font-h3 text-lg text-primary-container tracking-tight font-bold leading-tight">
            SiteSync AI
          </span>
          <span className="font-mono-data text-[9px] text-tertiary-fixed tracking-wider uppercase truncate">
            Bridge Layer
          </span>
        </div>
      </div>

      {/* Role Context Indicator */}
      <div className="px-4 py-2 bg-black/40 border-b border-white/5 flex items-center justify-between">
        <span className="font-label-caps text-[10px] text-tertiary-fixed uppercase font-bold">
          Active Role:
        </span>
        <span className="font-mono-data text-[10px] font-bold text-primary-container bg-white/10 px-1.5 py-0.5">
          {currentRole === 'planner' ? 'Lead Planner' : 'Piping Head'}
        </span>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 py-2 flex flex-col gap-0.5 overflow-y-auto px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-3 py-2 text-xs transition-all text-left group ${
                isActive
                  ? 'bg-primary-container text-on-primary-fixed font-bold shadow-sm'
                  : item.highlight
                  ? 'text-primary-container hover:bg-white/10 font-semibold'
                  : 'text-surface-container hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <span className={`material-symbols-outlined text-[18px] shrink-0 ${isActive ? 'text-on-primary-fixed' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-body-md truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`font-mono-data text-[10px] px-1.5 py-0.2 rounded-none shrink-0 ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Branding */}
      <div className="p-3 border-t border-white/10 bg-black/40 flex flex-col gap-1 text-[10px] font-mono-data">
        <div className="flex items-center justify-between text-tertiary-fixed">
          <span>P6 EPPM XML</span>
          <span className="text-[#2E7D32] flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-ping"></span>
            CONNECTED
          </span>
        </div>
        <span className="text-tertiary-fixed-dim text-[9px] truncate">
          Primavera ↔ Site Bridge
        </span>
      </div>
    </aside>
  );
}
