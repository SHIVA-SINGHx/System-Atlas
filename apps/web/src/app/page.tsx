'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Eye,
  Globe,
  Layers,
  Plus,
  Radio,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Zap,
  Building,
  Code2,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_TOPICS, ALL_SD_QUESTIONS } from '@/data/system-design-topics';
import { SYSTEM_DESIGN_PROBLEMS } from '@/data/system-design-problems';

const TERMINAL_SEQUENCES = [
  {
    cmd: '$ atlas interview "Design Instagram Feed"',
    lines: [
      { text: '→ Scope: 500M DAU · 50:1 Read/Write · <200ms feed p99', cls: 'text-sky-300' },
      { text: '→ Bottleneck: Celebrity fan-out (600M followers)', cls: 'text-amber-300' },
      { text: '→ Fix: Hybrid Fan-out on Write + Pull for Celebs', cls: 'text-teal-300' },
      { text: '✓ Direct S3 pre-signed upload + Redis Sorted Sets', cls: 'text-emerald-400 font-semibold' },
    ],
    badge: 'Strong answer: scope → math → hybrid fan-out',
  },
  {
    cmd: '$ atlas troubleshoot "Cache Stampede"',
    lines: [
      { text: '→ Symptom: Hot Redis TTL hits 0, 10k reqs slam Postgres', cls: 'text-sky-300' },
      { text: '→ Anti-pattern: Plain cache-aside without lock', cls: 'text-rose-400' },
      { text: '→ Fix: Singleflight mutex + probabilistic early refresh', cls: 'text-teal-300' },
      { text: '✓ Protect DB pool + add random TTL jitter', cls: 'text-emerald-400 font-semibold' },
    ],
    badge: 'Strong answer: detect → lock → jitter',
  },
  {
    cmd: '$ atlas design "TinyURL" --scale 100M/mo',
    lines: [
      { text: '→ Math: 3,850 avg read QPS · 33 GB Redis hot set', cls: 'text-sky-300' },
      { text: '→ Key Gen: Base62 7-char (3.52T keys) via KGS', cls: 'text-amber-300' },
      { text: '→ Redirect: 302 for analytics vs 301 for CDN offload', cls: 'text-teal-300' },
      { text: '✓ DynamoDB key-value store + Bloom filter', cls: 'text-emerald-400 font-semibold' },
    ],
    badge: 'Strong answer: Base62 → KGS → 33GB cache',
  },
];

const MARQUEE_ITEMS = [
  { label: 'Requirements & Capacity Math', icon: Calculator },
  { label: 'Anycast & Edge CDN', icon: Globe },
  { label: 'L4 vs L7 Load Balancing', icon: Layers },
  { label: 'Distributed Caching & Redis', icon: Zap },
  { label: 'Database Sharding & Replication', icon: Database },
  { label: 'Consistent Hashing', icon: Cpu },
  { label: 'Apache Kafka & Event Streams', icon: Radio },
  { label: 'CAP & PACELC Theorems', icon: Shield },
  { label: 'TinyURL Architecture', icon: Sparkles },
  { label: 'Instagram Hybrid Feed', icon: Briefcase },
  { label: 'YouTube HLS Streaming', icon: Eye },
  { label: 'WhatsApp WebSockets', icon: Terminal },
  { label: 'Uber H3 Geospatial', icon: Compass },
  { label: 'DSA & Graph Algorithms', icon: Code2 },
];

const TOPIC_ICON_MAP = {
  Compass,
  Calculator,
  Globe,
  Zap,
  Database,
  Cpu,
  Radio,
  Shield,
};

