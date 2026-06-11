import React, { useState } from 'react';
import { BENCHMARK_DATA } from '../data';
import { Zap, Wifi, Signal, ArrowDown, ShieldAlert, BadgeCheck, Network } from 'lucide-react';
import { motion } from 'motion/react';

export default function BenchmarkChart() {
  const [networkCondition, setNetworkCondition] = useState<number>(3); // 1 = poor, 2 = standard, 3 = fast fiber
  const [localDeviceType, setLocalDeviceType] = useState<'gpu' | 'neural' | 'cpu'>('gpu');

  // Dynamic calculatives matching physical metrics
  const getCloudLatency = () => {
    switch (networkCondition) {
      case 1: return 3200; // Terrible hotel wifi / 3G cellular
      case 2: return 1650; // Stable LTE / Starlink
      case 3: 
      default:
        return 790; // Fiber optical gigabit (best-case API overhead)
    }
  };

  const getLocalLatency = () => {
    switch (localDeviceType) {
      case 'cpu': return 390; // Legacy INTEL/AMD execution
      case 'neural': return 195; // M1 Air / basic Neural Engine Core
      case 'gpu':
      default:
        return 92; // CoreML TensorRT / discrete RTX GPU speedpack
    }
  };

  const getNetworkIcon = () => {
    if (networkCondition === 1) return <Signal className="w-4 h-4 text-rose-500 animate-pulse" />;
    if (networkCondition === 2) return <Wifi className="w-4 h-4 text-amber-500" />;
    return <Wifi className="w-4 h-4 text-emerald-400" />;
  };

  const getNetworkName = () => {
    if (networkCondition === 1) return "Subway 3G / Hotel WiFi";
    if (networkCondition === 2) return "Suburban LTE / Starlink Node";
    return "Ultra-Fiber Gigabit Ethernet";
  };

  const cloudLatency = getCloudLatency();
  const localLatency = getLocalLatency();
  const speedRatio = (cloudLatency / localLatency).toFixed(1);

  // Maximum benchmark cap height scaling factor 
  const maxCapMs = 3500;
  
  return (
    <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 lg:p-10 my-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Controller Controls & Speed readout */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-amber-950/45 text-amber-400 border border-amber-500/20 mb-3">
              <Zap className="w-3.5 h-3.5 animate-pulse" /> LATENCY SIMULATOR
            </span>
            <h3 className="text-3xl font-sans font-bold tracking-tight text-white">
              Zero-Network Latency Edge
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mt-2 font-sans">
              Network packets take physical paths around the Earth. FlowZero lives inside your system's unified memory, yielding raw speech processing speeds that completely out-benchmark Cloud servers.
            </p>
          </div>

          {/* Controller 1: Network Slider */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-900/30 border border-slate-900">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold tracking-wider text-slate-300">CLOUD APP PING FILTER</span>
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 font-semibold">
                {getNetworkIcon()} {getNetworkName()}
              </span>
            </div>

            <input
              type="range"
              min="1"
              max="3"
              step="1"
              value={networkCondition}
              onChange={(e) => setNetworkCondition(Number(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-emerald-400 focus:outline-none"
            />
            
            <div className="flex justify-between text-[10px] font-mono text-slate-600 mt-1 uppercase font-semibold">
              <span>Poor (3.2s)</span>
              <span>4G / Starlink (1.6s)</span>
              <span>Secure Fiber (0.8s)</span>
            </div>
          </div>

          {/* Controller 2: Local Hardware Specs */}
          <div className="space-y-3 p-4 rounded-xl bg-slate-900/30 border border-slate-900">
            <span className="text-xs font-mono font-bold tracking-wider text-slate-300 block">LOCAL COPROCESSOR GRADE</span>
            
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: 'cpu', label: 'Legacy Intel', speed: '390ms' },
                { type: 'neural', label: 'Apple Neural', speed: '195ms' },
                { type: 'gpu', label: 'Discrete GPU', speed: '92ms' }
              ].map((hw) => (
                <button
                  key={hw.type}
                  onClick={() => setLocalDeviceType(hw.type as any)}
                  className={`p-2.5 rounded-lg text-left border transition-all ${
                    localDeviceType === hw.type
                      ? 'bg-emerald-950/40 border-emerald-500/30 ring-1 ring-emerald-500/10'
                      : 'bg-slate-950/60 border-slate-900/60 hover:bg-slate-900/40'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-bold uppercase block transition-colors ${
                    localDeviceType === hw.type ? 'text-emerald-400' : 'text-slate-500'
                  }`}>
                    {hw.label}
                  </span>
                  <span className="text-xs text-slate-200 mt-1 font-mono font-bold font-semibold">
                    {hw.speed}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Major Comparison callout card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/15 to-emerald-950/5 border border-emerald-500/10 flex items-center gap-4">
            <div className="p-3 bg-emerald-950/45 text-emerald-400 rounded-xl leading-none">
              <BadgeCheck className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-mono text-emerald-400 font-bold block uppercase tracking-wide">RESULTING CORE RATIO</span>
              <p className="text-sm font-sans font-medium text-slate-200 mt-1">
                FlowZero executes at <span className="text-emerald-400 font-bold text-base">{speedRatio}x</span> faster. Eliminates round-trips entirely.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: The Dynamic Visual Bars */}
        <div className="lg:col-span-7 bg-slate-950/60 border border-slate-900 rounded-2xl p-6 flex flex-col justify-between min-h-[385px] relative overflow-hidden">
          
          <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-4">
            <div className="flex items-center gap-1.5">
              <Network className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono font-bold text-slate-300">REALTIME SPEED SCHEMATIC</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Lower Latency is superior</span>
          </div>

          {/* Bars representation zone */}
          <div className="flex-grow flex flex-col justify-around py-4 space-y-6">
            
            {/* BAR 1: Cloud Dictator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> Cloud dictation client (Starlink/API)
                </span>
                <span className="text-rose-400 font-bold">{cloudLatency}ms</span>
              </div>
              
              <div className="w-full h-8 bg-slate-900 rounded-lg overflow-hidden relative border border-slate-800">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: `${(cloudLatency / maxCapMs) * 100}%` }}
                  transition={{ type: "spring", stiffness: 80, damping: 15 }}
                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-slate-950 via-rose-950 to-rose-500/70 py-1.5 px-3 flex items-center justify-end"
                >
                  <span className="text-[10px] font-mono text-white tracking-widest font-bold pr-1 animate-pulse">THROTTLED</span>
                </motion.div>
              </div>
            </div>

            {/* BAR 2: FlowZero Engine */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" /> FlowZero Local Deep Engine
                </span>
                <span className="text-emerald-400 font-bold">{localLatency}ms</span>
              </div>
              
              <div className="w-full h-8 bg-slate-900 rounded-lg overflow-hidden relative border border-slate-800">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: `${(localLatency / maxCapMs) * 100}%` }}
                  transition={{ type: "spring", stiffness: 80, damping: 15 }}
                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-slate-900 via-emerald-950 to-emerald-500 text-slate-950 py-1.5 px-3 flex items-center justify-end font-mono text-[10px] font-bold"
                >
                  <span className="tracking-widest text-emerald-300 font-mono">INSTANT</span>
                </motion.div>
              </div>
            </div>

          </div>

          <div className="bg-slate-900/20 border border-slate-900 rounded-xl p-4 mt-4 space-y-2 text-xs text-slate-500">
            <p className="font-sans leading-relaxed">
              * Benchmark measures <strong className="text-slate-400">Total Loop Latency</strong>: the delta between acoustic voice input cessation and physical alphanumeric character output terminal rendering inside your editor. Client test initialized at 110dB ambient voice level.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
