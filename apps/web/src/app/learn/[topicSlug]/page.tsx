'use client';

import React, { useState, useMemo, useEffect, use } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Radio,
  RotateCw,
  Search,
  Shield,
  Shuffle,
  Star,
  Zap,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import {
  SYSTEM_DESIGN_TOPICS,
  QuestionDifficulty,
  QuestionCategory,
} from '@/data/system-design-topics';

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

export default function SystemDesignTopicPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = use(params);
  const topic = SYSTEM_DESIGN_TOPICS.find((t) => t.slug === topicSlug);

  const [mode, setMode] = useState<'list' | 'flashcards' | 'lessons'>('list');
  const [diffFilter, setDiffFilter] = useState<'ALL' | QuestionDifficulty>('ALL');
  const [catFilter, setCatFilter] = useState<'ALL' | QuestionCategory>('ALL');
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('atlas_sd_bookmarks');
      if (raw) setBookmarks(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  // Auto-open first question for immediate readability
  useEffect(() => {
    if (topic?.questions[0]) {
      setOpenIds({ [topic.questions[0].id]: true });
    }
  }, [topic?.slug]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('atlas_sd_bookmarks', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQuestions = useMemo(() => {
    if (!topic) return [];
    const q = searchText.trim().toLowerCase();
    return topic.questions.filter((item) => {
      if (diffFilter !== 'ALL' && item.difficulty !== diffFilter) return false;
      if (catFilter !== 'ALL' && item.category !== catFilter) return false;
      if (savedOnly && !bookmarks[item.id]) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.shortAnswer.toLowerCase().includes(q) &&
        !item.simpleExplanation.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [topic, diffFilter, catFilter, savedOnly, bookmarks, searchText]);

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
  }, [filteredQuestions.length, mode]);

  if (!topic) {
    return (
      <div className="min-h-screen flex flex-col text-[#f4f4f2]">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-head text-2xl font-bold text-white mb-2">Topic Not Found</h1>
          <p className="text-sm text-slate-400 mb-5">
            The requested System Design topic could not be located.
          </p>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080d] text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All SD Topics
          </Link>
        </div>
      </div>
    );
  }

  const Icon = ICON_MAP[topic.iconName];
  const currentCard = filteredQuestions[cardIndex];

  return (
    <div className="min-h-screen flex flex-col text-[#f4f4f2]">
      <Navigation />

      <main className="flex-1 max-w-[1040px] mx-auto px-5 py-10 w-full">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link href="/" className="hover:text-sky-400 transition">Home</Link>
          <span>/</span>
          <Link href="/learn" className="hover:text-sky-400 transition">System Design</Link>
          <span>/</span>
          <span className="text-slate-200">{topic.title}</span>
        </div>

        {/* PrepShack Step Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8"
        >
          <span className="w-[72px] h-[72px] rounded-[18px] border border-sky-500/30 bg-sky-500/10 text-sky-300 grid place-items-center shrink-0">
            <Icon className="w-8 h-8" />
          </span>
          <div>
            <h1 className="font-head text-3xl sm:text-5xl font-semibold text-white">
              {topic.title}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {topic.questions.length} interview questions with detailed answers ·{' '}
              <span className="text-emerald-300 font-medium">{topic.levelCounts.beginner} beginner</span> ·{' '}
              <span className="text-sky-300 font-medium">{topic.levelCounts.intermediate} intermediate</span> ·{' '}
              <span className="text-indigo-300 font-medium">{topic.levelCounts.advanced} advanced</span>
            </p>
          </div>
        </motion.div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="inline-flex p-1 rounded-xl border border-white/15 bg-[#10131c]">
            {[
              { id: 'list', label: 'Interview Q&As', icon: Layers },
              { id: 'flashcards', label: '3D Flashcards', icon: RotateCw },
              { id: 'lessons', label: 'Guided Lessons', icon: BookOpen },
            ].map((m) => {
              const active = mode === m.id;
              const MIcon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as 'list' | 'flashcards' | 'lessons')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                    active
                      ? 'bg-sky-400 text-[#07080d] shadow-[0_8px_20px_-8px_rgba(56,189,248,0.8)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <MIcon className="w-3.5 h-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/interviews"
            className="text-xs font-semibold text-teal-300 hover:underline inline-flex items-center gap-1"
          >
            Practice FAANG Case Studies <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Filter Toolbar (Shown for List and Flashcards) */}
        {mode !== 'lessons' && (
          <div className="rounded-2xl border border-white/10 bg-[#10131c] p-4 sm:p-5 mb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 w-20">Difficulty</span>
              {(['ALL', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDiffFilter(lvl)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                    diffFilter === lvl
                      ? 'bg-sky-400 text-[#07080d] border-sky-400'
                      : 'border-white/15 text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl === 'ALL' ? 'All Levels' : lvl.charAt(0) + lvl.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 w-20">Category</span>
              {(['ALL', 'Concept', 'Scenario', 'Trade-off', 'Production'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                    catFilter === cat
                      ? 'bg-teal-400 text-[#07080d] border-teal-400'
                      : 'border-white/15 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat === 'ALL' ? 'All Types' : cat}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setSavedOnly(!savedOnly)}
                className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  savedOnly
                    ? 'bg-amber-400 text-[#07080d] border-amber-400'
                    : 'border-white/15 text-slate-400 hover:text-white'
                }`}
              >
                <Star className="w-3 h-3 fill-current" /> Saved
              </button>
            </div>

            <div className="relative pt-1">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-4 pointer-events-none" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Filter questions in this topic..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] border border-white/15 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>
        )}

        {/* MODE 1: EXPANDABLE Q&A ACCORDION LIST */}
        {mode === 'list' && (
          <div className="space-y-2.5">
            {filteredQuestions.length === 0 ? (
              <div className="p-10 rounded-2xl border border-white/10 bg-[#10131c] text-center text-sm text-slate-400">
                No questions match the selected filters.
              </div>
            ) : (
              filteredQuestions.map((item, idx) => {
                const isOpen = Boolean(openIds[item.id]);
                const isSaved = Boolean(bookmarks[item.id]);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.03 }}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-sky-500/40 bg-[#121622]'
                        : 'border-white/10 bg-[#10131c] hover:border-white/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleOpen(item.id)}
                      className="w-full text-left p-4 sm:p-5 flex items-start gap-3.5"
                    >
                      <span className="font-mono text-xs text-slate-500 min-w-[28px] pt-1">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="font-head text-base sm:text-[17px] font-semibold text-white leading-snug">
                          {item.question}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                              item.difficulty === 'BEGINNER'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : item.difficulty === 'INTERMEDIATE'
                                ? 'bg-sky-500/15 text-sky-300'
                                : 'bg-indigo-500/15 text-indigo-300'
                            }`}
                          >
                            {item.difficulty}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-300">
                            {item.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pt-0.5">
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => toggleBookmark(item.id, e)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') toggleBookmark(item.id, e as unknown as React.MouseEvent);
                          }}
                          className={`p-1.5 rounded-lg hover:bg-white/10 transition ${
                            isSaved ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                          }`}
                          title={isSaved ? 'Remove bookmark' : 'Save question'}
                        >
                          <Star className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-sky-400' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-6 pb-5 sm:pl-[62px]">
                            <div className="rounded-2xl border border-white/10 bg-[#080a0f] p-5 space-y-4 text-sm leading-relaxed">
                              {/* Short Answer */}
                              <div>
                                <div className="font-mono text-[11px] uppercase tracking-wider text-sky-400 font-bold mb-1">
                                  Short Answer
                                </div>
                                <p className="text-white font-medium">{item.shortAnswer}</p>
                              </div>

                              {/* Simple Explanation */}
                              <div>
                                <div className="font-mono text-[11px] uppercase tracking-wider text-teal-300 font-bold mb-1">
                                  Simple Explanation
                                </div>
                                <p className="text-slate-300">{item.simpleExplanation}</p>
                              </div>

                              {/* Real-World Example */}
                              <div className="p-3.5 rounded-xl border border-white/10 bg-[#10131c]">
                                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300 font-bold mb-1">
                                  Real-World Example
                                </div>
                                <p className="text-slate-300 text-xs sm:text-sm">{item.example}</p>
                              </div>

                              {/* Interview Tip */}
                              <div className="p-3.5 rounded-xl border border-sky-500/25 bg-sky-500/[0.06]">
                                <div className="font-mono text-[11px] uppercase tracking-wider text-sky-300 font-bold mb-1">
                                  What to say in the interview
                                </div>
                                <p className="text-sky-100 text-xs sm:text-sm">{item.interviewTip}</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            )}
          </div>
        )}

        {/* MODE 2: 3D FLASHCARD DECK */}
        {mode === 'flashcards' && (
          <div className="max-w-2xl mx-auto">
            {!currentCard ? (
              <div className="p-10 rounded-2xl border border-white/10 bg-[#10131c] text-center text-sm text-slate-400">
                No cards match the selected filters.
              </div>
            ) : (
              <>
                <div
                  onClick={() => setFlipped(!flipped)}
                  className={`flashcard-perspective cursor-pointer min-h-[340px] ${
                    flipped ? 'flipped' : ''
                  }`}
                >
                  <div className="flashcard-inner min-h-[340px]">
                    {/* Front Face */}
                    <div className="flashcard-face absolute inset-0 rounded-[22px] border border-white/15 bg-[#10131c] p-8 flex flex-col items-center justify-center text-center">
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 mb-4">
                        {currentCard.difficulty} · {currentCard.category}
                      </span>
                      <h3 className="font-head text-xl sm:text-2xl font-semibold text-white max-w-lg leading-snug">
                        {currentCard.question}
                      </h3>
                      <span className="text-xs text-slate-500 mt-6">Click card to reveal answer</span>
                    </div>

                    {/* Back Face */}
                    <div className="flashcard-face flashcard-back absolute inset-0 rounded-[22px] border border-sky-500/40 bg-[#0d121d] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400 block mb-1">
                            Short Answer
                          </span>
                          <p className="text-white font-medium leading-relaxed">{currentCard.shortAnswer}</p>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-teal-300 block mb-1">
                            Say it in the interview
                          </span>
                          <p className="text-slate-300 text-xs leading-relaxed">{currentCard.interviewTip}</p>
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-500 text-center pt-4">
                        Click card to flip back
                      </span>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
                    }}
                    className="px-4 py-2 rounded-full border border-white/15 bg-[#10131c] hover:bg-white/10 text-xs font-semibold text-white transition"
                  >
                    ← Previous
                  </button>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                    <span>
                      Card {cardIndex + 1} / {filteredQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setFlipped(false);
                        setCardIndex(Math.floor(Math.random() * filteredQuestions.length));
                      }}
                      className="p-1.5 rounded-full border border-white/15 hover:text-sky-400 transition"
                      title="Random card"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((prev) => (prev + 1) % filteredQuestions.length);
                    }}
                    className="px-4 py-2 rounded-full bg-white text-[#07080d] text-xs font-bold hover:shadow-[0_0_0_4px_rgba(56,189,248,0.22)] transition"
                  >
                    Next →
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* MODE 3: GUIDED LESSONS */}
        {mode === 'lessons' && (
          <div className="space-y-3">
            {topic.lessons.map((lesson, idx) => (
              <Link
                key={lesson.slug}
                href={`/learn/${topic.slug}/${lesson.slug}`}
                className="atlas-card atlas-card-hover p-5 flex items-start justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-sky-400 font-bold">
                      0{idx + 1}
                    </span>
                    <h3 className="font-head text-base sm:text-lg font-semibold text-white group-hover:text-sky-300 transition">
                      {lesson.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400">{lesson.summary}</p>
                  <ul className="space-y-1 text-xs text-slate-300 pt-1">
                    {lesson.keyTakeaways.map((kt, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        {kt}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 shrink-0">
                  <Clock className="w-3.5 h-3.5" /> {lesson.minutes}m
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