export default function LandingPage() {
  const [atlasMode, setAtlasMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'topics' | 'cases' | 'roadmap'>('topics');
  const [termIdx, setTermIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuickQ, setExpandedQuickQ] = useState<string | null>(null);

  // Sync interactive hero toggle with document class
  useEffect(() => {
    const root = document.documentElement;
    if (atlasMode) {
      root.classList.add('atlas-mode-on');
    } else {
      root.classList.remove('atlas-mode-on');
    }
    return () => root.classList.remove('atlas-mode-on');
  }, [atlasMode]);

  // Typing animation for hero terminal
  useEffect(() => {
    const current = TERMINAL_SEQUENCES[termIdx]!;
    const fullLen = current.cmd.length;
    setTypedChars(0);

    const typeTimer = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= fullLen) {
          clearInterval(typeTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 38);

    const rotateTimer = setTimeout(() => {
      setTermIdx((prev) => (prev + 1) % TERMINAL_SEQUENCES.length);
    }, 5200);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(rotateTimer);
    };
  }, [termIdx]);

  const activeTerm = TERMINAL_SEQUENCES[termIdx]!;

  // Live instant search across SD questions & case studies
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { questions: [], cases: [] };
    return {
      questions: ALL_SD_QUESTIONS.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.shortAnswer.toLowerCase().includes(q) ||
          item.topicTitle.toLowerCase().includes(q)
      ).slice(0, 6),
      cases: SYSTEM_DESIGN_PROBLEMS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.companies.some((c) => c.toLowerCase().includes(q))
      ).slice(0, 4),
    };
  }, [searchQuery]);

  const topicGroups = useMemo(() => {
    const groups: Record<string, typeof SYSTEM_DESIGN_TOPICS> = {};
    for (const t of SYSTEM_DESIGN_TOPICS) {
      if (!groups[t.group]) groups[t.group] = [];
      groups[t.group]!.push(t);
    }
    return Object.entries(groups);
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2] overflow-x-hidden">
      <Navigation />

      <main className="flex-1">
        {/* Ambient radial highlight when Atlas Interview Mode is ON */}
        <div
          className={`fixed top-0 left-1/2 -translate-x-1/2 w-[760px] h-[420px] rounded-full blur-[140px] pointer-events-none -z-10 transition-opacity duration-700 ${
            atlasMode ? 'opacity-100 bg-sky-500/20' : 'opacity-40 bg-sky-500/10'
          }`}
        />

        {/* 1. KINETIC HERO WITH EMBEDDED INTERACTIVE TOGGLE SWITCH */}
        <section className="max-w-[1180px] mx-auto px-5 pt-16 sm:pt-24 pb-8 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-slate-300 text-xs sm:text-[13px] font-medium mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_0_4px_rgba(56,189,248,0.22)] animate-pulse" />
            Free &amp; Open · System Design + DSA Platform
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="relative"
          >
            <h1 className="font-head font-semibold text-white text-[clamp(40px,7.8vw,104px)] leading-[0.98] tracking-[-0.035em] select-none">
              <span className="block sm:whitespace-nowrap">
                Crack y
                <span className="relative inline-block mx-0.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={atlasMode}
                    aria-label="Toggle architecture spotlight mode"
                    onClick={() => setAtlasMode(!atlasMode)}
                    className={`sw-toggle ${atlasMode ? 'on' : ''}`}
                  >
                    <i />
                  </button>
                  {/* Handwritten annotation arrow */}
                  <span
                    className="hidden lg:block absolute -top-11 -right-36 pointer-events-none select-none text-slate-400"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 40 46"
                      className="w-10 h-10 -ml-2 mt-3 inline-block rotate-[10deg] text-slate-400"
                    >
                      <path
                        d="M28 44 C 30 30, 24 16, 14 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M14 6 l 1 12 M14 6 l 11 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <em className="font-hand text-[26px] not-italic text-slate-300 -rotate-12 inline-block ml-1 -translate-y-4">
                      {atlasMode ? 'mode active!' : 'flip the switch'}
                    </em>
                  </span>
                </span>
                ur
              </span>
              <span className="block sm:whitespace-nowrap mt-1">
                System{' '}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                  Design
                </span>{' '}
                interview.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-7 text-[clamp(16px,1.5vw,19px)] text-slate-400 max-w-[650px] leading-relaxed"
          >
            8 FAANG architecture blueprints, an interactive 8-phase roadmap from functional requirements to CAP theorem, real interview Q&amp;As, and live DSA visualizers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/interviews"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#07080d] font-bold text-[15px] transition hover:shadow-[0_0_0_6px_rgba(56,189,248,0.22),0_12px_36px_rgba(56,189,248,0.35)] hover:-translate-y-0.5"
            >
              <Briefcase className="w-4 h-4" /> Explore Case Studies
            </Link>
            <a
              href="#topics"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/30 text-white font-semibold text-[15px] transition hover:-translate-y-0.5"
            >
              Browse SD topics <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </section>

        {/* 2. 3D PERSPECTIVE STAGE (ARCHITECTURE FLOW + ANIMATED TERMINAL + FLOATING STATS) */}
        <section className="max-w-[1180px] mx-auto px-5 pt-6 pb-8">
          <div id="stage" className="atlas-stage relative lg:h-[520px] flex flex-col lg:block items-center gap-5">
            {/* Left 3D Tilted Card: Animated Live System Topology */}
            <div className="stage-card-left w-full max-w-[460px] lg:w-[440px] lg:absolute lg:top-2 lg:left-[5%] rounded-[24px] border border-white/15 bg-[#0d1017] p-5 shadow-[0_35px_90px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    High-Scale Blueprint · Live Flow
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  p99 &lt; 12ms
                </span>
              </div>

              {/* Animated SVG Architecture Flow */}
              <div className="rounded-2xl bg-[#07080d] border border-white/10 p-4">
                <svg viewBox="0 0 380 210" className="w-full h-auto" aria-label="Animated system architecture flow">
                  {/* Animated flow lines */}
                  <line x1="70" y1="45" x2="155" y2="45" stroke="#38bdf8" strokeWidth="2" className="animate-flow-line" />
                  <line x1="225" y1="45" x2="310" y2="45" stroke="#2dd4bf" strokeWidth="2" className="animate-flow-line" />
                  <line x1="190" y1="68" x2="110" y2="140" stroke="#38bdf8" strokeWidth="2" className="animate-flow-line" />
                  <line x1="190" y1="68" x2="270" y2="140" stroke="#818cf8" strokeWidth="2" className="animate-flow-line" />

                  {/* Client Node */}
                  <rect x="10" y="22" width="70" height="44" rx="10" fill="#10131c" stroke="#38bdf8" strokeOpacity="0.5" />
                  <text x="45" y="42" textAnchor="middle" fill="#f4f4f2" fontSize="10" fontWeight="700">Client</text>
                  <text x="45" y="56" textAnchor="middle" fill="#949ba8" fontSize="8">Web / App</text>

                  {/* CDN / LB Node */}
                  <rect x="148" y="20" width="84" height="48" rx="10" fill="#10131c" stroke="#2dd4bf" strokeOpacity="0.7" />
                  <text x="190" y="41" textAnchor="middle" fill="#2dd4bf" fontSize="10" fontWeight="700">CDN + L7 LB</text>
                  <text x="190" y="55" textAnchor="middle" fill="#949ba8" fontSize="8">Anycast Edge</text>

                  {/* Gateway Node */}
                  <rect x="298" y="22" width="74" height="44" rx="10" fill="#10131c" stroke="#38bdf8" strokeOpacity="0.5" />
                  <text x="335" y="42" textAnchor="middle" fill="#f4f4f2" fontSize="10" fontWeight="700">Gateway</text>
                  <text x="335" y="56" textAnchor="middle" fill="#949ba8" fontSize="8">Rate Limit</text>

                  {/* Redis Cluster */}
                  <rect x="42" y="138" width="125" height="52" rx="12" fill="#0d1722" stroke="#38bdf8" />
                  <text x="104" y="160" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700">Redis Cluster</text>
                  <text x="104" y="175" textAnchor="middle" fill="#949ba8" fontSize="8">LRU Hot Cache · 95% Hit</text>

                  {/* Sharded DB */}
                  <rect x="212" y="138" width="132" height="52" rx="12" fill="#121324" stroke="#818cf8" />
                  <text x="278" y="160" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700">Sharded DB</text>
                  <text x="278" y="175" textAnchor="middle" fill="#949ba8" fontSize="8">Consistent Hashing</text>
                </svg>
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Read: 58k QPS</span>
                <span className="text-teal-400">● 99.99% Uptime</span>
              </div>
            </div>

            {/* Right 3D Tilted Card: Animated Interview Terminal */}
            <div className="stage-card-right w-full max-w-[490px] lg:w-[490px] lg:absolute lg:top-14 lg:right-[4%] rounded-[24px] border border-white/15 bg-[#0b0d13] shadow-[0_35px_90px_rgba(0,0,0,0.85)] overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#11141e]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <em className="not-italic font-mono text-[11px] text-slate-400">you@system-atlas: ~</em>
                <span className="text-[10px] font-mono text-sky-400">live</span>
              </div>

              {/* Terminal Body */}
              <div className="p-5 min-h-[250px] font-mono text-xs sm:text-[13px] leading-relaxed flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="text-white font-semibold">
                    {activeTerm.cmd.slice(0, typedChars)}
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-sky-400 animate-pulse" />
                  </div>

                  {typedChars >= activeTerm.cmd.length * 0.4 && (
                    <div className="space-y-1.5 pt-1">
                      {activeTerm.lines.map((line, idx) => (
                        <motion.div
                          key={`${termIdx}-${idx}`}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.28, delay: idx * 0.22 }}
                          className={line.cls}
                        >
                          {line.text}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Term Check Pill */}
                <div className="mt-5 inline-flex items-center gap-2 self-start px-3.5 py-2 rounded-full bg-gradient-to-r from-sky-400 to-teal-300 text-[#07080d] font-sans text-xs font-bold shadow-[0_10px_30px_-8px_rgba(56,189,248,0.65)]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {activeTerm.badge}
                </div>
              </div>
            </div>

            {/* Bottom Floating Frosted Stats Bar */}
            <div className="lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 w-full max-w-[660px] rounded-[18px] border border-white/15 bg-[#0e111a]/90 backdrop-blur-md grid grid-cols-2 sm:grid-cols-4 overflow-hidden shadow-2xl">
              <div className="p-4 text-center border-b sm:border-b-0 border-r border-white/10">
                <b className="font-head text-2xl sm:text-[26px] text-white block leading-none">8</b>
                <span className="text-[12px] text-slate-400 mt-1 block">roadmap phases</span>
              </div>
              <div className="p-4 text-center border-b sm:border-b-0 sm:border-r border-white/10">
                <b className="font-head text-2xl sm:text-[26px] text-sky-400 block leading-none">{SYSTEM_DESIGN_PROBLEMS.length}</b>
                <span className="text-[12px] text-slate-400 mt-1 block">FAANG blueprints</span>
              </div>
              <div className="p-4 text-center border-r border-white/10">
                <b className="font-head text-2xl sm:text-[26px] text-teal-400 block leading-none">{ALL_SD_QUESTIONS.length}+</b>
                <span className="text-[12px] text-slate-400 mt-1 block">answered Q&amp;As</span>
              </div>
              <div className="p-4 text-center">
                <b className="font-head text-2xl sm:text-[26px] text-indigo-400 block leading-none">13</b>
                <span className="text-[12px] text-slate-400 mt-1 block">DSA tracks</span>
              </div>
            </div>

            <span className="hidden lg:block font-hand text-[24px] text-slate-400 absolute top-[350px] left-[12%] -rotate-6 pointer-events-none">
              ↑ Interactive architecture &amp; live terminal
            </span>
          </div>
        </section>

        {/* 3. INFINITE MARQUEE STRIP */}
        <div className="atlas-marquee my-12 py-2" aria-hidden="true">
          <div className="atlas-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/10 bg-[#10131c] text-slate-300 text-xs sm:text-[13px] font-medium whitespace-nowrap"
                >
                  <Icon className="w-4 h-4 text-sky-400" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* 4. WHAT'S INSIDE — INTERACTIVE TABBED SHOWCASE */}
        <section className="max-w-[1180px] mx-auto px-5 pt-12 pb-8">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 block mb-2.5">
              What&apos;s inside
            </span>
            <h2 className="font-head text-[clamp(30px,4.8vw,54px)] font-semibold text-white">
              Everything you need to crack the round.
            </h2>
          </div>

          {/* Pill Tab Switcher */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full border border-white/15 bg-[#10131c]" role="tablist">
              {[
                { id: 'topics', label: 'SD Topics & Q&As', icon: BookOpen },
                { id: 'cases', label: 'FAANG Case Studies', icon: Briefcase },
                { id: 'roadmap', label: '8-Phase Roadmap', icon: Compass },
              ].map((tab) => {
                const active = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id as 'topics' | 'cases' | 'roadmap')}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-white text-[#07080d] shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Tab Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="rounded-[28px] border border-white/15 bg-gradient-to-br from-[#131722] to-[#0a0c12] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {activeTab === 'topics' && (
                <>
                  <div className="space-y-4">
                    <h3 className="font-head text-2xl sm:text-4xl font-semibold text-white">
                      Every system design concept, answered clearly.
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                      Curated from Grokking System Design, Interviewing.io, and HelloInterview. Each question gives you the short summary, real-world analogy, production numbers, and what to say aloud.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        Short answer, plain-English intuition, and real example
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        Interactive 3D Flashcards + Accordion Q&amp;A modes
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        Beginner, Intermediate, and Advanced difficulty tiers
                      </li>
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/learn"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#07080d] font-bold text-sm hover:shadow-[0_0_0_4px_rgba(56,189,248,0.25)] transition"
                      >
                        Explore SD Topics <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Visual Preview */}
                  <div className="rounded-[20px] border border-white/10 bg-[radial-gradient(circle_at_70%_20%,rgba(56,189,248,0.18),transparent_60%),#080a0f] p-6 space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full bg-sky-500/15 text-sky-300 text-xs font-semibold">
                      Distributed Caching · Scenario
                    </span>
                    <div className="font-head text-lg sm:text-xl font-bold text-white leading-snug">
                      A hot Redis key expires and 10,000 requests slam Postgres simultaneously. How do you prevent this?
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#121520] p-3.5 text-xs sm:text-sm text-slate-300">
                      <i className="not-italic block font-mono text-[10px] uppercase tracking-wider text-teal-300 mb-1">
                        Short Answer
                      </i>
                      Use a singleflight mutex lock so only one worker recomputes from DB, plus random TTL jitter and probabilistic early refresh.
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#121520]/70 p-3.5 text-xs sm:text-sm text-slate-400">
                      <i className="not-italic block font-mono text-[10px] uppercase tracking-wider text-sky-300 mb-1">
                        Say it in the interview
                      </i>
                      &ldquo;To eliminate thundering herds, I put a Go singleflight / Redis SET NX guard around cache misses...&rdquo;
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'cases' && (
                <>
                  <div className="space-y-4">
                    <h3 className="font-head text-2xl sm:text-4xl font-semibold text-white">
                      FAANG Case Studies built step-by-step.
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                      Practice TinyURL, Instagram, YouTube, WhatsApp, Uber, Google Drive, Rate Limiter, and Notification Engine using the exact 6-tab engineering workbench.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                        Requirements Scope + QPS &amp; 5-Year Capacity Math
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                        Interactive Diagrams, API Contracts &amp; Database Schemas
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                        Deep-Dive Bottlenecks + Senior/Staff Rubric &amp; Red Flags
                      </li>
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/interviews"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#07080d] font-bold text-sm hover:shadow-[0_0_0_4px_rgba(45,212,191,0.25)] transition"
                      >
                        Open Case Studies <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Visual Preview: Glowing Readiness Orb & Bars */}
                  <div className="rounded-[20px] border border-white/10 bg-[radial-gradient(circle_at_70%_20%,rgba(45,212,191,0.18),transparent_60%),#080a0f] p-6 flex flex-col sm:flex-row items-center gap-6">
                    <div
                      className="w-32 h-32 rounded-full grid place-items-center shrink-0 animate-orb-breath"
                      style={{
                        background:
                          'radial-gradient(closest-side, #080a0f 77%, transparent 80%), conic-gradient(#38bdf8 86%, rgba(255,255,255,0.08) 0)',
                      }}
                    >
                      <div className="text-center">
                        <b className="font-head text-3xl text-white block leading-none">86%</b>
                        <small className="text-[11px] text-slate-400">L5/L6 bar</small>
                      </div>
                    </div>

                    <ul className="w-full space-y-3 text-xs text-slate-300">
                      <li>
                        <div className="flex justify-between mb-1">
                          <span>Scope &amp; Capacity Math</span>
                          <span className="font-mono text-sky-400">95%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-sky-400 to-teal-300" />
                        </div>
                      </li>
                      <li>
                        <div className="flex justify-between mb-1">
                          <span>Sharding &amp; Caching Flow</span>
                          <span className="font-mono text-teal-400">88%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-sky-400 to-teal-300" />
                        </div>
                      </li>
                      <li>
                        <div className="flex justify-between mb-1">
                          <span>Bottlenecks &amp; SPOF Trade-offs</span>
                          <span className="font-mono text-indigo-400">80%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
                        </div>
                      </li>
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'roadmap' && (
                <>
                  <div className="space-y-4">
                    <h3 className="font-head text-2xl sm:text-4xl font-semibold text-white">
                      A clear 8-phase roadmap from zero to Staff.
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                      Stop jumping blindly between random blogs. Follow a structured vertical timeline starting with functional requirements and ending at distributed consensus and 45-minute delivery.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                        Track completion step-by-step across all 8 phases
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                        Choose role focus: Beginner, Backend L5, or Staff Architect
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                        Includes back-of-the-envelope formulas &amp; senior tips
                      </li>
                    </ul>
                    <div className="pt-2">
                      <Link
                        href="/learn/roadmap"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#07080d] font-bold text-sm hover:shadow-[0_0_0_4px_rgba(129,140,248,0.25)] transition"
                      >
                        Open Roadmap <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Visual Preview: Mini Timeline */}
                  <div className="rounded-[20px] border border-white/10 bg-[radial-gradient(circle_at_70%_20%,rgba(129,140,248,0.18),transparent_60%),#080a0f] p-6 space-y-3">
                    {[
                      { num: '01', title: 'Foundations, Requirements & QPS Math', tag: 'Done', color: 'text-emerald-400 bg-emerald-500/15' },
                      { num: '02', title: 'DNS, Anycast, CDN & L4/L7 Load Balancers', tag: 'Done', color: 'text-emerald-400 bg-emerald-500/15' },
                      { num: '03', title: 'Sharding, Replication & Consistent Hashing', tag: 'Active', color: 'text-sky-300 bg-sky-500/15' },
                      { num: '08', title: '4-Step FAANG 45-Min Delivery Framework', tag: 'Goal', color: 'text-indigo-300 bg-indigo-500/15' },
                    ].map((s) => (
                      <div key={s.num} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-white/10 bg-[#11141e]">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-sky-400 w-6">{s.num}</span>
                          <span className="text-xs sm:text-sm font-semibold text-white">{s.title}</span>
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${s.color}`}>
                          {s.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 5. THREE STEPS TO INTERVIEW-READY */}
        <section className="max-w-[1180px] mx-auto px-5 pt-16 pb-6">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 block mb-2.5">
              How it works
            </span>
            <h2 className="font-head text-[clamp(30px,4.8vw,54px)] font-semibold text-white">
              Three steps to interview-ready.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: '01',
                title: 'Follow the roadmap',
                desc: 'Start from functional requirements and QPS math, then master caching, sharding, Kafka, and CAP.',
                href: '/learn/roadmap',
                icon: Compass,
              },
              {
                num: '02',
                title: 'Study core Q&As',
                desc: 'Practice topic-wise questions using accordion breakdowns and 3D active-recall flashcards.',
                href: '/learn',
                icon: BookOpen,
              },
              {
                num: '03',
                title: 'Crack case studies',
                desc: 'Walk through TinyURL, Instagram, YouTube, WhatsApp, and Uber with FAANG evaluation rubrics.',
                href: '/interviews',
                icon: Briefcase,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <Link
                  key={step.num}
                  href={step.href}
                  className="group relative rounded-[24px] border border-white/15 bg-[#10131c] p-7 flex flex-col gap-3 overflow-hidden transition-all duration-300 hover:border-sky-400/50 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(56,189,248,0.3)]"
                >
                  <span className="font-head text-[72px] font-bold text-white/[0.04] tracking-tighter absolute top-1 right-5 pointer-events-none select-none">
                    {step.num}
                  </span>
                  <div className="w-11 h-11 rounded-[14px] bg-sky-500/15 text-sky-400 grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <b className="font-head text-xl text-white mt-1">{step.title}</b>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 mt-auto pt-3">
                    Go <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 6. PICK A TOPIC — PREPSHACK TOPIC GRID + LIVE QUESTION SEARCH + CASE STUDIES */}
        <section id="topics" className="max-w-[1180px] mx-auto px-5 pt-20 pb-8 scroll-mt-24">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 block mb-2.5">
              System Design Prep
            </span>
            <h2 className="font-head text-[clamp(30px,4.8vw,54px)] font-semibold text-white">
              Pick a topic or case study.
            </h2>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search System Design Q&As & case studies — try "consistent hashing", "instagram", or "stampede"'
                aria-label="Search System Design questions and topics"
                className="w-full pl-12 pr-5 py-3.5 rounded-full bg-[#10131c] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)] transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs text-slate-400 hover:text-white px-2 py-1"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Instant Search Results if User Types */}
          {searchQuery.trim() && (
            <div className="mb-12 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-sky-400">
                Search Results ({searchResults.questions.length} Q&amp;As · {searchResults.cases.length} Case Studies)
              </div>

              {searchResults.questions.length === 0 && searchResults.cases.length === 0 && (
                <div className="p-8 rounded-2xl border border-white/10 bg-[#10131c] text-center text-sm text-slate-400">
                  No matching System Design questions or blueprints found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}

              {searchResults.cases.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {searchResults.cases.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/interviews/${c.slug}`}
                      className="atlas-card atlas-card-hover p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="text-[10px] font-mono text-teal-300 uppercase">{c.companies.join(' · ')}</span>
                        <b className="block text-sm text-white mt-0.5">{c.title}</b>
                      </div>
                      <ArrowRight className="w-4 h-4 text-sky-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}

              {searchResults.questions.map((q) => {
                const open = expandedQuickQ === q.id;
                return (
                  <div key={q.id} className="rounded-2xl border border-white/10 bg-[#10131c] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedQuickQ(open ? null : q.id)}
                      className="w-full p-4 text-left flex items-start justify-between gap-4 hover:bg-white/[0.02]"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">
                            {q.topicTitle}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">{q.difficulty}</span>
                        </div>
                        <div className="font-head text-sm sm:text-base font-semibold text-white">{q.question}</div>
                      </div>
                      <ArrowRight className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-90 text-sky-400' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-4 pb-4 pt-1 border-t border-white/10 space-y-2 text-xs sm:text-sm text-slate-300">
                        <div>
                          <span className="font-mono text-[10px] uppercase text-sky-400 block">Short Answer</span>
                          {q.shortAnswer}
                        </div>
                        <div className="text-teal-300 text-xs">
                          <b>Interview Tip:</b> {q.interviewTip}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Grouped Topic Grids (Exact PrepShack Style with 3-tier lvbar) */}
          <div className="space-y-8">
            {topicGroups.map(([groupName, topics]) => (
              <div key={groupName}>
                <div className="atlas-group-title font-mono text-xs uppercase tracking-[0.12em] text-teal-300 mb-3.5">
                  {groupName}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {topics.map((topic) => {
                    const Icon = TOPIC_ICON_MAP[topic.iconName];
                    const totalQ =
                      topic.levelCounts.beginner +
                      topic.levelCounts.intermediate +
                      topic.levelCounts.advanced;
                    const bPct = (topic.levelCounts.beginner / totalQ) * 100;
                    const iPct = (topic.levelCounts.intermediate / totalQ) * 100;
                    const aPct = (topic.levelCounts.advanced / totalQ) * 100;

                    return (
                      <Link
                        key={topic.slug}
                        href={`/learn/${topic.slug}`}
                        className="atlas-card atlas-card-hover p-4 flex items-center gap-3.5 group"
                      >
                        <span className="w-11 h-11 rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-300 grid place-items-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <b className="font-head text-base font-semibold text-white block truncate group-hover:text-sky-300 transition">
                            {topic.title}
                          </b>
                          <small className="text-xs text-slate-400 block">
                            {topic.lessons.length} guides · {topic.questions.length} Q&amp;As
                          </small>
                          {/* 3-segment Level Bar */}
                          <span className="h-1 bg-white/[0.06] rounded-full mt-2 flex overflow-hidden">
                            <i style={{ width: `${bPct}%` }} className="bg-emerald-300 block h-full" />
                            <i style={{ width: `${iPct}%` }} className="bg-sky-400 block h-full" />
                            <i style={{ width: `${aPct}%` }} className="bg-indigo-400 block h-full" />
                          </span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* FAANG Case Studies Group */}
            <div>
              <div className="atlas-group-title font-mono text-xs uppercase tracking-[0.12em] text-sky-300 mb-3.5">
                FAANG System Design Case Studies
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SYSTEM_DESIGN_PROBLEMS.map((prob) => (
                  <Link
                    key={prob.slug}
                    href={`/interviews/${prob.slug}`}
                    className="atlas-card atlas-card-hover p-4 flex flex-col justify-between gap-3 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            prob.difficulty === 'EASY'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : prob.difficulty === 'MEDIUM'
                              ? 'bg-sky-500/15 text-sky-300'
                              : 'bg-indigo-500/15 text-indigo-300'
                          }`}
                        >
                          {prob.difficulty}
                        </span>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1 truncate">
                          <Building className="w-3 h-3" /> {prob.companies.slice(0, 2).join(', ')}
                        </span>
                      </div>
                      <b className="font-head text-[15px] font-semibold text-white block leading-snug group-hover:text-sky-300 transition">
                        {prob.title.replace('Design ', '')}
                      </b>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/[0.06]">
                      <span>{prob.estimations.readWriteRatio}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-sky-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* DSA Quick Banner */}
            <div>
              <div className="atlas-group-title font-mono text-xs uppercase tracking-[0.12em] text-indigo-300 mb-3.5">
                Data Structures &amp; Algorithms Track
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Link href="/dsa" className="atlas-card atlas-card-hover p-4 flex items-center gap-3.5 group">
                  <span className="w-11 h-11 rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300 grid place-items-center shrink-0">
                    <Code2 className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <b className="font-head text-base font-semibold text-white block">13 DSA Topics</b>
                    <small className="text-xs text-slate-400 block">C++, Java, Python, JS + dry runs</small>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-300 group-hover:translate-x-1 transition-all" />
                </Link>

                <Link href="/dsa/visualizer" className="atlas-card atlas-card-hover p-4 flex items-center gap-3.5 group">
                  <span className="w-11 h-11 rounded-xl border border-teal-500/25 bg-teal-500/10 text-teal-300 grid place-items-center shrink-0">
                    <Eye className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <b className="font-head text-base font-semibold text-white block">Algorithm Visualizer</b>
                    <small className="text-xs text-slate-400 block">10 interactive step animators</small>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-300 group-hover:translate-x-1 transition-all" />
                </Link>

                <Link href="/dsa/practice" className="atlas-card atlas-card-hover p-4 flex items-center gap-3.5 group">
                  <span className="w-11 h-11 rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-300 grid place-items-center shrink-0">
                    <Terminal className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <b className="font-head text-base font-semibold text-white block">Safe Practice Sandbox</b>
                    <small className="text-xs text-slate-400 block">Isolated code execution &amp; tests</small>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 group-hover:translate-x-1 transition-all" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ ACCORDION */}
        <section className="max-w-[820px] mx-auto px-5 pt-16 pb-8">
          <div className="text-center mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-teal-300 block mb-2.5">
              FAQ
            </span>
            <h2 className="font-head text-[clamp(28px,4.5vw,46px)] font-semibold text-white">
              Any questions?
            </h2>
          </div>

          <div className="space-y-2.5">
            {[
              {
                q: 'How should a beginner start System Design here?',
                a: 'Start with the 8-Phase Roadmap (/learn/roadmap) at Phase 1 (Functional vs Non-Functional Requirements and QPS Math), then read Networking & Caching Q&As before tackling TinyURL and Instagram.',
              },
              {
                q: 'What makes the System Design Case Studies interview-ready?',
                a: 'Every case study follows the 45-minute FAANG delivery structure: Requirements Scope, Capacity Math, High-Level Diagram, API Design, Database Schema, and Deep-Dive Bottlenecks + Red Flags.',
              },
              {
                q: 'Does System Atlas also cover DSA and coding practice?',
                a: 'Yes! You get a complete 13-topic DSA curriculum with C++/Java/Python/JS code, a 10-category interactive execution visualizer, and a sandboxed code practice arena.',
              },
              {
                q: 'Are external learning resources curated safely?',
                a: 'Yes. The Resource Library cites top papers, engineering blogs, and courses with verified source attribution, and the admin ingestion pipeline enforces SSRF guards and editorial review.',
              },
            ].map((item, idx) => (
              <details
                key={idx}
                className="group rounded-[18px] border border-white/15 bg-[#10131c] px-5 open:border-sky-400/40 transition"
              >
                <summary className="cursor-pointer list-none py-5 flex items-center justify-between gap-4 font-head text-base sm:text-lg font-semibold text-white">
                  {item.q}
                  <Plus className="w-4 h-4 text-sky-400 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-5 text-sm text-slate-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 8. FINAL CTA BAND */}
        <section className="max-w-[1180px] mx-auto px-5 py-12">
          <div className="rounded-[28px] border border-sky-500/30 bg-[radial-gradient(circle_at_15%_50%,rgba(56,189,248,0.18),transparent_55%),#0d1017] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-head text-2xl sm:text-4xl font-semibold text-white">
                Your next architecture interview starts here.
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Built with real-world distributed systems architecture, zero fluff, and everything needed for L4–L6 roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/learn/roadmap"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#07080d] font-bold text-sm hover:shadow-[0_0_0_5px_rgba(56,189,248,0.25)] transition"
              >
                Start Roadmap <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/interviews"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-white font-semibold text-sm transition"
              >
                Case Studies
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#05060a] mt-10 py-10 px-5 text-sm text-slate-400">
        <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-head text-lg font-bold text-white">
              System<span className="text-sky-400">Atlas</span>
            </span>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Full-stack System Design, Architecture &amp; DSA Interview Preparation Platform.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs">
            <Link href="/learn" className="hover:text-white transition">SD Topics</Link>
            <Link href="/learn/roadmap" className="hover:text-white transition">Roadmap</Link>
            <Link href="/interviews" className="hover:text-white transition">Case Studies</Link>
            <Link href="/dsa" className="hover:text-white transition">DSA Hub</Link>
            <Link href="/dsa/visualizer" className="hover:text-white transition">Visualizer</Link>
            <Link href="/resources" className="hover:text-white transition">Resources</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
