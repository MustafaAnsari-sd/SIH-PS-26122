import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { extractEntitiesFromText, matchFieldItemToSchedule } from '../../utils/matchingEngine';

export default function SupervisorTimeAgent() {
  const {
    timeAgentMessages,
    submitTimeAgentUpdate,
    activities,
    setActiveTab,
    showToast
  } = useApp();

  const [inputPrompt, setInputPrompt] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [previewExtraction, setPreviewExtraction] = useState(null);
  const messagesEndRef = useRef(null);

  // Quick preset voice statements for instant site simulation
  const QUICK_PROMPTS = [
    {
      label: 'Piping Spool Complete',
      text: 'Piping team finished erection of 24 inch Line XX in Area A piperack today. Work started on 27 Aug. 8 pipefitters deployed, all bolts torqued.'
    },
    {
      label: 'Substation Delay Log',
      text: 'Electrical cable tray installation in Area B Substation is delayed 4 days. We are short 4 electricians from the subcontractor.'
    },
    {
      label: 'Pump Alignment Complete',
      text: 'Completed installation and laser alignment for centrifugal pump P-101 in Area B pump shelter today. Tolerance within 0.03mm.'
    },
    {
      label: 'Civil Foundation Cured',
      text: 'Foundation F-102 reboiler base concrete pour is finished and passed 28-day compression test with 35 MPa.'
    },
    {
      label: 'Transformer Glanding In-Prog',
      text: 'Electrical team started glanding and termination on Main Transformer TX-01 yesterday in Substation 03. Currently 40% complete.'
    }
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [timeAgentMessages]);

  // Live entity extraction preview as user types
  useEffect(() => {
    if (inputPrompt.trim().length > 15) {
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
        setInputPrompt("Piping team completed erection of 24 inch Line XX in Area A today. Started 27 Aug.");
      }
      showToast("Voice recording transcribed successfully!");
    } else {
      setIsRecording(true);
      setRecordingSeconds(0);

      // Check if browser has speech recognition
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

          recognition.onerror = () => {
            // Fallback to simulation
          };

          recognition.onend = () => {
            setIsRecording(false);
          };

          recognition.start();
        } catch (e) {
          // fallback
        }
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

  const handleQuickPromptClick = (text) => {
    setInputPrompt(text);
  };

  return (
    <div className="flex flex-col w-full gap-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md pb-md border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-3xl text-primary-container bg-inverse-surface p-1.5 shadow-sm">
              record_voice_over
            </span>
            <h1 className="font-h1 text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
              Supervisor Time Agent
            </h1>
          </div>
          <p className="font-body-lg text-sm text-on-surface-variant mt-1">
            Conversational & voice-driven field logging. Speak in natural site terms — AI translates and auto-links to L5/L6 master schedule nodes.
          </p>
        </div>
        <div className="flex items-center gap-xs font-mono-data text-xs bg-surface-container px-3 py-1.5 border border-outline-variant">
          <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse"></span>
          <span>SPEECH RECOGNITION READY</span>
        </div>
      </div>

      {/* Main Grid: Chat on Left, Real-time Entity Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg min-h-[560px]">
        {/* Chat Area (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-surface border border-outline-variant shadow-sm h-[600px]">
          {/* Top Bar */}
          <div className="p-md bg-inverse-surface text-white flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <div className="w-3 h-3 rounded-full bg-primary-container"></div>
              <span className="font-label-caps text-xs font-bold text-white tracking-wider">
                SITESYNC CONVERSATION STREAM
              </span>
            </div>
            <span className="font-mono-data text-[10px] text-tertiary-fixed">
              SUPERVISOR: DAVE MILLER (AREA LEAD)
            </span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-lg overflow-y-auto flex flex-col gap-md bg-surface-container-lowest">
            {timeAgentMessages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-sm max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-mono-data text-xs font-bold shadow-sm ${
                      isUser
                        ? 'bg-inverse-surface text-primary-container'
                        : 'bg-primary-container text-on-primary-fixed'
                    }`}
                  >
                    {isUser ? 'DM' : 'AI'}
                  </div>

                  <div
                    className={`p-md shadow-sm border ${
                      isUser
                        ? 'bg-surface-container text-on-surface border-outline-variant'
                        : 'bg-white text-on-surface border-primary/30'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-xs gap-md">
                      <span className="font-label-caps text-[10px] font-bold text-on-surface-variant">
                        {isUser ? 'Dave Miller (Supervisor)' : 'SiteSync Time Agent'}
                      </span>
                      <span className="font-mono-data text-[10px] text-tertiary">{msg.timestamp}</span>
                    </div>

                    <p className="font-body-md text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.text}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Chips */}
          <div className="p-sm bg-surface-container-low border-t border-surface-variant flex items-center gap-xs overflow-x-auto">
            <span className="font-label-caps text-[10px] text-tertiary font-bold shrink-0">QUICK SAMPLES:</span>
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickPromptClick(qp.text)}
                className="bg-surface hover:bg-primary-container/30 border border-outline-variant text-[11px] font-mono-data px-2 py-1 whitespace-nowrap text-on-surface transition-colors"
              >
                + {qp.label}
              </button>
            ))}
          </div>

          {/* Input Bar with Voice Button */}
          <form onSubmit={handleSend} className="p-md bg-surface border-t border-outline-variant flex items-center gap-sm">
            {/* Voice Mic Button */}
            <button
              type="button"
              onClick={toggleRecording}
              className={`p-3 transition-all flex items-center justify-center shrink-0 border ${
                isRecording
                  ? 'bg-error text-white animate-pulse border-error'
                  : 'bg-inverse-surface text-primary-container hover:bg-black border-outline-variant'
              }`}
              title={isRecording ? "Click to stop recording" : "Click to speak site update"}
            >
              <span className="material-symbols-outlined text-[24px]">
                {isRecording ? 'mic_off' : 'mic'}
              </span>
            </button>

            {isRecording && (
              <div className="flex items-center gap-2 px-3 py-1 bg-error-container text-on-error-container font-mono-data text-xs border border-error">
                <span className="w-2 h-2 rounded-full bg-error animate-ping"></span>
                <span>RECORDING ({recordingSeconds}s)...</span>
              </div>
            )}

            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder={isRecording ? "Listening to site supervisor audio..." : "Speak or type actual progress (e.g. 'Line 24-XX completed today in Area A')..."}
              className="flex-1 bg-surface-container-lowest border border-outline-variant p-2.5 text-sm font-body-sm text-on-surface focus:outline-none focus:border-primary"
            />

            <button
              type="submit"
              disabled={!inputPrompt.trim()}
              className="bg-primary-container text-on-primary-fixed px-lg py-2.5 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors disabled:opacity-50 flex items-center gap-1 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
              LOG UPDATE
            </button>
          </form>
        </div>

        {/* Right Column: Live Entity Extraction & Schedule Match Inspector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-md">
          {previewExtraction ? (
            <div className="bg-surface border-2 border-primary shadow-md p-lg flex flex-col gap-md animate-fade-in">
              <div className="flex items-center justify-between pb-sm border-b border-surface-variant">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary text-[22px]">psychology</span>
                  <h3 className="font-h3 text-lg text-on-surface font-bold">Live AI Extraction Inspector</h3>
                </div>
                <span className="bg-primary-container text-on-primary-fixed px-2 py-0.5 font-mono-data text-xs font-bold">
                  {previewExtraction.matchResult.confidence}% CONFIDENCE
                </span>
              </div>

              {/* Parsed Attributes */}
              <div className="grid grid-cols-2 gap-sm font-mono-data text-xs">
                <div className="p-2 bg-surface-container-low border border-outline-variant">
                  <span className="text-tertiary block text-[10px] font-label-caps">DISCIPLINE</span>
                  <span className="font-bold text-on-surface">{previewExtraction.extracted.discipline}</span>
                </div>
                <div className="p-2 bg-surface-container-low border border-outline-variant">
                  <span className="text-tertiary block text-[10px] font-label-caps">EVENT TYPE</span>
                  <span className="font-bold text-[#2E7D32]">{previewExtraction.extracted.eventType}</span>
                </div>
                <div className="p-2 bg-surface-container-low border border-outline-variant">
                  <span className="text-tertiary block text-[10px] font-label-caps">ACTUAL START</span>
                  <span className="font-bold text-on-surface">{previewExtraction.extracted.actualStart || "2026-08-28"}</span>
                </div>
                <div className="p-2 bg-surface-container-low border border-outline-variant">
                  <span className="text-tertiary block text-[10px] font-label-caps">ACTUAL FINISH</span>
                  <span className="font-bold text-primary">{previewExtraction.extracted.actualFinish || "Ongoing"}</span>
                </div>
                <div className="p-2 bg-surface-container-low border border-outline-variant col-span-2">
                  <span className="text-tertiary block text-[10px] font-label-caps">MATCHED WBS NODE</span>
                  <span className="font-bold text-on-surface text-sm">
                    {previewExtraction.matchResult.topMatch.code} — {previewExtraction.matchResult.topMatch.name}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between font-label-caps text-xs text-on-surface-variant mb-1">
                  <span>Assessed Progress</span>
                  <span className="font-mono-data font-bold text-on-surface">{previewExtraction.extracted.progress}%</span>
                </div>
                <div className="w-full h-2.5 bg-surface-variant overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${previewExtraction.extracted.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Reasoning */}
              <div className="p-sm bg-surface-container text-xs font-body-sm border border-outline-variant text-on-surface-variant">
                <span className="font-bold text-on-surface block mb-1">AI Reasoning:</span>
                {previewExtraction.matchResult.reasons.join(". ")}
              </div>

              {/* Submit Trigger */}
              <button
                onClick={handleSend}
                className="w-full bg-primary-container text-on-primary-fixed py-2.5 font-label-caps text-xs font-bold hover:bg-primary-fixed transition-colors shadow-sm flex items-center justify-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">done_all</span>
                CONFIRM & SYNC WITH SCHEDULE
              </button>
            </div>
          ) : (
            <div className="bg-surface border border-outline-variant p-lg flex flex-col items-center justify-center text-center h-full min-h-[300px] shadow-sm">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-md">
                <span className="material-symbols-outlined text-[32px] text-tertiary">mic_none</span>
              </div>
              <h4 className="font-h3 text-lg font-bold text-on-surface mb-xs">Live NLP Entity Extractor</h4>
              <p className="font-body-md text-xs text-on-surface-variant max-w-xs mb-md">
                Type or speak an update. The agent will parse discipline terms, calculate actual duration, and test WBS match in real-time.
              </p>
              <div className="p-sm bg-surface-container text-left text-xs font-mono-data text-on-surface-variant w-full border border-outline-variant/40">
                <span className="font-bold text-primary block mb-1">Supported Site Terminology:</span>
                • "spool erected" → Erect Line (L6)<br />
                • "poured / cured" → Foundation Concrete Pour (L6)<br />
                • "tray pulled" → Cable Tray Installation (L6)<br />
                • "pump aligned" → Rotating Equipment Alignment (L6)
              </div>
            </div>
          )}

          {/* Supervisor Quick Metrics */}
          <div className="bg-surface-container p-md border border-outline-variant flex justify-around text-center">
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block">LOGGED TODAY</span>
              <span className="font-mono-data text-xl font-bold text-on-surface">8 Updates</span>
            </div>
            <div className="w-px h-8 bg-surface-variant"></div>
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block">AUTO-MERGED</span>
              <span className="font-mono-data text-xl font-bold text-[#2E7D32]">6</span>
            </div>
            <div className="w-px h-8 bg-surface-variant"></div>
            <div>
              <span className="font-label-caps text-[10px] text-tertiary block">IN REVIEW</span>
              <span className="font-mono-data text-xl font-bold text-[#F57F17]">2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
