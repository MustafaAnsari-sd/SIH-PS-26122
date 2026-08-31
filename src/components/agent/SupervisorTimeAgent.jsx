import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { extractEntitiesFromText, matchFieldItemToSchedule } from '../../utils/matchingEngine';

export default function SupervisorTimeAgent() {
  const {
    timeAgentMessages,
    submitTimeAgentUpdate,
    confirmTimeAgentSubmission,
    activities,
    setActiveTab,
    showToast
  } = useApp();

  const [inputPrompt, setInputPrompt] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [previewExtraction, setPreviewExtraction] = useState(null);
  const messagesEndRef = useRef(null);

  // Quick preset voice statements matching prompt
  const QUICK_PROMPTS = [
    {
      label: '24" Spool Finished Today (Hackathon Scenario)',
      text: '24 inch XX spool erection finished today. Welding started yesterday. Crane was unavailable in the morning.'
    },
    {
      label: 'Switchgear Termination Complete',
      text: 'Cable termination on Main Switchgear Incomer completed today with 4 certified jointers.'
    },
    {
      label: 'Substation Manpower Delay',
      text: 'MV cable pulling in Substation 02 is delayed 4 days. Subcontractor is short 4 electricians.'
    },
    {
      label: 'Reboiler Foundation Cured',
      text: 'Foundation F-102 reboiler equipment base formwork and pour finished on 16 Aug and cured at 35 MPa.'
    }
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [timeAgentMessages]);

  // Live entity extraction preview as user types
  useEffect(() => {
    if (inputPrompt.trim().length > 10) {
      const extracted = extractEntitiesFromText(inputPrompt);
      const matchResult = matchFieldItemToSchedule(extracted, activities);
      setPreviewExtraction({ extracted, matchResult });
    } else {
      setPreviewExtraction(null);
    }
  }, [inputPrompt, activities]);

  // Web Speech API / Voice Recording simulation
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      if (!inputPrompt) {
        setInputPrompt("24 inch XX spool erection finished today. Welding started yesterday.");
      }
      showToast("Voice recording transcribed successfully!");
    } else {
      setIsRecording(true);
      setRecordingSeconds(0);

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.continuous = false;
          recognition.interimResults = true;
          recognition.lang = 'en-US';

          recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
              .map((res) => res[0].transcript)
              .join('');
            setInputPrompt(transcript);
          };

          recognition.onerror = () => {};
          recognition.onend = () => {
            setIsRecording(false);
          };

          recognition.start();
        } catch (e) {}
      }
    }
  };

  useEffect(() => {
    let interval = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputPrompt.trim()) return;
    submitTimeAgentUpdate(inputPrompt);
    setInputPrompt("");
    setPreviewExtraction(null);
  };

  return (
    <div className="flex flex-col w-full gap-xl pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md pb-xs border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">record_voice_over</span>
            <h1 className="font-h1 text-2xl md:text-3xl text-on-surface font-bold tracking-tight">
              Time Agent
            </h1>
          </div>
          <p className="font-body-md text-xs md:text-sm text-on-surface-variant mt-0.5">
            Log execution progress naturally. AI converts your update into structured schedule events.
          </p>
        </div>

        <div className="flex items-center gap-xs font-mono-data text-xs bg-surface px-3 py-1.5 border border-outline-variant">
          <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse"></span>
          <span>VOICE RECOGNITION ACTIVE</span>
        </div>
      </div>

      {/* Main Grid: Chat Stream on Left, Live Semantic Entity Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg min-h-[580px]">
        {/* Chat Area (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-surface border border-outline-variant shadow-sm h-[600px]">
          {/* Top Stream Bar */}
          <div className="p-md bg-inverse-surface text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-primary-container animate-ping"></div>
              <span className="font-label-caps text-xs font-bold text-white tracking-wider">
                SITESYNC CONVERSATION STREAM
              </span>
            </div>
            <span className="font-mono-data text-[10px] text-tertiary-fixed">
              PIPING SUPERVISOR SESSION
            </span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-md flex flex-col gap-md bg-surface-container-lowest">
            {timeAgentMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-sm max-w-[90%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                >
                  <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 text-xs font-mono-data font-bold ${
                    isUser ? 'bg-inverse-surface text-primary-container' : 'bg-primary-container text-on-primary-fixed'
                  }`}>
                    {isUser ? 'ME' : 'AI'}
                  </div>

                  <div className={`p-md flex flex-col gap-1 border shadow-sm ${
                    isUser
                      ? 'bg-inverse-surface text-white border-inverse-surface'
                      : 'bg-surface text-on-surface border-outline-variant/60'
                  }`}>
                    <div className="flex items-center justify-between text-[10px] font-mono-data opacity-70 mb-1">
                      <span>{isUser ? 'Supervisor Audio Log' : 'SiteSync Engine'}</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <p className="font-body-md text-xs sm:text-sm whitespace-pre-line leading-relaxed font-medium">
                      {msg.text}
                    </p>

                    {/* Interactive Action Buttons if AI confirmation prompt */}
                    {msg.canConfirm && (
                      <div className="mt-md pt-sm border-t border-outline-variant/40 flex flex-wrap gap-xs">
                        <button
                          onClick={() => confirmTimeAgentSubmission(msg.pendingText)}
                          className="bg-primary text-on-primary font-label-caps text-xs px-md py-1.5 font-bold hover:bg-black transition-colors flex items-center gap-1 shadow-sm"
                        >
                          <span className="material-symbols-outlined text-[16px]">check</span>
                          Confirm &amp; Submit
                        </button>
                        <button
                          onClick={() => {
                            setInputPrompt("24 inch XX spool erection finished today. Welding started yesterday.");
                            showToast("Edit mode active in prompt box");
                          }}
                          className="bg-surface border border-outline-variant font-label-caps text-xs px-md py-1.5 font-bold hover:bg-surface-variant transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => showToast("Update cancelled", "info")}
                          className="bg-surface-container font-label-caps text-xs px-md py-1.5 font-bold text-secondary hover:bg-surface-variant transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Strip */}
          <div className="p-2 bg-surface-container border-t border-outline-variant/40 flex flex-wrap items-center gap-1">
            <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase pl-1">PRESET UPDATES:</span>
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => setInputPrompt(qp.text)}
                className="bg-surface hover:bg-primary-container/30 text-on-surface px-2 py-1 text-[11px] font-mono-data border border-outline-variant/40 transition-colors truncate max-w-[280px]"
                title={qp.text}
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input Box & Mic Action Bar */}
          <form onSubmit={handleSend} className="p-md bg-surface border-t border-outline-variant flex items-center gap-sm">
            <button
              type="button"
              onClick={toggleRecording}
              className={`w-10 h-10 flex items-center justify-center shrink-0 transition-all border ${
                isRecording
                  ? 'bg-error text-white animate-pulse border-error'
                  : 'bg-surface-container text-primary hover:bg-primary hover:text-white border-outline-variant'
              }`}
              title={isRecording ? 'Click to stop recording' : 'Click to speak'}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isRecording ? 'mic_off' : 'mic'}
              </span>
            </button>

            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="e.g. '24 inch XX spool erection finished today. Welding started yesterday.'"
              className="flex-1 bg-surface-container-low border border-outline-variant p-2.5 font-body-sm text-xs text-on-surface focus:outline-none focus:border-primary font-medium"
            />

            <button
              type="submit"
              disabled={!inputPrompt.trim()}
              className="bg-primary-container text-on-primary-fixed px-lg py-2.5 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors disabled:opacity-40 flex items-center gap-1 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
              <span>LOG UPDATE</span>
            </button>
          </form>
        </div>

        {/* Right: Live Extraction & Semantic Matching Inspector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-surface border border-outline-variant shadow-sm p-lg justify-between h-[600px] overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-xs border-b border-surface-variant mb-md">
              <h3 className="font-h3 text-base text-on-surface font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
                Real-Time NLP &amp; Matching Inspector
              </h3>
              <span className="font-mono-data text-[10px] text-tertiary">LIVE COGNITION</span>
            </div>

            {previewExtraction ? (
              <div className="flex flex-col gap-md animate-fade-in">
                <div className="p-3 bg-surface-container-low border border-outline-variant flex flex-col gap-1 text-xs font-mono-data">
                  <span className="text-tertiary uppercase font-bold text-[10px]">Detected Discipline:</span>
                  <span className="font-bold text-on-surface text-sm">{previewExtraction.extracted.discipline}</span>
                </div>

                <div className="p-3 bg-surface-container border-l-4 border-l-primary border-t border-r border-b border-outline-variant/40 flex flex-col gap-1 text-xs font-mono-data">
                  <span className="text-tertiary uppercase font-bold text-[10px]">Top Schedule Match:</span>
                  <span className="font-bold text-primary text-sm">
                    {previewExtraction.matchResult.topMatch?.code} — {previewExtraction.matchResult.topMatch?.name}
                  </span>
                  <span className="font-bold text-[#2E7D32]">
                    Confidence: {previewExtraction.matchResult.confidence}%
                  </span>
                </div>

                <div className="p-3 bg-surface-container-low border border-outline-variant flex flex-col gap-1 text-xs">
                  <span className="font-label-caps text-[10px] text-tertiary font-bold uppercase">Extracted Dates:</span>
                  <div className="grid grid-cols-2 gap-2 font-mono-data">
                    <div>
                      <span className="text-tertiary text-[10px] block">START:</span>
                      <span className="font-bold">{previewExtraction.extracted.actualStart || '2026-08-15'}</span>
                    </div>
                    <div>
                      <span className="text-tertiary text-[10px] block">FINISH:</span>
                      <span className="font-bold">{previewExtraction.extracted.actualFinish || '2026-08-16'}</span>
                    </div>
                  </div>
                </div>

                {previewExtraction.extracted.delayReason && (
                  <div className="p-3 bg-error-container/30 border border-error/30 flex flex-col gap-1 text-xs">
                    <span className="font-label-caps text-[10px] text-error font-bold uppercase">Detected Delay Blocker:</span>
                    <span className="font-body-md font-bold text-on-error-container">
                      {previewExtraction.extracted.delayReason}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-lg text-center flex flex-col items-center justify-center gap-sm h-64 text-tertiary">
                <span className="material-symbols-outlined text-4xl opacity-40">mic_none</span>
                <p className="font-body-md text-xs max-w-xs">
                  Speak or type into the Time Agent. The real-time NLP engine parses milestones, dates, and schedule matches as you talk.
                </p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-xs font-mono-data">
            <span className="text-tertiary">Direct Master Sync</span>
            <button
              onClick={() => setActiveTab('schedule')}
              className="text-primary font-bold hover:underline"
            >
              VIEW MASTER TIMELINE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
