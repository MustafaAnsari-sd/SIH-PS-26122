import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, reviewQueue, currentRole } = useApp();

  const navItems = [
    { id: 'overview', label: 'Project Overview', icon: 'dashboard', category: 'Core' },
    { id: 'data-ingestion', label: 'Data Intake', icon: 'upload_file', category: 'Field Capture', roleBadge: 'Piping Head' },
    { id: 'progress-intelligence', label: 'AI Extraction', icon: 'document_scanner', category: 'Field Capture' },
    { id: 'ai-activity-matching', label: 'Schedule Mapping', icon: 'join_inner', category: 'AI Linking' },
    {
      id: 'review-queue',
      label: 'Review Queue',
      icon: 'assignment_turned_in',
      category: 'AI Linking',
      badge: reviewQueue.length > 0 ? reviewQueue.length : null,
      badgeColor: 'bg-primary-container text-on-primary-fixed',
      roleBadge: 'Planner'
    },
    { id: 'time-agent', label: 'Time Agent', icon: 'record_voice_over', category: 'Field Capture', highlight: true },
    { id: 'schedule', label: 'Progress Timeline', icon: 'timeline', category: 'Master Schedule' },
    { id: 'delays-risks', label: 'Analytics', icon: 'analytics', category: 'Intelligence' },
    { id: 'historical-intelligence', label: 'Execution Knowledge', icon: 'history_edu', category: 'Intelligence' },
    { id: 'audit-trail', label: 'Audit Trail', icon: 'policy', category: 'Governance' }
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
            Planning-to-Execution Bridge
          </span>
        </div>
      </div>

      {/* Role Context Pill */}
      <div className="px-lg py-2.5 bg-black/30 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-container"></span>
          <span className="font-label-caps text-[10px] text-tertiary-fixed font-bold uppercase">
            Active Role:
          </span>
        </div>
        <span className="font-mono-data text-[11px] font-bold text-primary-container">
          {currentRole === 'planner' ? 'Lead Planner' : 'Piping Supervisor'}
        </span>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 py-sm flex flex-col gap-xs overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center justify-between px-lg py-2.5 transition-all text-left group ${
                isActive
                  ? 'bg-primary-container text-on-primary-fixed border-l-4 border-primary font-bold shadow-sm'
                  : item.highlight
                  ? 'text-primary-container hover:bg-white/10 border-l-4 border-transparent font-semibold'
                  : 'text-surface-container hover:bg-white/5 border-l-4 border-transparent'
              }`}
            >
              <div className="flex items-center gap-md truncate">
                <span className={`material-symbols-outlined text-[20px] shrink-0 ${isActive ? 'text-on-primary-fixed' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-body-md text-sm truncate">{item.label}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {item.badge && (
                  <span className={`font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded-none ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Info & Engine Tag */}
      <div className="p-md border-t border-white/10 bg-black/30 flex flex-col gap-1.5">
        <div className="flex items-center justify-between font-mono-data text-[10px] text-tertiary-fixed">
          <span>BRIDGE: P6 ↔ FIELD</span>
          <span className="text-[#2E7D32] flex items-center gap-1 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-ping"></span>
            SYNC LIVE
          </span>
        </div>
        <span className="font-mono-data text-[9px] text-tertiary-fixed-dim leading-tight">
          Intelligent Data Capture & Schedule-Linking Layer
        </span>
      </div>
    </aside>
  );
}
