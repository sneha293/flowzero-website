import { Scenario, SecurityMetric, FAQItem, BenchmarkData } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'business',
    name: 'Messy Client Follow-up',
    category: 'business',
    raw: "hey sarah, uh, hope you're good. just wanted to check in on the, um, quarterly marketing slides we talked about. can we like get that by tomorrow? or if not, maybe friday morning? let me know because john needs it for the board sync, thanks!",
    polished: "Hi Sarah,\n\nI hope you are doing well. I wanted to check in regarding the quarterly marketing slides we discussed. Would it be possible to receive them by tomorrow afternoon, or Friday morning at the latest? Please let me know, as John requires this material for our upcoming board synchronization.\n\nThank you,\n[Your Name]",
    duration: '18s speech • 41 words direct',
    iconName: 'Briefcase'
  },
  {
    id: 'technical',
    name: 'Scrambled Bug Report',
    category: 'technical',
    raw: "so yeah, we had this like major bug in production where the, uh, auth token wasn't, wait... it wasn't being refreshed, because of some, like, racing condition on the client side when they refresh the tab quickly, so yeah, the token basically expired and threw web console 401 errors.",
    polished: "We identified a client-side race condition in production that prevents authentication tokens from refreshing when a user quickly reloads the page. This causes the token to expire prematurely, resulting in console-logged HTTP 401 Unauthorized errors.",
    duration: '22s speech • 58 words direct',
    iconName: 'Terminal'
  },
  {
    id: 'creative',
    name: 'Fast Product Ideation',
    category: 'creative',
    raw: "um wait so like... what if we build this, you know, this writing app which runs 100% offline... wait actually scratch that... let's make it a per-seat sync but wait no, no sync, let's sell it as a one-time perpetual license because users hate paying monthly especially for local neural apps.",
    polished: "Product Concept: An offline-first voice dictation application that runs entirely on-device. Key differentiator: Sell the software as a one-time perpetual license to appeal to privacy-focused power users who prefer local ownership over recurring monthly SaaS fees.",
    duration: '25s speech • 64 words direct',
    iconName: 'Lightbulb'
  },
  {
    id: 'casual',
    name: 'Late-Night Reflection',
    category: 'casual',
    raw: "i feel like... today was really intense, you know? got so many files edited and tested. but sometimes it's hard to like, unplug, my brain is just buzzing with lines of code and tailwind colors and layout grids... need to remind myself to take a walk tomorrow without my phone.",
    polished: "Today was incredibly productive but intense, as I completed multiple coding and design iterations. It is challenging to disconnect when my mind is overstimulated by code, visual styles, and UI patterns. I need to schedule a mindful, phone-free walk tomorrow.",
    duration: '19s speech • 47 words direct',
    iconName: 'Compass'
  }
];

export const SECURITY_METRICS: SecurityMetric[] = [
  {
    feature: "Audio Transmission",
    flowZero: {
      status: "secure",
      text: "0% Outbound (Fully Blocked)",
      description: "Audio is direct-bound to local RAM buffers (0-15MB). Not a single packet leaves your system interface."
    },
    cloudCompetitor: {
      status: "danger",
      text: "Cloud Route (JSON over HTTPS)",
      description: "Voice recording is compressed and transmitted to remote API clusters (OpenAI/Whisper, Wispr Cloud, AWS, GCP) for inference."
    }
  },
  {
    feature: "Offline Capabilities",
    flowZero: {
      status: "secure",
      text: "100% Local (Airplane Mode Safe)",
      description: "Operates with absolute fidelity in tunnels, subways, air-gapped secure labs, or mid-flight. Zero WiFi needed."
    },
    cloudCompetitor: {
      status: "warning",
      text: "Fails Without Stable Internet",
      description: "Requires high-bandwidth low-jitter WiFi or mobile LTE data. Fails instantly on network dropouts or slow hotel WiFi."
    }
  },
  {
    feature: "Data Retention & Telemetry",
    flowZero: {
      status: "secure",
      text: "No Logging (Zero Data Collection)",
      description: "Strictly client-side memory architecture. We physically cannot read, store, or train on your transcriptions."
    },
    cloudCompetitor: {
      status: "danger",
      text: "Permanent Server Logging",
      description: "Subject to LLM provider telemetry audits. Transcripts might be logged for up to 30 days or indexed for system improvements."
    }
  },
  {
    feature: "Local Memory Footprint",
    flowZero: {
      status: "info",
      text: "Tiny 1.8GB FP16 Quantized Model",
      description: "Highly optimized ONNX/TensorRT CoreML models that load in active GPU memory and unload gracefully when inactive."
    },
    cloudCompetitor: {
      status: "secure",
      text: "0MB Client Footprint",
      description: "Thin client delegates all computational overhead to remote servers. Saves system RAM but compromises visual/control latency."
    }
  },
  {
    feature: "Commercial Espionage Defense",
    flowZero: {
      status: "secure",
      text: "Enterprise Guard Ready",
      description: "Meets military-grade air-gap security guidelines. IP, patent code, and financial trade secrets remain exclusively local."
    },
    cloudCompetitor: {
      status: "danger",
      text: "Third-party Liability exposure",
      description: "Sensitive executive planning dictated on voice is routed through multi-tenant external server endpoints."
    }
  }
];

