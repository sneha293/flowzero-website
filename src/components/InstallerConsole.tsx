import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Check, 
  Copy, 
  Download, 
  Circle, 
  Cpu, 
  Menu, 
  Zap, 
  ShieldAlert, 
  FileCode,
  CheckCircle,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type OSType = 'mac_silicon' | 'mac_intel' | 'win_rtx' | 'win_generic' | 'linux';

interface TerminalLine {
  text: string;
  type: 'info' | 'success' | 'warn' | 'input';
}

export default function InstallerConsole() {
  const [selectedOS, setSelectedOS] = useState<OSType>('mac_silicon');
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([]);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installProgress, setInstallProgress] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);

  const getCommandLine = () => {
    switch (selectedOS) {
      case 'mac_silicon': return 'brew install --cask flowzero-mac-arm';
      case 'mac_intel': return 'brew install --cask flowzero-mac-intel';
      case 'win_rtx': return 'winget install FlowZero.Dictate.RTX';
      case 'win_generic': return 'winget install FlowZero.Dictate.Generic';
      case 'linux': return 'curl -fsSL https://flowzero.dev/install.sh | sh';
    }
  };

  const getHash = () => {
    switch (selectedOS) {
      case 'mac_silicon': return 'sha256-4c40a7a372d829140fb0cd751859bb31f79b642e88a38dfae0b2cd2119eb89de';
      case 'mac_intel': return 'sha256-b924ed8901eb456a0cf214b7321e25daef0c9b1fbf10419bc16da94ea108efbd';
      case 'win_rtx': return 'sha256-d710ab9bbf231e21b033f91ae0b2cd2d3eb0f9c2d12eb0ffacde108ef1ee09ac';
      case 'win_generic': return 'sha256-8fbfa30ef0cf4c33fbe39bcf41e891af23cd08ffabdc12da1aef8cd31efbb1ab';
      case 'linux': return 'sha256-11ebfcde219a180cfefbc3d21ebacfe1b3f9c2d12fa19abcf0cf92cd11abcd7a';
    }
  };

  const startLocalBuildSimulation = () => {
    if (isInstalling) return;
    setIsInstalling(true);
    setInstallProgress(0);
    setTerminalLines([]);
    setInstallSuccess(false);

    const logSequence: { text: string; type: 'info' | 'success' | 'warn' | 'input' }[] = [
      { text: `$ ${getCommandLine()}`, type: 'input' },
      { text: '[+] Fetching manifest hash validation signatures...', type: 'info' },
      { text: `[+] Local Registry verification handshake match: ${getHash().slice(0, 16)}...`, type: 'success' },
      { text: '[+] Spawning container sandbox memory boundaries (0.00kb/s external limit)...', type: 'info' },
      { text: '[+] Verification Check: Host Internet Link = BLOCKED', type: 'warn' },
      { text: '[+] Scanning device coprocessors for optimal hardware execution...', type: 'info' },
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < logSequence.length) {
        setTerminalLines(prev => [...prev, logSequence[currentIdx]]);
        currentIdx++;
        setInstallProgress(prev => prev + 15);
      } else {
        clearInterval(interval);
        // Continue simulation of compilation steps
        finishInstallation();
      }
    }, 350);
  };

  const finishInstallation = () => {
    setTimeout(() => {
      setTerminalLines(prev => [
        ...prev,
        { text: '[+] Activating Metal Compute Engines / NVIDIA TensorRT shaders...', type: 'info' },
      ]);
      setInstallProgress(65);

      setTimeout(() => {
        setTerminalLines(prev => [
          ...prev,
          { text: '[+] Initializing quantized 1.8GB FP16 neural model stack inside direct RAM...', type: 'info' },
          { text: '[+] Injecting on-device whisper micro-code keyboard hook protocols...', type: 'success' },
        ]);
        setInstallProgress(90);

        setTimeout(() => {
          setTerminalLines(prev => [
            ...prev,
            { text: '[+] Core diagnostic finalized: ALL SYSTEMS LOCKED & OFFLINE PREPARED.', type: 'success' },
            { text: '[+] Try binding: press [CMD + SHIFT + F] anywhere to dictate.', type: 'success' },
          ]);
          setInstallProgress(100);
          setIsInstalling(false);
          setInstallSuccess(true);
        }, 800);
      }, 700);
    }, 600);
  };

  const copyCommand = () => {
    navigator.clipboard.writeText(getCommandLine());
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  useEffect(() => {
    // Reset terminal lines upon OS swap
    setTerminalLines([
      { text: `SYSTEM INITIALIZED. Select operating platform in controllers.`, type: 'info' },
      { text: `Ready to initiate sandboxed secure build.`, type: 'info' }
    ]);
    setIsInstalling(false);
    setInstallProgress(0);
    setInstallSuccess(false);
  }, [selectedOS]);

  return (
    <div id="download-section" className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-12 pt-6">
      
      {/* Left side info block */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-emerald-950/45 text-emerald-400 border border-emerald-500/20 mb-3">
            <Cpu className="w-3.5 h-3.5" /> REPRODUCIBLE BUILDS
          </span>
          <h3 className="text-3xl font-sans font-bold text-white tracking-tight leading-tight">
            Deploy Instantly On Your Desktop Environment
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed font-sans mt-2">
            Install safely via standard secure terminal package registries. Since FlowZero compiled builds are completely reproducible, you can sign off and audit any byte package before booting it.
          </p>
        </div>

        {/* Dynamic platform select tab panels */}
        <div className="space-y-2 border-b border-slate-900 pb-2">
          <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block">TARGET PLATFORM CONFIG</span>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5 pt-1">
            {[
              { id: 'mac_silicon', label: 'macOS M-Chip' },
              { id: 'mac_intel', label: 'macOS Intel' },
              { id: 'win_rtx', label: 'Win RTX Tensor' },
              { id: 'win_generic', label: 'Win Classic' },
              { id: 'linux', label: 'Linux Bash' }
            ].map((os) => (
              <button
                key={os.id}
                onClick={() => setSelectedOS(os.id as OSType)}
                className={`text-[11px] font-mono font-bold p-2.5 rounded-lg border text-center transition-all ${
                  selectedOS === os.id
                    ? 'bg-slate-900 border-emerald-500/20 text-white shadow shadow-emerald-500/5'
                    : 'bg-slate-950/60 border-slate-950 text-slate-400 hover:text-slate-200'
                }`}
              >
                {os.label}
              </button>
            ))}
          </div>
        </div>

        {/* Copy command box */}
        <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-400 font-semibold">TERMINAL EXECUTION:</span>
            <span className="text-[10px] font-mono text-slate-500">Hash validated</span>
          </div>

          <div className="flex gap-2">
            <div className="flex-grow bg-slate-950/80 border border-slate-900 rounded-lg p-3 font-mono text-xs text-slate-300 overflow-x-auto select-all flex items-center leading-none">
              {getCommandLine()}
            </div>
            
            <button
              onClick={copyCommand}
              className="p-3 bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors text-slate-300 rounded-lg flex items-center justify-center leading-none"
              title="Copy shell line"
            >
              {copiedCmd ? <span className="text-xs text-emerald-400 font-mono font-bold uppercase shrink-0">Copied</span> : <Copy className="w-4 h-4 shrink-0" />}
            </button>
          </div>

          <div className="flex gap-3 text-[11px] text-slate-500 font-mono">
            <span className="shrink-0 font-bold text-slate-600">MD5:</span>
            <span className="truncate">{getHash()}</span>
          </div>
        </div>
      </div>

      {/* Right side interactive dark shell emulator */}
      <div className="lg:col-span-7">
        <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-2xl relative">
          
          {/* Header Bar */}
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Circle className="w-2.5 h-2.5 fill-rose-500 text-rose-500" />
              <Circle className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
              <Circle className="w-2.5 h-2.5 fill-emerald-500 text-emerald-400" />
              <span className="text-[11px] font-mono font-semibold text-slate-400 ml-2">flowzero-installer-sandbox.sh</span>
            </div>
            <Terminal className="w-4 h-4 text-slate-500" />
          </div>

          {/* Terminal Body Screen */}
          <div className="p-5 font-mono text-xs text-slate-300 space-y-2 h-[280px] overflow-y-auto bg-slate-950 select-text">
            {terminalLines.map((line, idx) => (
              <div 
                key={idx} 
                className={`${
                  line.type === 'success' ? 'text-emerald-400' :
                  line.type === 'warn' ? 'text-amber-400' :
                  line.type === 'input' ? 'text-white font-bold' :
                  'text-slate-400'
                }`}
              >
                {line.text}
              </div>
            ))}

            {isInstalling && (
              <div className="pt-2 text-slate-500 animate-pulse">
                Installing local components: {installProgress}%...
              </div>
            )}

            {installSuccess && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-2 border-t border-slate-900/60 mt-4 space-y-3"
              >
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>TEST DEPLOYMENT COMPLETED SECURELY</span>
                </div>
                <p className="text-slate-500 leading-relaxed font-sans max-w-md">
                  We simulated a core local installation match. On a physical desktop system, FlowZero launches silently as an independent background daemon with 0 external telemetry links compiled.
                </p>
              </motion.div>
            )}
          </div>

          {/* Prompt input / action bar */}
          <div className="p-4 bg-slate-900/60 border-t border-slate-900 flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">SANDBOX AIR_GAP SIMULATION MODEL</span>
            
            <button
              onClick={startLocalBuildSimulation}
              disabled={isInstalling}
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 font-mono font-bold text-slate-950 text-xs rounded transition-all flex items-center gap-1.5 focus:scale-97 disabled:opacity-50"
            >
              {isInstalling ? (
                <span>BUILDING LOCAL MODULES...</span>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-slate-950" /> LAUNCH LOCAL TEST SETUP
                </>
              )}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
