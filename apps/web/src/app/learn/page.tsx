'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  Compass,
  Cpu,
  Database,
  Globe,
  Radio,
  Search,
  Shield,
  Zap,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_TOPICS, ALL_SD_QUESTIONS } from '@/data/system-design-topics';

const ICON_MAP = {
  Compass,
  Calculator,
  Globe,
  Zap,
  Database,
  Cpu,
  Radio,
  Shield,
};

export default function SystemDesignTopicsPage() {
  const [query, setQuery] = useState('');
  const [openQ, setOpenQ] = useState<string | null>(null);

  const groupedTopics = useMemo(() => {
    const groups: Record<string, typeof SYSTEM_DESIGN_TOPICS> = {};
    for (const t of SYSTEM_DESIGN_TOPICS) {
      if (!groups[t.group]) groups[t.group] = [];
      groups[t.group]!.push(t);
    }
    return Object.entries(groups);
  }, []);

  const matchedQuestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_SD_QUESTIONS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.shortAnswer.toLowerCase().includes(q) ||
        item.topicTitle.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2]">
      <Navigation />

      <main className="flex-1 max-w-[1180px] mx-auto px-5 py-12 w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" /> System Design Curriculum &amp; Q&amp;A Bank
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-head text-4xl md:text-5xl font-semibold text-white">
                Master System Design Topics
              </h1>
              <p className="text-slate-400 mt-2.5 max-w-2xl text-sm sm:text-base leading-relaxed">
                Pick any core distributed systems domain to read guided lessons, practice interview questions with real-world examples, and drill active recall flashcards.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/learn/roadmap"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-xs font-semibold text-white transition"
              >
                <Compass className="w-3.5 h-3.5 text-sky-400" /> 8-Phase Roadmap
              </Link>
              <Link
                href="/interviews"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#07080d] font-bold text-xs hover:shadow-[0_0_0_4px_rgba(56,189,248,0.25)] transition"
              >
                <Briefcase className="w-3.5 h-3.5" /> Case Studies
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Search All SD Questions */}
        <div className="mb-10">
          <div className="relative flex items-center max-w-2xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${ALL_SD_QUESTIONS.length} System Design Q&As — try "consistent hashing", "replication lag", or "fencing token"`}
              className="w-full pl-12 pr-5 py-3.5 rounded-full bg-[#10131c] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:shadow-[0_0_0_4px_rgba(56,189,248,0.18)] transition"
            />
          </div>

          {query.trim() && (
            <div className="mt-4 space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Matching Questions ({matchedQuestions.length})
              </div>
              {matchedQuestions.length === 0 ? (
                <div className="p-6 rounded-2xl border border-white/10 bg-[#10131c] text-sm text-slate-400">
                  No questions matched &ldquo;{query}&rdquo;. Try another keyword!
                </div>
              ) : (
                matchedQuestions.map((q) => {
                  const isOpen = openQ === q.id;
                  return (
                    <div key={q.id} className="rounded-2xl border border-white/10 bg-[#10131c] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenQ(isOpen ? null : q.id)}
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
                        <ArrowRight className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-90 text-sky-400' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 border-t border-white/10 space-y-2 text-xs sm:text-sm text-slate-300">
                          <p>
                            <b className="text-sky-300">Short Answer:</b> {q.shortAnswer}
                          </p>
                          <p className="text-teal-300 text-xs">
                            <b>What to say in the interview:</b> {q.interviewTip}
                          </p>
                          <Link
                            href={`/learn/${q.topicSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:underline pt-1"
                          >
                            Open full {q.topicTitle} deck <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Grouped PrepShack-Style Topic Cards */}
        <div className="space-y-10">
          {groupedTopics.map(([groupName, topics], gIdx) => (
            <motion.div
              key={groupName}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: gIdx * 0.06 }}
            >
              <div className="atlas-group-title font-mono text-xs uppercase tracking-[0.12em] text-teal-300 mb-4">
                {groupName}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {topics.map((topic) => {
                  const Icon = ICON_MAP[topic.iconName];
                  const total =
                    topic.levelCounts.beginner +
                    topic.levelCounts.intermediate +
                    topic.levelCounts.advanced;
                  const bPct = (topic.levelCounts.beginner / total) * 100;
                  const iPct = (topic.levelCounts.intermediate / total) * 100;
                  const aPct = (topic.levelCounts.advanced / total) * 100;

                  return (
                    <Link
                      key={topic.slug}
                      href={`/learn/${topic.slug}`}
                      className="atlas-card atlas-card-hover p-5 flex flex-col justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="w-11 h-11 rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-300 grid place-items-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h2 className="font-head text-lg font-semibold text-white group-hover:text-sky-300 transition leading-snug">
                            {topic.title}
                          </h2>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {topic.shortDesc}
                          </p>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                          <span>
                            {topic.lessons.length} guides · {topic.questions.length} Q&amp;As
                          </span>
                          <span className="inline-flex items-center gap-1 text-sky-400 group-hover:translate-x-1 transition-transform">
                            Open <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                        {/* 3-segment Level Bar */}
                        <div className="h-1 bg-white/[0.06] rounded-full flex overflow-hidden">
                          <i style={{ width: `${bPct}%` }} className="bg-emerald-300 block h-full" />
                          <i style={{ width: `${iPct}%` }} className="bg-sky-400 block h-full" />
                          <i style={{ width: `${aPct}%` }} className="bg-indigo-400 block h-full" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Delivery Framework Strip */}
        <section className="mt-16 rounded-[24px] border border-white/15 bg-[#10131c] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                HelloInterview &amp; Interviewing.io Playbook
              </span>
              <h2 className="font-head text-2xl font-semibold text-white mt-1">
                The 45-Minute Interview Delivery Framework
              </h2>
            </div>
            <Link href="/interviews" className="text-xs font-semibold text-sky-400 hover:underline inline-flex items-center gap-1">
              Apply on Case Studies <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { time: '01 · 5–7 mins', title: 'Scope & Math', desc: 'Clarify 3 core features, p99 latency, QPS, storage & out-of-scope boundaries.' },
              { time: '02 · 10–12 mins', title: 'High-Level Design', desc: 'Draw Client -> CDN -> Gateway -> Services -> Cache/DB + core APIs.' },
              { time: '03 · 18–20 mins', title: 'Deep Dives', desc: 'Solve hot keys, celebrity fan-out, sharding, and race conditions.' },
              { time: '04 · 3–5 mins', title: 'Wrap-up & SPOFs', desc: 'Review failure modes, circuit breakers, telemetry, and trade-offs.' },
            ].map((s) => (
              <div key={s.time} className="p-4 rounded-2xl border border-white/10 bg-[#080a0f] space-y-1.5">
                <div className="font-mono text-[11px] font-bold text-sky-400">{s.time}</div>
                <div className="font-head text-base font-semibold text-white">{s.title}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
