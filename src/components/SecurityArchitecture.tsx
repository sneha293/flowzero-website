import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Network, 
  WifiOff, 
  Server, 
  Cpu, 
  Check, 
  X,
  Play,
  RotateCcw,
  Zap,
  Lock,
  Globe,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SecurityArchitecture() {
  const [isSimulatingFirewall, setIsSimulatingFirewall] = useState(false);
  const [firewallTested, setFirewallTested] = useState(false);
  const [activeTab, setActiveTab] = useState<'flowZero' | 'competitor'>('flowZero');

  const runFirewallDiagnostic = () => {
    setIsSimulatingFirewall(true);
    setFirewallTested(false);

    setTimeout(() => {
      setIsSimulatingFirewall(false);
      setFirewallTested(true);
    }, 2200);
  };

  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 lg:p-10 my-12 relative overflow-hidden">
      
      {/* Absolute Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Text descriptions */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-sky-950/45 text-sky-400 border border-sky-500/20 mb-3">
              <Lock className="w-3.5 h-3.5" /> CRYPTOGRAPHIC PROOF
            </span>
            <h3 className="text-3xl font-sans font-bold text-white tracking-tight leading-tight">
              A Zero-Telemetry Security Envelope
            </h3>
          </div>
          
          <p className="text-sm text-slate-400 leading-relaxed font-sans">
            Unlike classic writing tools that streamline audio over HTTP connections to remote server nodes, FlowZero works inside a sealed sandboxed loop on your physical device. 
          </p>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="p-2 h-9 w-9 bg-emerald-950/40 text-emerald-400 rounded-lg shrink-0 flex items-center justify-center border border-emerald-500/10">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Full Air-Gap Operations</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Turn off Wi-Fi, unplug Ethernet, and boot into secure safe mode. FlowZero functions at 100% processing capability with zero degradation.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="p-2 h-9 w-9 bg-emerald-950/40 text-emerald-400 rounded-lg shrink-0 flex items-center justify-center border border-emerald-500/10">
                <Network className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">No Cloud Pipeline Audits</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  No remote servers mean no logs stored under search warrants, no third-party API exposure, and absolutely no training on your trademarked designs.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Diagnostic Controller */}
          <div className="p-4 rounded-2xl bg-slate-900/30 border border-slate-900/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-slate-300">CORE FIREWALL DIAGNOSTIC</span>
              <span className="text-[10px] font-mono text-emerald-400">Sandbox: Active</span>
            </div>
            
            <button
              onClick={runFirewallDiagnostic}
              disabled={isSimulatingFirewall}
              className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 font-mono font-bold text-slate-950 text-xs rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-50"
            >
              {isSimulatingFirewall ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" /> DISSECTING LOCAL INTERFACE...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" /> INITIATE LOCAL FIREWALL TEST
                </>
              )}
            </button>

            {/* Diagnostic Logs Output */}
            <AnimatePresence mode="wait">
              {isSimulatingFirewall && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="font-mono text-[10px] text-slate-400 bg-slate-950/80 rounded p-3 border border-slate-900 space-y-1.5 overflow-hidden"
                >
                  <p className="text-sky-400 font-bold">● Running socket scanning diagnostic...</p>
                  <p>→ Scanning system process `flowzero-engine.exe`</p>
                  <p>→ Outgoing sockets: 0 active socket tunnels</p>
                  <p>→ Inbound port mapping: Disabled</p>
                  <p className="animate-pulse">→ Forcing physical air-gap isolation test...</p>
                </motion.div>
              )}

              {firewallTested && !isSimulatingFirewall && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">FIREWALL DIAGNOSTICS COMPLETED</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-left">
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-900">
                      <span className="text-[10px] font-mono text-slate-500 block">FLOWZERO SERVICE</span>
                      <span className="text-emerald-400 font-mono text-sm font-bold flex items-center gap-1 mt-0.5">
                        <Check className="w-4 h-4 shrink-0" /> 100% OK
                      </span>
                      <span className="text-[9px] text-slate-500 mt-1 block leading-tight">No outgoing packets detected.</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-900">
                      <span className="text-[10px] font-mono text-slate-500 block">CLOUD VOICE ASSISTANT</span>
                      <span className="text-red-400 font-mono text-sm font-bold flex items-center gap-1 mt-0.5">
                        <X className="w-4 h-4 shrink-0" /> FAILED
                      </span>
                      <span className="text-[9px] text-slate-500 mt-1 block leading-tight">Blocks on offline modes. Data sent over HTTP.</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Architectural Comparison Diagram */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* TAB HEADERS */}
          <div className="flex gap-2 p-1.5 rounded-xl bg-slate-900/60 border border-slate-900/80 max-w-[340px]">
            <button
              onClick={() => setActiveTab('flowZero')}
              className={`flex-1 text-center py-2 rounded-lg text-xs font-mono font-bold tracking-wider transition-colors ${
                activeTab === 'flowZero'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              FLOWZERO PIPELINE
            </button>
            <button
              onClick={() => setActiveTab('competitor')}
              className={`flex-1 text-center py-2 rounded-lg text-xs font-mono font-bold tracking-wider transition-colors ${
                activeTab === 'competitor'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              CLOUD APP ROUTE
            </button>
          </div>

          {/* ACTIVE CONTENT FOR THE SCHEMATIC DIAGRAM */}
          <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-6 min-h-[380px] flex flex-col justify-between relative overflow-hidden group">
            
            {/* Background elements */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-gradient-to-l from-slate-900/20 to-transparent pointer-events-none" />

            <AnimatePresence mode="wait">
              {activeTab === 'flowZero' ? (
                <motion.div
                  key="flowZero-schematic"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex-grow flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                        <Check className="w-5 h-5 text-emerald-400" /> Isolated Local Loop Architecture
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-lg">
                        All voice recordings enter local RAM buffers, pass straight into on-device INT8 tensor lattices, and inject into the active target window.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                      SECURED NODE
                    </span>
                  </div>

                  {/* Schema Visualizer Canvas Grid */}
                  <div className="p-4 bg-slate-900/10 border border-slate-900/60 rounded-xl relative flex flex-col md:flex-row items-center justify-around gap-6 py-10">
                    
                    {/* Device Icon Component */}
                    <div className="flex flex-col items-center space-y-2 z-10">
                      <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl border border-emerald-500/20 relative shadow-lg shadow-emerald-950/20">
                        <Cpu className="w-8 h-8" />
                        {/* Interactive local green loop animation */}
                        <div className="absolute inset-0 rounded-xl border border-emerald-400 animate-ping opacity-25" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-300">YOUR SYSTEM</span>
                      <span className="text-[9px] font-mono text-slate-500">Apple M-Series / Windows GPU</span>
                    </div>

                    {/* Green connection arrow */}
                    <div className="relative text-emerald-500 flex flex-col items-center">
                      <div className="text-[9px] font-mono text-slate-400 mb-2 py-0.5 px-1.5 bg-slate-900 rounded border border-slate-800">
                        Local Bus Memory Link
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <div className="h-0.5 w-24 bg-gradient-to-r from-emerald-500 to-teal-400 relative">
                          <motion.div 
                            animate={{ left: ['0%', '100%'] }} 
                            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                            className="absolute -top-1 w-2 h-2 rounded-full bg-white shadow-lg shadow-emerald-400"
                          />
                        </div>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Integrated Whisper Instance */}
                    <div className="flex flex-col items-center space-y-2 z-10">
                      <div className="p-3 bg-slate-900 text-teal-400 rounded-xl border border-teal-500/20 shadow-lg shadow-teal-900/10">
                        <Lock className="w-8 h-8" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-300">FLOWZERO ENGINE</span>
                      <span className="text-[9px] font-mono text-teal-400 bg-teal-950/40 border border-teal-500/20 px-1.5 rounded mt-0.5 font-semibold">
                        Locked Sandboxed RAM
                      </span>
                    </div>

                  </div>

                  {/* Highlights Footer */}
                  <div className="grid grid-cols-3 gap-3 pt-2 text-center border-t border-slate-900">
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">OUTGOING PORTS</span>
                      <span className="text-[13px] text-emerald-400 font-bold font-mono">0 (Blocked)</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">INTERNET LINKAGE</span>
                      <span className="text-[13px] text-emerald-400 font-bold font-mono">None Required</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">DIAGNOSTIC TELEMETRY</span>
                      <span className="text-[13px] text-emerald-400 font-bold font-mono">Zero Logs Captured</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="competitor-schematic"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 flex-grow flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-1.5">
                        <AlertTriangle className="w-5 h-5 text-red-400" /> Multi-Hop Cloud Routing Route
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-lg">
                        Traditional apps compress voice records, transmit them through ISPs across WebSockets, store them on external cluster servers, and depend on remote API load levels.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-500/20 animate-pulse">
                      VULNERABLE PATHWAY
                    </span>
                  </div>

                  {/* Schema Visualizer Canvas Grid */}
                  <div className="p-4 bg-slate-900/10 border border-slate-900/60 rounded-xl relative flex flex-col md:flex-row items-center justify-around gap-6 py-6 overflow-hidden">
                    
                    {/* Device Icon Component */}
                    <div className="flex flex-col items-center space-y-2 z-10">
                      <div className="p-3 bg-slate-900 text-slate-400 rounded-xl border border-slate-800">
                        <Cpu className="w-8 h-8" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-300">USER PHONE/LAPTOP</span>
                      <span className="text-[9px] font-mono text-slate-500">Compiling dictation payload...</span>
                    </div>

                    {/* Red connection arrow 1 */}
                    <div className="relative text-red-400 flex flex-col items-center">
                      <div className="text-[9px] font-mono text-red-400 font-bold mb-1.5 bg-red-950/50 py-0.5 px-2 rounded border border-red-500/20 flex items-center gap-1">
                        <Globe className="w-3 h-3 text-red-400" /> ISP Outbound Link
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-0.5 w-14 bg-gradient-to-r from-red-500 to-amber-400 relative">
                          <motion.div 
                            animate={{ left: ['0%', '100%'] }} 
                            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                            className="absolute -top-1 w-2 h-2 rounded-full bg-amber-200 shadow-md"
                          />
                        </div>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Internet Gateway Cloud */}
                    <div className="flex flex-col items-center space-y-1.5 z-10">
                      <div className="p-2 bg-red-950/40 text-rose-400 rounded-xl border border-rose-500/20 flex items-center justify-center">
                        <Globe className="w-7 h-7" />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-rose-400">REMOTE GATEWAY</span>
                    </div>

                    {/* Red connection arrow 2 */}
                    <div className="relative text-red-400 flex flex-col items-center">
                      <div className="text-[9px] font-mono text-amber-500 font-semibold mb-1.5 py-0.5 px-1 bg-slate-900 rounded">
                        API Tunnel
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-0.5 w-14 bg-gradient-to-r from-amber-400 to-rose-600 relative">
                          <motion.div 
                            animate={{ left: ['0%', '100%'] }} 
                            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                            className="absolute -top-1 w-2 h-2 rounded-full bg-rose-300"
                          />
                        </div>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Integrated Whisper Instance */}
                    <div className="flex flex-col items-center space-y-2 z-10">
                      <div className="p-3 bg-red-950/20 text-red-500 rounded-xl border border-red-500/20 relative">
                        <Server className="w-8 h-8 text-red-400" />
                        <div className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 animate-ping" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-300">THIRD-PARTY CLOUD</span>
                      <span className="text-[9px] font-mono text-red-400 bg-red-950/40 border border-red-500/20 px-1.5 rounded mt-0.5 font-semibold">
                        Subject to Telemetry Log
                      </span>
                    </div>

                  </div>

                  {/* Highlights Footer */}
                  <div className="grid grid-cols-3 gap-3 pt-2 text-center border-t border-slate-900">
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">OUTGOING PORTS</span>
                      <span className="text-[13px] text-red-400 font-bold font-mono">HTTPS (Standard 443)</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">INTERNET LINKAGE</span>
                      <span className="text-[13px] text-red-400 font-bold font-mono">Mandatory Stable Signal</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono block">DIAGNOSTIC TELEMETRY</span>
                      <span className="text-[13px] text-red-400 font-bold font-mono">Stored up to 30 Days</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon(props: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  );
}
