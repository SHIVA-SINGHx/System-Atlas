'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  AlertTriangle,
  Cpu,
  Database,
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Play,
  Layers,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_PROBLEMS } from '@/data/system-design-problems';

export default function InterviewProblemWorkspace({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const problem = SYSTEM_DESIGN_PROBLEMS.find((p) => p.slug === slug);

  const [activeTab, setActiveTab] = useState<
    'requirements' | 'estimations' | 'architecture' | 'api' | 'data' | 'deepdives'
  >('requirements');
  const [flowMode, setFlowMode] = useState<'read' | 'write'>('read');
  const [copied, setCopied] = useState(false);
  const [expandedDeepDive, setExpandedDeepDive] = useState<number | null>(0);

  if (!problem) {
    return (
      <div className="min-h-screen flex flex-col text-[#f4f4f2]">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-head text-2xl font-bold text-white mb-2">Case Study Not Found</h1>
          <p className="text-slate-400 text-sm mb-4">
            The requested system design blueprint does not exist.
          </p>
          <Link
            href="/interviews"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#07080d] text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const copyDiagram = () => {
    navigator.clipboard.writeText(problem.architecture.diagram);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'requirements', label: '1. Requirements' },
    { id: 'estimations', label: '2. Capacity Math' },
    { id: 'architecture', label: '3. Architecture' },
    { id: 'api', label: '4. API Design' },
    { id: 'data', label: '5. Data Model' },
    { id: 'deepdives', label: '6. Deep Dives & Rubric' },
  ] as const;

  const activeFlowSteps =
    flowMode === 'read' ? problem.architecture.readFlow : problem.architecture.writeFlow;

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2]">
      <Navigation />

      <main className="flex-1 max-w-[1120px] mx-auto px-5 py-8 w-full">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <Link
                href="/interviews"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-sky-400 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All Case Studies
              </Link>
              <span className="text-slate-600">/</span>
              <span
                className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  problem.difficulty === 'EASY'
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : problem.difficulty === 'MEDIUM'
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'bg-indigo-500/15 text-indigo-300'
                }`}
              >
                {problem.difficulty}
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-slate-500" /> {problem.companies.join(', ')}
              </span>
            </div>

            <Link
              href="/learn/roadmap"
              className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-white/15 bg-[#10131c] hover:bg-white/[0.06] text-slate-200 transition"
            >
              Roadmap Guide
            </Link>
          </div>

          <h1 className="font-head text-3xl sm:text-4xl font-semibold text-white">
            {problem.title}
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-3xl">{problem.subtitle}</p>
        </motion.div>

        {/* Pill Tab Switcher */}
        <div className="mb-7 overflow-x-auto pb-1">
          <div className="inline-flex gap-1 p-1.5 rounded-full border border-white/15 bg-[#10131c]">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-white text-[#07080d] shadow-sm font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {/* TAB 1: REQUIREMENTS */}
            {activeTab === 'requirements' && (
              <div className="space-y-5">
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-4">
                  <h2 className="font-head text-lg font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-400" /> Functional Requirements (What it does)
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {problem.requirements.functional.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 flex items-center justify-center font-mono text-[11px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-4">
                  <h2 className="font-head text-lg font-semibold text-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-teal-300" /> Non-Functional Requirements (SLAs &amp; Scale)
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {problem.requirements.nonFunctional.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[22px] border border-white/10 bg-[#10131c] p-6 space-y-3">
                  <h2 className="font-head text-base font-semibold text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> Clarifications &amp; Out of Scope
                  </h2>
                  <ul className="space-y-1.5 text-sm text-slate-400 list-disc pl-5">
                    {problem.requirements.outOfScope.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 2: ESTIMATIONS */}
            {activeTab === 'estimations' && (
              <div className="space-y-5">
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6">
                  <h2 className="font-head text-lg font-semibold text-white mb-3">
                    Back-of-the-Envelope Assumptions
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                    {problem.estimations.assumptions.map((assump, idx) => (
                      <li key={idx}>{assump}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl border border-white/15 bg-[#10131c] space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                      Traffic Throughput (QPS)
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Average Write:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.trafficQps.averageWrite}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Peak Write:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.trafficQps.peakWrite}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Average Read:</span>
                        <span className="font-mono text-teal-300 font-semibold text-right">
                          {problem.estimations.trafficQps.averageRead}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Peak Read:</span>
                        <span className="font-mono text-teal-300 font-semibold text-right">
                          {problem.estimations.trafficQps.peakRead}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl border border-white/15 bg-[#10131c] space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-teal-300">
                      Storage Capacity Math
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Record Size:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.storage.perRecord}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Daily Storage:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.storage.daily}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">5-Year Footprint:</span>
                        <span className="font-mono text-indigo-300 font-semibold text-right">
                          {problem.estimations.storage.fiveYear}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl border border-white/15 bg-[#10131c] space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-300">
                      Network Bandwidth
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                        <span className="text-slate-400">Ingress:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.bandwidth.incoming}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-400">Egress:</span>
                        <span className="font-mono text-white font-semibold text-right">
                          {problem.estimations.bandwidth.outgoing}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl border border-white/15 bg-[#10131c] space-y-2">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                      Cache RAM Sizing (80/20 Rule)
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {problem.estimations.cacheMemory.eightyTwentyRule}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ARCHITECTURE (WITH ANIMATED INTERACTIVE REQUEST PIPELINE) */}
            {activeTab === 'architecture' && (
              <div className="space-y-6">
                {/* Animated Interactive Request Flow Pipeline */}
                <div className="rounded-[22px] border border-sky-500/30 bg-[#10131c] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                        Interactive Flow Animator
                      </span>
                      <h2 className="font-head text-lg font-semibold text-white">
                        Live {flowMode === 'read' ? 'Read Path' : 'Write Path'} Packet Execution
                      </h2>
                    </div>

                    <div className="inline-flex p-1 rounded-full border border-white/15 bg-[#080a0f]">
                      <button
                        type="button"
                        onClick={() => setFlowMode('read')}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                          flowMode === 'read' ? 'bg-teal-400 text-[#07080d]' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Read Flow
                      </button>
                      <button
                        type="button"
                        onClick={() => setFlowMode('write')}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                          flowMode === 'write' ? 'bg-sky-400 text-[#07080d]' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Write Flow
                      </button>
                    </div>
                  </div>

                  {/* Animated Nodes Step-by-Step */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeFlowSteps.map((step, idx) => (
                      <motion.div
                        key={`${flowMode}-${idx}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.08 }}
                        className="p-4 rounded-xl border border-white/10 bg-[#080a0f] flex items-start gap-3 relative"
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold shrink-0 ${
                            flowMode === 'read'
                              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                              : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed">{step.replace(/^\d+\.\s*/, '')}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* ASCII Architecture Diagram */}
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                      End-to-End Architecture Diagram
                    </span>
                    <button
                      type="button"
                      onClick={copyDiagram}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/15 bg-[#080a0f] text-slate-300 hover:text-white transition"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy Diagram'}
                    </button>
                  </div>

                  <pre className="font-mono text-xs sm:text-sm text-sky-200 overflow-x-auto p-4 rounded-xl bg-[#07080d] border border-white/10 leading-snug">
                    {problem.architecture.diagram}
                  </pre>
                </div>

                {/* Components Legend */}
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-4">
                  <h3 className="font-head text-base font-semibold text-white">
                    Core Component Responsibilities
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {problem.architecture.components.map((c, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/10 bg-[#080a0f] space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-head text-sm font-semibold text-white">{c.name}</span>
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300">
                            {c.tech}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{c.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: API DESIGN */}
            {activeTab === 'api' && (
              <div className="space-y-4">
                {problem.apiDesign.map((api, idx) => (
                  <div key={idx} className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                          api.method === 'GET'
                            ? 'bg-teal-500/15 text-teal-300'
                            : 'bg-sky-500/15 text-sky-300'
                        }`}
                      >
                        {api.method}
                      </span>
                      <span className="font-mono text-sm text-white font-semibold">{api.endpoint}</span>
                    </div>

                    <p className="text-xs text-slate-400">{api.description}</p>

                    {api.requestBody && (
                      <div className="space-y-1">
                        <div className="font-mono text-[10px] uppercase text-slate-400">Request</div>
                        <pre className="font-mono text-xs bg-[#07080d] p-3.5 rounded-xl border border-white/10 text-slate-300 overflow-x-auto">
                          {api.requestBody}
                        </pre>
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="font-mono text-[10px] uppercase text-teal-300">Response</div>
                      <pre className="font-mono text-xs bg-[#07080d] p-3.5 rounded-xl border border-white/10 text-teal-200 overflow-x-auto">
                        {api.responseBody}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: DATA MODEL */}
            {activeTab === 'data' && (
              <div className="space-y-5">
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-2.5">
                  <h2 className="font-head text-lg font-semibold text-white">
                    Storage Choice &amp; Rationale
                  </h2>
                  <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-sky-500/15 text-sky-300">
                    {problem.dataModel.storageChoice}
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {problem.dataModel.rationale}
                  </p>
                </div>

                {problem.dataModel.tables.map((table, idx) => (
                  <div key={idx} className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-sky-400" />
                        <span className="font-mono text-sm font-bold text-white">{table.name}</span>
                      </div>
                      <div className="text-xs text-slate-400">
                        PK: <span className="font-mono text-teal-300">{table.primaryKey}</span>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead>
                          <tr className="border-b border-white/10 text-slate-400">
                            <th className="py-2 font-semibold">Column</th>
                            <th className="py-2 font-semibold">Type</th>
                            <th className="py-2 font-semibold">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06] font-mono">
                          {table.columns.map((col, cIdx) => (
                            <tr key={cIdx} className="text-slate-300">
                              <td className="py-2 text-white font-semibold">{col.name}</td>
                              <td className="py-2 text-sky-300">{col.type}</td>
                              <td className="py-2 font-sans text-slate-400">{col.notes || '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 6: DEEP DIVES & RUBRIC */}
            {activeTab === 'deepdives' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="font-head text-lg font-semibold text-white">
                    Critical Scaling Deep Dives
                  </h2>
                  {problem.deepDives.map((dd, idx) => {
                    const isOpen = expandedDeepDive === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-white/15 bg-[#10131c] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedDeepDive(isOpen ? null : idx)}
                          className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02]"
                        >
                          <span className="font-head text-sm sm:text-base font-semibold text-white">
                            <span className="font-mono text-sky-400 mr-2">0{idx + 1}.</span>
                            {dd.title}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-sky-400 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-2 border-t border-white/10 space-y-3 text-xs sm:text-sm leading-relaxed">
                            <div>
                              <span className="font-mono text-[11px] uppercase text-rose-400 font-bold block mb-1">
                                The Bottleneck
                              </span>
                              <p className="text-slate-300">{dd.challenge}</p>
                            </div>
                            <div>
                              <span className="font-mono text-[11px] uppercase text-teal-300 font-bold block mb-1">
                                Solution
                              </span>
                              <p className="text-slate-300">{dd.solution}</p>
                            </div>
                            <div className="p-3 rounded-xl border border-sky-500/25 bg-sky-500/[0.06] text-sky-200 font-medium">
                              <b>Takeaway:</b> {dd.keyTakeaway}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Rubric */}
                <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-6 space-y-5">
                  <h2 className="font-head text-base font-semibold text-white">
                    FAANG Evaluation Rubric
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] space-y-2">
                      <div className="font-mono text-xs font-bold text-emerald-300 uppercase">
                        Must Have (L5)
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {problem.rubric.mustHave.map((m, i) => (
                          <li key={i}>✓ {m}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl border border-sky-500/20 bg-sky-500/[0.04] space-y-2">
                      <div className="font-mono text-xs font-bold text-sky-300 uppercase">
                        Staff Signals (L6)
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {problem.rubric.goodToHave.map((g, i) => (
                          <li key={i}>★ {g}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/[0.04] space-y-2">
                      <div className="font-mono text-xs font-bold text-rose-300 uppercase">
                        Red Flags
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {problem.rubric.redFlags.map((r, i) => (
                          <li key={i}>✗ {r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-xs font-bold uppercase text-amber-300 mb-2">
                      Follow-Up Questions Interviewers Ask
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-400 list-disc pl-5">
                      {problem.rubric.followUpQuestions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
