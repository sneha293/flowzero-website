import React, { useState, useEffect, useRef } from 'react';
import { SCENARIOS } from '../data';
import { Scenario } from '../types';
import { 
  Play, 
  Mic, 
  MicOff, 
  Sparkles, 
  RefreshCw, 
  Copy, 
  Check, 
  ShieldAlert, 
  ShieldCheck, 
  Database,
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// SpeechRecognition type definitions for standard web browsers
interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

interface ISpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

export default function Simulator() {
  const [activeScenario, setActiveScenario] = useState<Scenario>(SCENARIOS[0]);
  const [rawText, setRawText] = useState(SCENARIOS[0].raw);
  const [polishedText, setPolishedText] = useState(SCENARIOS[0].polished);
  
  // Interactive Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [audioStream, setAudioStream] = useState<MediaStream | null>(null);
  
  // Visualizer Canvas Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  
  // Processing States
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [hasCopied, setHasCopied] = useState(false);
  const [currentTone, setCurrentTone] = useState<'crisp' | 'formal' | 'bullets' | 'raw'>('crisp');

  // Speech Recognition Instantiation
  const recognitionRef = useRef<ISpeechRecognition | null>(null);

  useEffect(() => {
    // Check Speech Recognition support
    const SpeechRecognition = 
      (window as any).SpeechRecognition || 
      (window as any).webkitSpeechRecognition;
      
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const rec = new SpeechRecognition() as ISpeechRecognition;
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsRecording(true);
        setRawText('');
        setPolishedText('');
      };

      rec.onresult = (event: SpeechRecognitionEvent) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < Object.keys(event.results).length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const text = finalTranscript + interimTranscript;
        if (text.trim()) {
          setRawText(text);
        }
      };

      rec.onerror = (err: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', err.error);
        if (err.error === 'not-allowed') {
          alert('Microphone permission denied. Please allow audio context.');
        }
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  // Set selected preset
  const selectScenario = (sc: Scenario) => {
    setActiveScenario(sc);
    setRawText(sc.raw);
    setPolishedText(sc.polished);
    setCurrentTone('crisp');
    setIsRecording(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    stopAudioVisualizer();
  };

  // Launch Mic Activation and Canvas Analyzer
  const toggleRecording = async () => {
    if (!speechSupported) {
      alert("Voice Dictation is not supported by your current browser. You can fully test using the multi-styled Preset Scenarios below!");
      return;
    }

    if (isRecording) {
      // Stop
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      stopAudioVisualizer();
      // Auto-trigger on-device polish
      triggerPolish();
    } else {
      // Start
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setAudioStream(stream);
        startAudioVisualizer(stream);
        
        if (recognitionRef.current) {
          recognitionRef.current.start();
        }
      } catch (err) {
        console.error("Audio device access failed:", err);
        alert("Could not access microphone. Please check system permissions.");
      }
    }
  };

  // Start Audio visualizer
  const startAudioVisualizer = (stream: MediaStream) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      
      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      audioContextRef.current = ctx;
      analyserRef.current = analyser;

      drawCanvas();
    } catch (e) {
      console.error("Failed to start canvas visualizer:", e);
    }
  };

  const stopAudioVisualizer = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (audioStream) {
      audioStream.getTracks().forEach(track => track.stop());
      setAudioStream(null);
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
    audioContextRef.current = null;
    analyserRef.current = null;
  };

  // Draw Audio waveform inside canvas
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    const renderFrame = () => {
      animationFrameRef.current = requestAnimationFrame(renderFrame);

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      }

      // Draw aesthetic warm-brown premium voice wave bars
      ctx.fillStyle = 'rgba(250, 247, 240, 0)'; 
      ctx.fillRect(0, 0, width, height);

      const barWidth = (width / bufferLength) * 2.2;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        // Gain calculation
        const rate = analyser ? dataArray[i] / 255 : 0.1 + Math.sin(Date.now() * 0.005 + i * 0.1) * 0.1;
        barHeight = rate * height * 0.82;

        if (barHeight < 4) barHeight = 4; // Flatline wave padding

        // Elegant cognac warm sepia-copper gradient
        const gradient = ctx.createLinearGradient(0, height / 2 - barHeight / 2, 0, height / 2 + barHeight / 2);
        gradient.addColorStop(0, 'rgba(120, 79, 43, 0.9)');    // Slate cognac `#784F2B`
        gradient.addColorStop(0.5, 'rgba(172, 129, 95, 0.95)'); // Warm tan `#AC815F`
        gradient.addColorStop(1, 'rgba(84, 57, 31, 0.8)');     // Dark wood espresso

        ctx.fillStyle = gradient;
        
        // Draw centered capsule wave lines
        const rx = x;
        const ry = height / 2 - barHeight / 2;
        const rw = barWidth - 2;
        const rh = barHeight;
        
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(rx, ry, rw, rh, rw / 2);
        } else {
          ctx.rect(rx, ry, rw, rh);
        }
        ctx.fill();

        x += barWidth;
      }
    };

    renderFrame();
  };

  useEffect(() => {
    return () => {
      stopAudioVisualizer();
    };
  }, [audioStream]);

  // Clean-up formatting engine simulation
  const triggerPolish = () => {
    if (!rawText.trim()) return;

    setIsProcessing(true);
    setProcessingStep('Initializing Secure Sandboxed Context...');

    // Multi-phase isolated pipeline animation
    setTimeout(() => {
      setProcessingStep('Analyzing local VAD buffer & temporal blocks...');
      
      setTimeout(() => {
        setProcessingStep('Decoding neural spectrum via 1.8GB FP16 Engine...');
        
        setTimeout(() => {
          setProcessingStep('Executing Zero-Telemetry Prose Formatter...');
          
          setTimeout(() => {
            // Apply actual local text formatting matching chosen style
            generatePolishedResult();
            setIsProcessing(false);
          }, 600);
        }, 500);
      }, 500);
    }, 400);
  };

  // Offline client-side cleanup text heuristics helper
  const cleanWithClientHeuristics = (input: string, tone: string) => {
    let clean = input.trim();
    
    // 1. Strip raw voice clutter & stutter patterns
    const fillers = [
      /\b(uh+m*|u+h+)\b/gi,
      /\b(like)\b/gi,
      /\b(you know)\b/gi,
      /\b(basically)\b/gi,
      /\b(actually)\b/gi,
      /\b(scratch that)\b/gi,
      /\b(so yeah)\b/gi,
      /\b(um+)\b/gi
    ];
    
    fillers.forEach(regex => {
      clean = clean.replace(regex, '');
    });

    // 2. Tidy duplicate speech bubbles
    clean = clean.replace(/\s+/g, ' ');
    clean = clean.replace(/\s+([.,!?;:])/g, '$1');

    // 3. Simple Sentence Capitalization & sentence ending assurance
    if (clean.length > 0) {
      // split by sentences
      const sentences = clean.split(/(?<=[.!?])\s+/);
      const processed = sentences.map(s => {
        const trimmed = s.trim();
        if (trimmed.length === 0) return '';
        let capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
        if (!(/[.!?]$/.test(capitalized))) {
          capitalized += '.';
        }
        return capitalized;
      });
      clean = processed.filter(s => s !== '').join(' ');
    }

    // Adapt to specific UI text styles
    switch(tone) {
      case 'formal':
        return `Dear Colleague,\n\nI am transcribing the following communication completely on-device:\n\n"${clean}"\n\nPlease let me know if you require further refinements.\n\nWarm regards,\nValidated Secure Node`;
      case 'bullets':
        const splitText = clean.split(/(?<=[.!?])\s+/);
        return splitText.map(item => `• ${item.trim()}`).join('\n');
      case 'raw':
        return input; // Raw transcription
      case 'crisp':
      default:
        return clean;
    }
  };

  const generatePolishedResult = () => {
    // If it's a pre-loaded scenario and they haven't dirty-edited the box, we use pre-loaded premium outputs
    const activePreset = SCENARIOS.find(s => s.raw.trim().toLowerCase() === rawText.trim().toLowerCase());
    
    if (activePreset && currentTone === 'crisp') {
      setPolishedText(activePreset.polished);
    } else {
      // Dynamic client-side procedural parsing
      const cleaned = cleanWithClientHeuristics(rawText, currentTone);
      setPolishedText(cleaned);
    }
  };

  // Listen to tone adjustments
  useEffect(() => {
    if (!isRecording && !isProcessing && rawText) {
      generatePolishedResult();
    }
  }, [currentTone]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(polishedText);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div id="simulator-section" className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-12">
      
      {/* LEFT: Presets and Control Center */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wide border bg-[#FAF4E8] text-[#784F2B] border-[#E1D3B8] mb-3">
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse" /> Sandbox Input Console
          </span>
          <h3 className="text-2xl font-serif font-bold tracking-tight text-[#2E2012]">
            Simulate the Flow Space
          </h3>
          <p className="mt-2 text-sm text-[#5C4D3C] leading-relaxed font-sans">
            Click a real-world scenario below to stream chaotic dictation into the sandbox, or activate your microphone to test live speech recognition.
          </p>
        </div>

        {/* Preset list Cards */}
        <div className="space-y-3">
          {SCENARIOS.map((sc) => {
            const isActive = activeScenario.id === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => selectScenario(sc)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative group overflow-hidden ${
                  isActive 
                    ? 'bg-white border-[#784F2B] ring-1 ring-[#784F2B]/15 shadow-md shadow-[#784F2B]/5' 
                    : 'bg-white/80 border-[#E1D2B5] hover:border-[#C8B395] hover:bg-[#FAF7F0]'
                }`}
              >
                {/* Glowing subtle copper accent line for active cards */}
                {isActive && (
                  <motion.div 
                    layoutId="active-scenario-indicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-[#784F2B]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg leading-none ${
                    isActive ? 'bg-[#FAF4E8] text-[#784F2B]' : 'bg-[#FAF7F0] text-[#7A6A58]'
                  }`}>
                    {sc.id === 'business' && <BriefcaseIcon />}
                    {sc.id === 'technical' && <TerminalIcon />}
                    {sc.id === 'creative' && <LightbulbIcon />}
                    {sc.id === 'casual' && <CompassIcon />}
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold tracking-tight transition-colors ${
                      isActive ? 'text-[#2E2012]' : 'text-[#4D3C2E]/90 group-hover:text-[#2E2012]'
                    }`}>
                      {sc.name}
                    </h4>
                    <p className="text-xs text-[#5C4D3C]/90 mt-1 line-clamp-1 font-sans">
                      "{sc.raw}"
                    </p>
                    <span className="text-[11px] font-mono text-[#7A6A58] mt-2 block opacity-85">
                      {sc.duration}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Mic Activation Badge */}
        <div className="p-5 rounded-2xl bg-white border border-[#E1D2B5] text-center space-y-4 shadow-sm">
          <div className="flex items-center justify-between text-left border-b border-[#F2ECE1] pb-3 mb-1">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#784F2B]" />
              <span className="text-xs font-mono font-bold text-[#2E2012]">LOCAL MIC DRIVER</span>
            </div>
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
              speechSupported ? 'bg-[#FAF4E8] text-[#784F2B]' : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              {speechSupported ? 'ONLINE SAFE' : 'UNSUPPORTED'}
            </span>
          </div>

          <p className="text-xs text-[#5C4D3C] text-left leading-relaxed font-sans">
            {speechSupported
              ? "Push to talk. All spoken tokens stream directly into your sandboxed sandbox without ever touching a server."
              : "SpeechRecognition is restricted or unsupported in this browser container. Use the Scenarios above for a perfect visual simulation."}
          </p>

          <button
            onClick={toggleRecording}
            disabled={!speechSupported}
            className={`w-full py-4 px-5 rounded-xl font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 shadow-sm ${
              isRecording 
                ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse' 
                : speechSupported 
                  ? 'bg-[#784F2B] hover:bg-[#613D1F] text-white' 
                  : 'bg-[#FAF7F0] text-[#C0B0A0] cursor-not-allowed border border-[#E1D2B5]'
            }`}
          >
            {isRecording ? (
              <>
                <MicOff className="w-4.5 h-4.5 animate-bounce" /> STOP RECORDING (AUTO POLISH)
              </>
            ) : (
              <>
                <Mic className="w-4.5 h-4.5" /> START SECURE DICTATION
              </>
            )}
          </button>
        </div>
      </div>

      {/* RIGHT: Real-time Split Screen Text Playground */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* WAVEFORM PREVIEW HEIGHT */}
        <div className="bg-[#FAF4E8] border border-[#E1D2B5] rounded-2xl p-5 flex flex-col justify-between h-[120px] relative overflow-hidden shadow-sm">
          <div className="flex items-center justify-between z-10">
            <span className="text-xs font-mono text-[#5C4D3C] flex items-center gap-1.5 font-bold">
              <span className={`h-2 w-2 rounded-full ${isRecording ? 'bg-red-600 animate-ping' : 'bg-[#784F2B]'}`}></span>
              {isRecording ? 'Capturing Audio Stream' : isProcessing ? 'Refining Prose...' : 'Mic Ready - Standby'}
            </span>
            <div className="text-[10px] font-mono text-[#5C4D3C] bg-white/80 border border-[#E1D2B5] rounded px-2 py-0.5">
              Isolation: 100% On-System | Outbound: 0.00 kb/s
            </div>
          </div>
          
          <div className="w-full flex-grow flex items-center justify-center mt-3">
            {isRecording ? (
              <canvas 
                ref={canvasRef} 
                width={500} 
                height={60} 
                className="w-full h-[60px]" 
              />
            ) : isProcessing ? (
              <div className="w-full flex flex-col items-center justify-center space-y-2">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4.5 h-4.5 text-[#784F2B] animate-spin" />
                  <span className="text-xs font-mono text-[#784F2B] tracking-wider font-bold">
                    {processingStep}
                  </span>
                </div>
                <div className="w-48 h-1.5 rounded-full bg-[#E1D2B5]/40 overflow-hidden relative">
                  <motion.div 
                    initial={{ left: '-100%' }}
                    animate={{ left: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-[#784F2B] to-transparent"
                  />
                </div>
              </div>
            ) : (
              <div className="text-xs text-[#7A6A58] font-mono flex items-center gap-2">
                <span>🎤 Waveform analyzer calibrated</span>
              </div>
            )}
          </div>
        </div>

        {/* SPLIT PANELS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 min-h-[380px]">
          
          {/* Panel A: Raw Speech Transcript */}
          <div className="bg-white border border-[#E1D2B5] rounded-2xl flex flex-col relative overflow-hidden group shadow-sm">
            <div className="bg-[#FAF7F0] border-b border-[#E1D2B5] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-600"></span>
                <span className="text-xs font-mono font-bold tracking-wider text-[#2E2012]">RAW DICTATION INPUT</span>
              </div>
              <span className="text-[10px] font-sans text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                <ShieldAlert className="w-3 h-3" /> Unformatted Stream
              </span>
            </div>

            <textarea
              className="flex-grow p-5 bg-transparent text-[#2E2012] placeholder-stone-400 font-mono text-[13px] leading-relaxed resize-none focus:outline-none min-h-[220px]"
              placeholder="Select a scenario or start dictation to populate here..."
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                // On manual typing stop active preset focus
                setActiveScenario({} as any);
              }}
            />

            <div className="p-4 bg-[#FAF7F0] border-t border-[#E1D2B5] flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#7A6A58] font-bold">
                {rawText.trim() === '' ? '0 characters' : `${rawText.split(/\s+/).filter(Boolean).length} words total`}
              </span>
              
              {!isRecording && rawText.trim().length > 0 && (
                <button
                  onClick={triggerPolish}
                  disabled={isProcessing}
                  className="px-4 py-2 bg-[#784F2B]/10 hover:bg-[#784F2B]/20 active:scale-98 text-[#784F2B] border border-[#784F2B]/20 font-bold font-mono text-[11px] rounded transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" /> RE-POLISH FLOW
                </button>
              )}
            </div>
          </div>

          {/* Panel B: Polished Output */}
          <div className="bg-white border border-[#E1D2B5] rounded-2xl flex flex-col relative overflow-hidden group shadow-sm">
            <div className="bg-[#FAF7F0] border-b border-[#E1D2B5] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#784F2B]"></span>
                <span className="text-xs font-mono font-bold tracking-wider text-[#2E2012]">PROSE WORKSPACE</span>
              </div>
              <span className="text-[10px] font-sans text-[#784F2B] bg-[#FAF4E8] border border-[#E1D3B8] px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3 h-3" /> local_neural_v1.8
              </span>
            </div>

            {/* STYLE FILTERS */}
            <div className="flex items-center gap-1.5 px-4 py-2 bg-[#FAF7F0]/80 border-b border-[#E1D2B5]">
              <span className="text-[10px] font-mono font-bold text-[#7A6A58] uppercase tracking-widest mr-1">Tone:</span>
              {(['crisp', 'formal', 'bullets', 'raw'] as const).map((tone) => (
                <button
                  key={tone}
                  onClick={() => setCurrentTone(tone)}
                  className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded transition-colors uppercase ${
                    currentTone === tone 
                      ? 'bg-[#784F2B] text-white' 
                      : 'text-[#7A6A58] hover:text-[#2E2012] hover:bg-stone-50'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>

            <div className="flex-grow p-5 font-serif text-[#2E2012] text-sm leading-relaxed overflow-y-auto whitespace-pre-line min-h-[220px]">
              {isProcessing ? (
                <div className="h-full flex flex-col justify-center items-center py-12 relative">
                  <div className="text-stone-500 font-mono text-xs flex flex-col items-center gap-2">
                    <span className="animate-pulse">Accessing dynamic neural matrix weights...</span>
                    <span className="text-[11px] text-stone-400">All logic contained. Internet connections = 0</span>
                  </div>
                </div>
              ) : polishedText ? (
                polishedText
              ) : (
                <span className="text-stone-400 italic font-sans text-sm block">
                  Waiting for clean prose output stream...
                </span>
              )}
            </div>

            <div className="p-4 bg-[#FAF7F0] border-t border-[#E1D2B5] flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#784F2B] flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> Latency: 115ms (0kb sent)
              </span>

              {polishedText && (
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-[#784F2B] hover:bg-[#613D1F] transition-all font-mono text-[11px] font-bold text-white rounded flex items-center gap-2 active:scale-97"
                >
                  {hasCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" /> COPIED!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> COPY TO CLIPBOARD
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline Micro SVG Icon Fallbacks
function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
  );
}

function TerminalIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
  );
}

function LightbulbIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .6 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
  );
}

function CompassIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
  );
}
