'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Briefcase,
  Building,
  ArrowRight,
  Clock,
  Compass,
  Search,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_PROBLEMS } from '@/data/system-design-problems';

const COMPANY_FILTERS = ['ALL', 'Google', 'Meta', 'Netflix', 'Uber', 'Stripe', 'Microsoft'];

export default function InterviewsDirectoryPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [selectedCompany, setSelectedCompany] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filteredProblems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYSTEM_DESIGN_PROBLEMS.filter((prob) => {
      if (selectedDifficulty !== 'ALL' && prob.difficulty !== selectedDifficulty) return false;
      if (
        selectedCompany !== 'ALL' &&
        !prob.companies.some((c) => c.toLowerCase().includes(selectedCompany.toLowerCase()))
      ) {
        return false;
      }
      if (
        q &&
        !prob.title.toLowerCase().includes(q) &&
        !prob.summary.toLowerCase().includes(q) &&
        !prob.subtitle.toLowerCase().includes(q) &&
        !prob.companies.some((c) => c.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [selectedDifficulty, selectedCompany, query]);

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2]">
      <Navigation />

      <main className="flex-1 max-w-[1180px] mx-auto px-5 py-12 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" /> FAANG System Design Interview Bank
            </span>
            <Link
              href="/learn/roadmap"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-full border border-white/15 bg-[#10131c] hover:bg-white/[0.06] transition"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" /> 8-Phase Roadmap
            </Link>
          </div>

          <h1 className="font-head text-4xl sm:text-5xl font-semibold text-white">
            System Design Case Studies
          </h1>
          <p className="mt-2.5 text-slate-400 max-w-3xl text-sm sm:text-base leading-relaxed">
            Real architecture interview prompts from Meta, Google, Uber, Netflix, and Stripe — each with requirements scoping, back-of-the-envelope capacity math, live architecture flows, API schemas, and evaluation rubrics.
          </p>

          {/* Compact Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-7">
            <div className="p-4 rounded-2xl border border-white/10 bg-[#10131c]">
              <div className="font-head text-2xl font-bold text-sky-400">{SYSTEM_DESIGN_PROBLEMS.length}</div>
              <div className="text-xs text-slate-400 mt-0.5">FAANG Case Studies</div>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-[#10131c]">
              <div className="font-head text-2xl font-bold text-teal-300">6-Tab</div>
              <div className="text-xs text-slate-400 mt-0.5">Interactive Workbench</div>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-[#10131c]">
              <div className="font-head text-2xl font-bold text-indigo-300">45 min</div>
              <div className="text-xs text-slate-400 mt-0.5">Delivery Structure</div>
            </div>
            <div className="p-4 rounded-2xl border border-white/10 bg-[#10131c]">
              <div className="font-head text-2xl font-bold text-emerald-300">L4–L6</div>
              <div className="text-xs text-slate-400 mt-0.5">Senior &amp; Staff Rubric</div>
            </div>
          </div>
        </motion.div>

        {/* Search & Filters Toolbar */}
        <div className="rounded-2xl border border-white/10 bg-[#10131c] p-4 sm:p-5 mb-7 space-y-3.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search case studies — e.g. "Instagram", "WhatsApp", "Uber", "YouTube"'
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/15 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 w-20">Difficulty</span>
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  selectedDifficulty === diff
                    ? 'bg-sky-400 text-[#07080d] border-sky-400'
                    : 'border-white/15 text-slate-400 hover:text-white'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 w-20">Company</span>
            {COMPANY_FILTERS.map((comp) => (
              <button
                key={comp}
                type="button"
                onClick={() => setSelectedCompany(comp)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  selectedCompany === comp
                    ? 'bg-teal-400 text-[#07080d] border-teal-400'
                    : 'border-white/15 text-slate-400 hover:text-white'
                }`}
              >
                {comp}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono text-slate-500">
              {filteredProblems.length} / {SYSTEM_DESIGN_PROBLEMS.length} blueprints
            </span>
          </div>
        </div>

        {/* Case Studies Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProblems.map((prob, idx) => (
            <motion.div
              key={prob.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
            >
              <Link
                href={`/interviews/${prob.slug}`}
                className="atlas-card atlas-card-hover p-6 flex flex-col justify-between gap-4 h-full group"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                          prob.difficulty === 'EASY'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : prob.difficulty === 'MEDIUM'
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-indigo-500/15 text-indigo-300'
                        }`}
                      >
                        {prob.difficulty}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-slate-500" />
                        {prob.companies.join(', ')}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {prob.estimatedTime}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-head text-xl font-semibold text-white group-hover:text-sky-300 transition leading-snug">
                      {prob.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                      {prob.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-white/[0.04]">
                      {prob.estimations.readWriteRatio}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white/[0.04]">
                      {prob.deepDives.length} deep dives
                    </span>
                  </div>
                  <span className="font-sans text-xs font-bold text-sky-400 inline-flex items-center gap-1">
                    Open Blueprint <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
