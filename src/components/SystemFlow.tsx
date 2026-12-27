"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Monitor,
  BookOpen,
  Heart,
  ArrowRight,
  CornerRightDown,
  TrendingUp,
  HandHeart,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

const INCOME_UNITS = [
  {
    name: "বাছার সুপার শপ",
    desc: "রেডি-টু-কুক ফিশ, কম্বো ও শাক-সবজি",
    href: "/super-shop",
    icon: ShoppingBag,
    iconClass:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/50",
  },
  {
    name: "বাছার আইটি পার্ক",
    desc: "প্রযুক্তি প্রশিক্ষণ ও ডিজিটাল সেবা",
    href: "/it-park",
    icon: Monitor,
    iconClass:
      "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border-purple-200/80 dark:border-purple-800/50",
  },
];

const IMPACT_UNITS = [
  {
    name: "বাছার গ্রন্থাগার",
    desc: "সবার জন্য উন্মুক্ত বই ও পাঠাগার",
    href: "/granthagar",
    icon: BookOpen,
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/50",
  },
  {
    name: "বাছার ফাউন্ডেশন",
    desc: "শিক্ষা, খাদ্য ও চিকিৎসা সহায়তা",
    href: "/foundation",
    icon: Heart,
    iconClass:
      "bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 border-sky-200/80 dark:border-sky-800/50",
  },
];

export default function SystemFlow() {
  return (
    <section
      id="system-flow"
      className="py-10 sm:py-14 bg-slate-50/70 dark:bg-[#0b101d] border-y border-slate-200/70 dark:border-slate-800/60 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1.5">
            আমাদের স্বপ্নের স্বনির্ভর চক্র
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            যে ডিপার্টমেন্টে আপনি কেনাকাটা করেন বা শেখেন, তার সুফল ফিরে যায় এলাকার মানুষের কল্যাণে।
          </p>
        </div>

        {/* 2-Pillar Flow: Income -> Impact */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-4 items-stretch">
          {/* Left: Income Engine */}
          <div className="bg-white dark:bg-[#141414] border border-emerald-200/90 dark:border-emerald-900/60 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                  শক্তির উৎস
                </h3>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/50 whitespace-nowrap shrink-0">
                স্বাবলম্বী
              </span>
            </div>

            <div className="space-y-2">
              {INCOME_UNITS.map(({ name, desc, href, icon: Icon, iconClass }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-50/80 dark:bg-[#1b1b1b] border border-slate-200/70 dark:border-[#2a2a2a] hover:border-emerald-400 dark:hover:border-emerald-700 transition-all"
                >
                  <span
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${iconClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
                      {name}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {desc}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Center Connector — Simple & Consistent */}
          <div className="flex items-center justify-center py-0.5 md:py-0">
            {/* Mobile: Clean Pill + Right-Down Corner Arrow */}
            <div className="md:hidden inline-flex items-center gap-1.5 pb-1">
              <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold whitespace-nowrap shadow-sm">
                সবটুকু ফিরে যায় সেবায়
              </span>
              <CornerRightDown
                aria-hidden="true"
                className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 translate-y-2.5"
                strokeWidth={2.5}
              />
            </div>

            {/* Desktop: Simple Green Circle Arrow */}
            <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-emerald-600 text-white shadow-sm">
              <ArrowRight className="w-5 h-5 shrink-0" />
            </div>
          </div>

          {/* Right: Social Impact / Spending */}
          <div className="bg-white dark:bg-[#141414] border border-sky-200/90 dark:border-sky-900/60 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#1677ff] text-white flex items-center justify-center shrink-0">
                  <HandHeart className="w-4 h-4" />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                  সমাজের কল্যাণে
                </h3>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/50 whitespace-nowrap shrink-0">
                মানবসেবা
              </span>
            </div>

            <div className="space-y-2">
              {IMPACT_UNITS.map(({ name, desc, href, icon: Icon, iconClass }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-slate-50/80 dark:bg-[#1b1b1b] border border-slate-200/70 dark:border-[#2a2a2a] hover:border-sky-400 dark:hover:border-sky-700 transition-all"
                >
                  <span
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${iconClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight truncate">
                      {name}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {desc}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 1-line summary */}
        <p className="mt-4 text-center text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <RefreshCw className="inline-block w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mr-1.5 -mt-0.5" />
          <span className="font-semibold text-slate-800 dark:text-slate-200">স্বনির্ভর পথচলা:</span>{" "}
          আপনার আস্থাই আমাদের মূল শক্তি—সুপার শপ ও আইটি পার্কের অগ্রগতিতেই গ্রন্থাগার ও ফাউন্ডেশন এগিয়ে চলে।
        </p>
      </div>
    </section>
  );
}
