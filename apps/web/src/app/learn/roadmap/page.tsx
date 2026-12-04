'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Compass,
  Check,
  ChevronDown,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Briefcase,
  Award,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_ROADMAP } from '@/data/system-design-roadmap';

const TRACK_PATHS = [
  {
    id: 'beginner',
    title: 'Beginner Foundations',
    who: 'For developers new to distributed systems',
    time: 'Weeks 1–2 · Phases 1–4',
    highlightIds: ['foundations', 'networking-ingress', 'data-tier', 'caching-tier'],
  },
  {
    id: 'backend',
    title: 'Backend L5 Interview Track',
    who: 'Mid-to-Senior SWE preparing for FAANG',
    time: 'Weeks 1–4 · All 8 Phases',
    highlightIds: SYSTEM_DESIGN_ROADMAP.map((p) => p.id),
  },
  {
    id: 'staff',
    title: 'Staff / Architect Deep Dive',
    who: 'Consensus, backpressure, SPOFs & scale math',
    time: 'Focused · Phases 3, 5, 6, 7, 8',
    highlightIds: ['data-tier', 'async-tier', 'consensus-consistency', 'resilience-observability', 'interview-blueprint'],
  },
];

export default function SystemDesignRoadmapPage() {
  const [selectedPath, setSelectedPath] = useState('backend');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
    'functional-vs-nonfunctional': true,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('system_atlas_sd_roadmap_progress');
      if (saved) setCompletedSteps(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggleComplete = (stepId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem('system_atlas_sd_roadmap_progress', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleExpand = (stepId: string) => {
    setExpandedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const resetProgress = () => {
    setCompletedSteps({});
    try {
      localStorage.removeItem('system_atlas_sd_roadmap_progress');
    } catch {
      // ignore
    }
  };

  const totalSteps = SYSTEM_DESIGN_ROADMAP.reduce((acc, p) => acc + p.steps.length, 0);
  const doneCount = Object.values(completedSteps).filter(Boolean).length;
  const pct = Math.round((doneCount / totalSteps) * 100);
  const activeTrack = TRACK_PATHS.find((t) => t.id === selectedPath) || TRACK_PATHS[1]!;

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2]">
      <Navigation />

      <main className="flex-1 max-w-[1040px] mx-auto px-5 py-12 w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold mb-4">
            <Compass className="w-3.5 h-3.5" /> Interactive Learning Timeline
          </span>
          <h1 className="font-head text-4xl sm:text-5xl font-semibold text-white">
            System Design Roadmap
          </h1>
          <p className="text-slate-400 mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed">
            From functional vs non-functional requirements and capacity math to database sharding, caching, Kafka, CAP/PACELC, and the 4-step FAANG delivery framework.
          </p>
        </motion.div>

        {/* Path Selector Cards (PrepShack .paths style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-6">
          {TRACK_PATHS.map((track) => {
            const active = selectedPath === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedPath(track.id)}
                className={`text-left p-5 rounded-2xl border flex flex-col gap-2 transition-all ${
                  active
                    ? 'bg-[#131826] border-sky-400 shadow-[0_0_0_1px_#38bdf8,0_0_32px_rgba(56,189,248,0.18)]'
                    : 'bg-[#10131c] border-white/10 hover:border-white/25'
                }`}
              >
                <h3 className="font-head text-base sm:text-lg font-semibold text-white">
                  {track.title}
                </h3>
                <p className="text-xs text-slate-400">{track.who}</p>
                <span className="font-mono text-[11px] text-teal-300 mt-auto pt-2">
                  {track.time}
                </span>
              </button>
            );
          })}
        </div>

        {/* Progress Bar Card (.rm-bar) */}
        <div className="rounded-2xl border border-white/15 bg-[#10131c] p-5 mb-10 flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 grid place-items-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-head text-base font-semibold text-white">
                {doneCount} / {totalSteps} Topics Completed
              </div>
              <div className="text-xs text-slate-400">{pct}% mastery progress</div>
            </div>
          </div>

          <div className="flex-1 min-w-[180px] h-2.5 rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center gap-2.5">
            {doneCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-full border border-white/10"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
            <Link
              href="/interviews"
              className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full bg-white text-[#07080d] hover:shadow-[0_0_0_4px_rgba(56,189,248,0.22)] transition"
            >
              <Briefcase className="w-3.5 h-3.5" /> Case Studies
            </Link>
          </div>
        </div>

        {/* Vertical Timeline (.timeline) */}
        <div className="relative sm:pl-16">
          {/* Continuous Vertical Track Line */}
          <div className="hidden sm:block absolute left-[23px] top-6 bottom-6 w-0.5 bg-white/10">
            <div
              className="w-full bg-gradient-to-b from-sky-400 to-teal-300 transition-all duration-700"
              style={{ height: `${pct}%` }}
            />
          </div>

          <div className="space-y-7">
            {SYSTEM_DESIGN_ROADMAP.map((phase, pIdx) => {
              const phaseDone = phase.steps.filter((s) => completedSteps[s.id]).length;
              const isPhaseComplete = phaseDone === phase.steps.length;
              const isHighlighted = activeTrack.highlightIds.includes(phase.id);

              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: pIdx * 0.04 }}
                  className={`relative transition-opacity duration-300 ${
                    isHighlighted ? 'opacity-100' : 'opacity-45 hover:opacity-90'
                  }`}
                >
                  {/* Numbered Stage Dot */}
                  <div
                    className={`hidden sm:grid place-items-center w-12 h-12 rounded-[14px] font-head text-base font-bold absolute -left-16 top-5 border-2 transition-all z-10 ${
                      isPhaseComplete
                        ? 'bg-sky-400 border-sky-400 text-[#07080d] shadow-[0_0_24px_rgba(56,189,248,0.45)]'
                        : 'bg-[#07080d] border-sky-400/50 text-sky-300'
                    }`}
                  >
                    {isPhaseComplete ? <Check className="w-5 h-5 stroke-[2.8]" /> : String(pIdx + 1).padStart(2, '0')}
                  </div>

                  {/* Phase Card */}
                  <div className="rounded-[22px] border border-white/15 bg-[#10131c] p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-[11px] font-bold text-sky-400">
                            {phase.badge}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                              phase.level === 'BEGINNER'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : phase.level === 'INTERMEDIATE'
                                ? 'bg-sky-500/15 text-sky-300'
                                : 'bg-indigo-500/15 text-indigo-300'
                            }`}
                          >
                            {phase.level}
                          </span>
                        </div>
                        <h2 className="font-head text-xl sm:text-2xl font-semibold text-white">
                          {phase.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">
                          {phase.description}
                        </p>
                      </div>

                      <span className="font-mono text-xs text-slate-400 shrink-0">
                        {phaseDone} / {phase.steps.length} done
                      </span>
                    </div>

                    {/* Interactive Step Rows */}
                    <div className="space-y-2">
                      {phase.steps.map((step) => {
                        const checked = Boolean(completedSteps[step.id]);
                        const expanded = Boolean(expandedSteps[step.id]);

                        return (
                          <div
                            key={step.id}
                            className={`rounded-xl border transition-colors ${
                              checked
                                ? 'border-teal-500/25 bg-teal-500/[0.04]'
                                : 'border-white/10 bg-[#080a0f]/70 hover:border-sky-400/35'
                            }`}
                          >
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={() => toggleExpand(step.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') toggleExpand(step.id);
                              }}
                              className="p-3.5 flex items-center gap-3.5 cursor-pointer"
                            >
                              <button
                                type="button"
                                onClick={(e) => toggleComplete(step.id, e)}
                                aria-label={`Mark ${step.title} complete`}
                                className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition ${
                                  checked
                                    ? 'bg-sky-400 border-sky-400 text-[#07080d]'
                                    : 'border-white/25 hover:border-sky-400'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </button>

                              <div className="flex-1 min-w-0">
                                <b
                                  className={`font-head text-sm sm:text-base font-semibold block ${
                                    checked ? 'text-slate-400 line-through' : 'text-white'
                                  }`}
                                >
                                  {step.title}
                                </b>
                                <small className="text-xs text-slate-400 block truncate">
                                  {step.summary}
                                </small>
                              </div>

                              <ChevronDown
                                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                                  expanded ? 'rotate-180 text-sky-400' : ''
                                }`}
                              />
                            </div>

                            {expanded && (
                              <div className="px-4 pb-4 pt-2 border-t border-white/10 ml-9 space-y-3 text-xs sm:text-sm">
                                <p className="text-slate-300 leading-relaxed">{step.summary}</p>
                                <ul className="space-y-1.5 text-slate-300">
                                  {step.keyConcepts.map((c, cIdx) => (
                                    <li key={cIdx} className="flex items-start gap-2">
                                      <span className="text-sky-400 mt-0.5">▸</span>
                                      <span>{c}</span>
                                    </li>
                                  ))}
                                </ul>

                                {step.formulaOrRule && (
                                  <div className="p-3 rounded-xl border border-sky-500/25 bg-sky-500/[0.06] font-mono text-xs text-sky-200">
                                    <span className="font-sans font-bold text-sky-400 mr-2">Formula:</span>
                                    {step.formulaOrRule}
                                  </div>
                                )}

                                <div className="p-3 rounded-xl border border-teal-500/25 bg-teal-500/[0.06] text-xs text-teal-200">
                                  <span className="font-bold text-teal-300 mr-2">Interview Tip:</span>
                                  {step.interviewTips}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
