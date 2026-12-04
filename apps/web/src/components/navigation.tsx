'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Code2,
  Eye,
  Compass,
  FileText,
  ShieldCheck,
  Terminal,
  Briefcase,
  LayoutDashboard,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '/learn', label: 'SD Topics', icon: BookOpen },
    { href: '/learn/roadmap', label: 'Roadmap', icon: Compass },
    { href: '/interviews', label: 'Case Studies', icon: Briefcase },
    { href: '/dsa', label: 'DSA', icon: Code2 },
    { href: '/dsa/visualizer', label: 'Visualizer', icon: Eye },
    { href: '/dsa/practice', label: 'Practice', icon: Terminal },
    { href: '/resources', label: 'Resources', icon: FileText },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/learn') {
      return (
        pathname === '/learn' ||
        (pathname.startsWith('/learn/') && !pathname.startsWith('/learn/roadmap'))
      );
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="sticky top-3.5 z-50 px-3 sm:px-6 w-full pointer-events-none">
      <header className="atlas-pill-nav max-w-[1180px] mx-auto px-3 sm:px-4 h-[58px] flex items-center justify-between pointer-events-auto">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-5">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-sky-400 via-cyan-300 to-teal-300 flex items-center justify-center shadow-sm shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <svg width="20" height="20" viewBox="0 0 40 40" aria-hidden="true">
                <path
                  d="M10 30 C 10 22, 20 25, 20 19 S 30 15, 30 10"
                  fill="none"
                  stroke="#07080d"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="10" cy="30" r="3.4" fill="#07080d" />
                <circle cx="20" cy="19.5" r="2.8" fill="#07080d" />
                <circle cx="30" cy="10" r="4.4" fill="#07080d" />
                <circle cx="30" cy="10" r="1.6" fill="#38bdf8" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-head text-[17px] font-bold tracking-tight text-white leading-none">
                System<span className="text-sky-400">Atlas</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-400 tracking-wide mt-0.5 leading-none">
                SD &amp; DSA Prep
              </span>
            </div>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-white/10 text-white shadow-inner'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-sky-400' : 'text-slate-500'}`} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/admin/content"
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition ${
              pathname.startsWith('/admin')
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
            }`}
            title="Admin Content Ingestion"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-xs font-semibold text-slate-200 transition"
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-sky-400" />
            Dashboard
          </Link>

          <Link
            href="/interviews"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#07080d] hover:shadow-[0_0_0_4px_rgba(56,189,248,0.22),0_8px_24px_rgba(56,189,248,0.35)] text-xs font-bold transition whitespace-nowrap"
          >
            Prep Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-1.5 rounded-full border border-white/15 bg-white/[0.05] text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-[1180px] mx-auto rounded-2xl border border-white/15 bg-[#0d1017]/95 backdrop-blur-xl p-3 shadow-2xl pointer-events-auto">
          <div className="grid grid-cols-2 gap-1.5">
            {links.map((link) => {
              const active = isActive(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                    active ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-sky-400" />
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/5"
            >
              <LayoutDashboard className="w-4 h-4 text-teal-400" />
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
