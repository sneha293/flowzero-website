/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Cpu, 
  Check, 
  Sparkles, 
  ArrowRight, 
  ExternalLink, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Terminal, 
  Keyboard, 
  Heart,
  Network,
  Zap,
  CheckCircle,
  Database,
  Search,
  Filter,
  Eye,
  Info
} from 'lucide-react';
import Simulator from './components/Simulator';
import SecurityArchitecture from './components/SecurityArchitecture';
import BenchmarkChart from './components/BenchmarkChart';
import InstallerConsole from './components/InstallerConsole';
import { FAQ_ITEMS, SECURITY_METRICS } from './data';
import { FAQItem } from './types';

export default function App() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>(null);
  const [faqSearch, setFaqSearch] = useState('');
  const [faqCategory, setFaqCategory] = useState<'all' | 'privacy' | 'technology' | 'hardware'>('all');

  const toggleFAQ = (id: string) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  const filteredFAQs = FAQ_ITEMS.filter(it => {
    const matchesSearch = it.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
                          it.answer.toLowerCase().includes(faqSearch.toLowerCase());
    const matchesCategory = faqCategory === 'all' || it.category === faqCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2E2012] font-sans selection:bg-[#784F2B]/15 selection:text-[#543310] overflow-x-hidden antialiased">
      
      {/* 1. BRAND NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF7F0]/90 border-b border-[#E1D6C1] transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[#784F2B] flex items-center justify-center font-serif font-black text-white text-base shadow shadow-[#784F2B]/20">
              Fø
            </div>
            <span className="font-sans font-extrabold text-lg tracking-tight text-[#2E2012]">
              FlowZero
            </span>
            {/* Status light */}
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider bg-[#F0E6D2] text-[#784F2B] border border-[#E1D3B8] ml-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#784F2B] animate-pulse"></span>
              Isolated Mode Active
            </span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#5C4D3C] font-bold uppercase tracking-widest">
            <a href="#simulator-section" className="hover:text-[#784F2B] transition-colors">Product</a>
            <a href="#security-section" className="hover:text-[#784F2B] transition-colors">Individual</a>
            <a href="#benchmarks-section" className="hover:text-[#784F2B] transition-colors">Resource</a>
            <a href="#faq-section" className="hover:text-[#784F2B] transition-colors">Company</a>
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <a 
              href="#download-section"
              className="px-4 py-2 bg-white hover:bg-[#F5EDE0] border border-[#DDD0B7] font-mono text-xs font-bold text-[#54391F] rounded-lg transition-all"
            >
              Get App Cask
            </a>
          </div>

        </div>
      </header>

      {/* 2. HERO FOLD */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
        {/* Subtle background glow bubbles (warm honey & pale rust tones instead of toxic green) */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-[#8C6239]/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-[#784F2B]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 text-center space-y-8 relative z-10">
          
          <h1 className="max-w-4xl mx-auto text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight leading-[1.08] text-[#1E1105]">
            Speak. Sync. Improve. <span className="bg-gradient-to-r from-[#784F2B] via-[#926540] to-[#AC815F] bg-clip-text text-transparent italic">Forever yours.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-[#5C4D3C] text-base md:text-lg leading-relaxed font-sans font-normal">
            FlowZero is the lightning-fast, zero-telemetry dictation writing tool that formats complex, chaotic speech into pristine structured copy—running 100% locally on your computer. No internet required. No tracking cookies. No corporate data leaks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
            <a 
              href="#simulator-section"
              className="w-full sm:w-auto px-6 py-3 bg-[#784F2B] hover:bg-[#613D1F] text-white font-sans font-bold text-sm tracking-wide rounded-xl shadow-lg shadow-[#784F2B]/10 hover:shadow-[#784F2B]/20 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              Test Free Simulator <ArrowRight className="w-4 h-4" />
            </a>
            
            <a 
              href="#download-section"
              className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-[#F5ECE0] border border-[#DDD0B7] text-[#54391F] font-sans font-bold text-sm tracking-wide rounded-xl active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              Download Local Cask
            </a>
          </div>

          {/* Quick core metrics indicators */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center font-mono border-t border-[#E1D6C1] mt-12 pb-3">
            <div>
              <span className="text-2xl md:text-3xl font-black text-[#2E2012]">0%</span>
              <span className="text-[10px] text-[#7A6A58] block uppercase tracking-wider mt-1 font-bold">OUTBOUND PACKETS</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-black text-[#2E2012]">&lt; 95ms</span>
              <span className="text-[10px] text-[#7A6A58] block uppercase tracking-wider mt-1 font-bold">TRANSCRIPTION SPEED</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-black text-[#2E2012]">100%</span>
              <span className="text-[10px] text-[#7A6A58] block uppercase tracking-wider mt-1 font-bold">FLIGHT SAFE / OFFLINE</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-black text-[#2E2012]">Perpetual</span>
              <span className="text-[10px] text-[#7A6A58] block uppercase tracking-wider mt-1 font-bold">SINGLE LICENSING</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE SIMULATOR WRAPPER */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-[#E1D6C1]">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-mono uppercase font-bold tracking-widest text-[#784F2B]">DEMO ENVIRONMENT</span>
          <h2 className="text-3xl font-serif font-black tracking-tight text-[#1E1105]">Experience Direct Transcription</h2>
          <p className="text-[#5C4D3C] text-sm max-w-xl mx-auto">
            Speak directly or test loaded presets to see how FlowZero converts raw, stutter-filled drafts into beautifully punctuated copy instantly.
          </p>
        </div>
        <Simulator />
      </section>

      {/* 4. ON-DEVICE PIPELINE ARCHITECTURE SPEC SHEET */}
      <section className="bg-[#F2ECE1] border-t border-[#E1D6C1] py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase font-bold tracking-widest text-[#784F2B]">UNDER THE HOOD</span>
            <h2 className="text-3xl font-serif font-black tracking-tight text-[#1E1105]">On-Device Hardware Stack</h2>
            <p className="text-[#5C4D3C] text-sm max-w-2xl mx-auto">
              How does a fully neural-guided transcription engine run locally on a simple computer? We optimized our architectures to load directly in standard coprocessors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Acoustic VAD Mapping",
                desc: "Local WebAssembly VAD mapping runs a high-sensitivity audio energy diagnostic on your integrated microphone buffer. Filters static and pauses instantly at the sound card layer.",
                metric: "0.2ms latency footprint"
              },
              {
                step: "02",
                title: "Optimized Float-16 Engine",
                desc: "Using compressed neural weights based on OpenAI's robust Whisper framework, weights are fully converted to FP16. Shrinks the active footprint down to a mere 1.8GB of RAM.",
                metric: "98.9% Transcription Match"
              },
              {
                step: "03",
                title: "Local Prose Formatted LLM",
                desc: "An edge-loaded quantized local text-refiner corrects and restructures raw speech strings. No internet lookups required: we run a safe in-situ lexical loop directly on your GPU cores.",
                metric: "120 tokens formatted/sec"
              },
              {
                step: "04",
                title: "Alphanumeric Virtual Key Bind",
                desc: "Upon finishing speech, FlowZero emulates keyboard controls under system hooks, injecting the formatted prose directly into any open program (Word, Slack, Github, Notion) seamlessly.",
                metric: "Universal Compatibility"
              }
            ].map((node, i) => (
              <div key={i} className="bg-white border border-[#E1D3B8] p-6 rounded-2xl space-y-4 hover:border-[#C8B395] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#784F2B]">{node.step}</span>
                  <span className="text-[10px] font-mono text-[#7A6A58] font-bold">{node.metric}</span>
                </div>
                <h4 className="text-base font-bold text-[#2E2012] tracking-tight">{node.title}</h4>
                <p className="text-xs text-[#5C4D3C] leading-relaxed font-sans">{node.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. INTERACTIVE SECURITY DIAGRAM SECTION */}
      <section id="security-section" className="max-w-7xl mx-auto px-6 py-12 border-t border-[#E1D6C1]">
        <SecurityArchitecture />
      </section>

      {/* 6. DETAILED LANDING COMPARISON MATRIX */}
      <section className="bg-[#FAF7F0] py-16 border-t border-[#E1D6C1]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono uppercase font-bold tracking-widest text-[#784F2B]">METRIC ANALYSIS</span>
            <h2 className="text-3xl font-serif font-black tracking-tight text-[#1E1105]">Security Matrix Comparisons</h2>
            <p className="text-[#5C4D3C] text-sm max-w-xl mx-auto">
              Compare FlowZero's direct sandboxed protocols to typical SaaS voice applications routing personal files to external APIs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E1D2B5]">
            <table className="w-full text-left border-collapse min-w-[650px] bg-white font-sans">
              <thead>
                <tr className="bg-[#FAF4E8] text-xs font-mono text-[#5C4D3C] uppercase tracking-wider border-b border-[#E1D2B5]">
                  <th className="p-5 font-semibold">Security Feature</th>
                  <th className="p-5 font-semibold text-[#784F2B]">FlowZero (Offline Secure Link)</th>
                  <th className="p-5 font-semibold text-[#7A6A58]">Standard Voice SaaS (Cloud Route)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1D2B5] text-sm">
                {SECURITY_METRICS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAF4E8]/40 transition-colors">
                    <td className="p-5 font-semibold text-[#2E2012] whitespace-nowrap font-serif">
                      {row.feature}
                    </td>
                    <td className="p-5 space-y-1">
                      <span className="inline-flex items-center gap-1 text-[#784F2B] font-mono text-xs font-bold leading-none">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#784F2B]"></span>
                        {row.flowZero.text}
                      </span>
                      <p className="text-xs text-[#5C4D3C] mt-1 max-w-sm font-sans leading-relaxed">
                        {row.flowZero.description}
                      </p>
                    </td>
                    <td className="p-5 space-y-1">
                      <span className={`inline-flex items-center gap-1 font-mono text-xs font-bold leading-none ${
                        row.cloudCompetitor.status === 'danger' ? 'text-red-700' : 'text-amber-700'
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          row.cloudCompetitor.status === 'danger' ? 'bg-red-600' : 'bg-amber-600'
                        }`}></span>
                        {row.cloudCompetitor.text}
                      </span>
                      <p className="text-xs text-[#7A6A58] mt-1 max-w-sm font-sans leading-relaxed">
                        {row.cloudCompetitor.description}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* 7. PERFORMANCE BENCHMARKS INTERACTIVE SECTION */}
      <section id="benchmarks-section" className="max-w-7xl mx-auto px-6 py-12 border-t border-[#E1D6C1]">
        <BenchmarkChart />
      </section>

      {/* 8. INSTALLER CONSOLE RETRO TERMINAL */}
      <section className="bg-[#FAF7F0] py-12 border-t border-[#E1D6C1]">
        <div className="max-w-7xl mx-auto px-6">
          <InstallerConsole />
        </div>
      </section>

      {/* 9. ZERO-TELEMETRY MANIFESTO & INTERACTIVE FAQ ACCORDIONS */}
      <section id="faq-section" className="max-w-4xl mx-auto px-6 py-20 border-t border-[#E1D6C1] space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-mono uppercase font-bold tracking-widest text-[#784F2B]">FAQS & INTEGRITY</span>
          <h2 className="text-3xl font-serif font-black tracking-tight text-[#1E1105]">Trust, Verified.</h2>
          <p className="text-[#5C4D3C] text-sm max-w-lg mx-auto leading-relaxed">
            Privacy shouldn't rely on generic marketing promises. It should stand on verifiable computational sandboxing and reproducible software models.
          </p>
        </div>

        {/* Filter / Search HUD */}
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#F2ECE1] p-3 rounded-2xl border border-[#DDD0B7]">
          <div className="relative flex-grow w-full">
            <Search className="w-4.5 h-4.5 text-[#7A6A58] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search privacy details or specs..."
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full bg-white border border-[#E1D2B5] rounded-xl py-2 pl-10 pr-4 text-xs text-[#2E2012] placeholder-[#7A6A58]/60 focus:outline-none focus:border-[#784F2B]/40"
            />
          </div>
          
          <div className="flex gap-1 shrink-0 w-full sm:w-auto overflow-x-auto">
            {['all', 'privacy', 'technology', 'hardware'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFaqCategory(cat as any)}
                className={`px-3 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                  faqCategory === cat 
                    ? 'bg-[#784F2B] text-white' 
                    : 'text-[#7A6A58] hover:text-[#2E2012] bg-[#FAF7F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => {
            const isOpen = activeFAQ === faq.id;
            return (
              <div 
                key={faq.id} 
                className="bg-white border border-[#E1D2B5] hover:border-[#C8B395] rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 select-none focus:outline-none"
                >
                  <span className="text-sm font-semibold tracking-tight text-[#2E2012] leading-snug font-serif">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-[#FAF4E8] text-[#784F2B] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#784F2B]/10' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-[#F2ECE1]">
                    <p className="text-xs text-[#5C4D3C] leading-relaxed font-sans whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFAQs.length === 0 && (
            <div className="text-center py-10 border border-dotted border-[#E1D2B5] rounded-2xl">
              <span className="text-xs text-[#7A6A58] font-mono block">No matches found for queries.</span>
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl bg-[#FAF4E8] border border-[#E1D2B5] text-center space-y-4">
          <h4 className="text-sm font-bold text-[#2E2012]">Have an advanced air-gapped security requirement?</h4>
          <p className="text-xs text-[#5C4D3C] max-w-md mx-auto leading-relaxed">
            Our fully reproducible sandbox packages and local firewall scripts are open-source. Build and verify the code directly from local directories.
          </p>
          <a 
            href="mailto:sneha9prasain@gmail.com" 
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#784F2B] hover:bg-[#613D1F] text-white font-mono font-bold text-2xs rounded transition-all"
          >
            Audit Security Protocols <ExternalLink className="w-3 h-3" />
          </a>
        </div>

      </section>

      {/* 10. PRODUCT FOOTER */}
      <footer className="bg-[#FAF7F0] border-t border-[#E1D6C1] py-16 font-sans">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-5 gap-10">
          
          <div className="space-y-4 col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-[#784F2B] flex items-center justify-center font-mono font-black text-white text-xs shadow-sm">
                Fø
              </div>
              <span className="font-sans font-bold text-base text-[#2E2012]">
                FlowZero
              </span>
            </div>
            <p className="text-xs text-[#5C4D3C] leading-relaxed">
              Verifiable, 100% offline, reproducible-built voice transcription writing assistant. Designed with absolute physical privacy boundaries.
            </p>
            <span className="text-[10px] text-[#7A6A58] font-mono block">
              © 2026 FlowZero Corp • No telemetry collected.
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#7A6A58] uppercase tracking-widest block">Product</span>
            <ul className="space-y-2 font-medium text-[#5C4D3C]">
              <li><a href="#simulator-section" className="hover:text-[#784F2B] transition-colors">Simulation sandbox</a></li>
              <li><a href="#security-section" className="hover:text-[#784F2B] transition-colors">Security model</a></li>
              <li><a href="#benchmarks-section" className="hover:text-[#784F2B] transition-colors">Speed benchmarks</a></li>
              <li><a href="#download-section" className="hover:text-[#784F2B] transition-colors">Deploy package</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#7A6A58] uppercase tracking-widest block">Individual</span>
            <ul className="space-y-2 font-medium text-[#5C4D3C]">
              <li><a href="#security-section" className="hover:text-[#784F2B] transition-colors">Personal privacy</a></li>
              <li><a href="#security-section" className="hover:text-[#784F2B] transition-colors">Air-gapped setup</a></li>
              <li><a href="#faq-section" className="hover:text-[#784F2B] transition-colors">No-cookie promise</a></li>
              <li><a href="#simulator-section" className="hover:text-[#784F2B] transition-colors">Local dictation VAD</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#7A6A58] uppercase tracking-widest block">Resource</span>
            <ul className="space-y-2 font-medium text-[#5C4D3C]">
              <li><a href="#download-section" className="hover:text-[#784F2B] transition-colors">Reproducible specs</a></li>
              <li><a href="#security-section" className="hover:text-[#784F2B] transition-colors">Little Snitch profile</a></li>
              <li><a href="#security-section" className="hover:text-[#784F2B] transition-colors">Wireshark trace tests</a></li>
              <li><a href="mailto:sneha9prasain@gmail.com" className="hover:text-[#784F2B] transition-colors">Developer security log</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#7A6A58] uppercase tracking-widest block">Company</span>
            <ul className="space-y-2 font-medium text-[#5C4D3C]">
              <li><a href="#faq-section" className="hover:text-[#784F2B] transition-colors">Compliance directory</a></li>
              <li><a href="#download-section" className="hover:text-[#784F2B] transition-colors">SHA-256 verification</a></li>
              <li><a href="#faq-section" className="hover:text-[#784F2B]/80 transition-colors">FAQ Support</a></li>
              <li><a href="mailto:sneha9prasain@gmail.com" className="hover:text-[#784F2B] transition-colors">Audit secure protocols</a></li>
            </ul>
          </div>

        </div>

        {/* Made with love sign-off */}
        <div className="max-w-7xl mx-auto px-6 border-t border-[#E1D6C1] mt-12 pt-6 text-center text-[11px] text-[#7A6A58] font-mono flex items-center justify-center gap-1">
          <span>FlowZero is compiled locally in secure isolated developer environments</span>
          <Heart className="w-3 h-3 text-[#784F2B] fill-[#784F2B] animate-pulse" />
          <span>sneha9prasain@gmail.com</span>
        </div>
      </footer>

    </div>
  );
}
