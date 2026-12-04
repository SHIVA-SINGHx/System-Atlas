'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Bookmark,
  Clock,
  ArrowRight,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { Navigation } from '@/components/navigation';
import { SYSTEM_DESIGN_TOPICS } from '@/data/system-design-topics';

export default function LessonReaderPage({
  params,
}: {
  params: Promise<{ topicSlug: string; lessonSlug: string }>;
}) {
  const { topicSlug, lessonSlug } = use(params);
  const [completed, setCompleted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const topic = SYSTEM_DESIGN_TOPICS.find((t) => t.slug === topicSlug);
  const lesson = topic?.lessons.find((l) => l.slug === lessonSlug);
  const relatedQuestions = topic?.questions.slice(0, 3) || [];

  return (
    <div className="flex flex-col min-h-screen text-[#f4f4f2]">
      <Navigation />

      <main className="max-w-[920px] mx-auto px-5 py-10 w-full flex-1">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            href={`/learn/${topicSlug}`}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to {topic?.title || topicSlug}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBookmarked(!bookmarked)}
              className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full border transition ${
                bookmarked
                  ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
                  : 'border-white/15 bg-[#10131c] text-slate-400 hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => setCompleted(!completed)}
              className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full font-bold transition ${
                completed
                  ? 'bg-teal-400/20 border border-teal-400/40 text-teal-300'
                  : 'bg-white text-[#07080d] hover:shadow-[0_0_0_4px_rgba(56,189,248,0.22)]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completed ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="border-b border-white/10 pb-6 mb-8">
          <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
            {topic?.title || topicSlug.replace(/-/g, ' ')}
          </span>
          <h1 className="font-head text-3xl sm:text-4xl font-semibold text-white mt-2 capitalize">
            {lesson?.title || lessonSlug.replace(/-/g, ' ')}
          </h1>
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
            <span className="flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-sky-400" /> {lesson?.minutes || 15} min guide
            </span>
            <span>·</span>
            <span className="text-teal-300 font-medium">Production Architecture Guide</span>
          </div>
        </div>

        <article className="space-y-8 text-sm sm:text-base text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-head text-xl font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" /> Core Overview
            </h2>
            <p>{lesson?.summary || topic?.description}</p>
          </section>

          {lesson && (
            <div className="p-5 rounded-2xl border border-sky-500/25 bg-sky-500/[0.05] space-y-2.5">
              <div className="flex items-center gap-2 text-sky-300 font-head font-semibold text-sm">
                <Lightbulb className="w-4 h-4" /> Key Architectural Takeaways
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {lesson.keyTakeaways.map((kt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedQuestions.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-head text-xl font-semibold text-white">
                Related Interview Q&amp;As
              </h2>
              <div className="space-y-3">
                {relatedQuestions.map((q) => (
                  <div key={q.id} className="p-5 rounded-2xl border border-white/10 bg-[#10131c] space-y-2">
                    <div className="font-head text-base font-semibold text-white">{q.question}</div>
                    <p className="text-xs sm:text-sm text-slate-300">{q.shortAnswer}</p>
                    <div className="text-xs text-teal-300 pt-1">
                      <b>Interview Tip:</b> {q.interviewTip}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/learn/${topicSlug}`}
            className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to {topic?.title || topicSlug}
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/learn/roadmap"
              className="text-xs font-semibold px-4 py-2 rounded-full border border-white/15 bg-[#10131c] hover:bg-white/[0.06] text-slate-200 transition"
            >
              Roadmap
            </Link>
            <Link
              href="/interviews"
              className="text-xs font-bold px-4 py-2 rounded-full bg-white text-[#07080d] hover:shadow-[0_0_0_4px_rgba(56,189,248,0.22)] transition inline-flex items-center gap-1.5"
            >
              Case Studies <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