export const BENCHMARK_DATA: BenchmarkData[] = [
  { device: "FlowZero M3 Max (Local GPU)", latencyMs: 120, type: "local", efficiency: 98 },
  { device: "FlowZero Windows RTC (NVIDIA RTX 4080)", latencyMs: 95, type: "local", efficiency: 95 },
  { device: "FlowZero M1 Air (Local Neural)", latencyMs: 220, type: "local", efficiency: 90 },
  { device: "Cloud Dictation (Starlink connection)", latencyMs: 1450, type: "cloud", efficiency: 45 },
  { device: "Cloud Dictation (Fast 5G / Fiber)", latencyMs: 820, type: "cloud", efficiency: 60 },
  { device: "Cloud Dictation (Standard Hotel WiFi)", latencyMs: 2900, type: "cloud", efficiency: 25 }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    category: "privacy",
    question: "Do you collect, log, or train on any of my dictations?",
    answer: "No, absolutely not. Because FlowZero runs entirely local within sandboxed system memories, there is physically no cloud component or backend database listening to your voice. We cannot see, store, or share your text. Your input remains strictly yours."
  },
  {
    id: "faq-2",
    category: "technology",
    question: "How can it run without internet? Doesn't dictation require powerful AI servers?",
    answer: "FlowZero uses custom-quantized, hardware-accelerated deep learning models based on OpenAI's Whisper architectures. By optimizing weights to INT8 and FP16 precision, we have reduced the footprint so it resides cleanly inside your computer’s neural engine, Apple Silicon GPU, or NVIDIA CUDA cores, executing high-accuracy inference locally in milliseconds."
  },
  {
    id: "faq-3",
    category: "hardware",
    question: "What are the hardware requirements to run FlowZero?",
    answer: "For macOS, FlowZero runs beautifully on all Apple Silicon chips (M1, M2, M3, M4 series) and requires macOS 13 or newer, utilizing only ~1.5GB of unified memory. On Windows, it requires Windows 11 with an NVIDIA RTX GPU (for TensorRT speedpacks) or an Intel/AMD CPU with AVX2 instruction support. Linux requires Python/PyTorch CUDA support."
  },
  {
    id: "faq-4",
    category: "privacy",
    question: "How can I verify that FlowZero does not connect to the internet?",
    answer: "Since trust must be verifiable, we release FlowZero with fully reproducible builds. Anyone can parse our networking configuration, monitor outbound processes using standard local diagnostics (like Little Snitch, Wireshark, or Windows Firewall logs), or run the application in a fully air-gapped system. FlowZero will operate with 100% capacity and zero performance degradation."
  },
  {
    id: "faq-5",
    category: "licensing",
    question: "What is your pricing model? Is this another subscription SaaS?",
    answer: "No. FlowZero is sold as a perpetual, one-time purchase license. We believe that since the application consumes your local computing hardware instead of our cloud servers, you should pay once, own the software forever, and run as many transcriptions as your GPU allows without any monthly subscription sheets."
  }
];
