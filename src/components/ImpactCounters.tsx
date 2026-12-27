"use client";

import {
  GraduationCap,
  BookOpen,
  Users,
  Sparkles,
  Briefcase,
} from "lucide-react";

const METRICS = [
  {
    id: "students",
    value: "১২৫০+",
    label: "শিক্ষার্থী সহায়তা",
    icon: GraduationCap,
    iconClass: "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400",
  },
  {
    id: "books",
    value: "৫০০+",
    label: "গ্রন্থাগারের বই",
    icon: BookOpen,
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "members",
    value: "২০০+",
    label: "সক্রিয় সদস্য",
    icon: Users,
    iconClass: "bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400",
  },
  {
    id: "jobs",
    value: "৮৫+",
    label: "স্থানীয় কর্মসংস্থান",
    icon: Briefcase,
    iconClass:
      "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
  },
  {
    id: "projects",
    value: "১৫+",
    label: "কমিউনিটি প্রকল্প",
    icon: Sparkles,
    iconClass:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
  },
];

export default function ImpactCounters() {
  return (
    <section
      aria-label="আমাদের প্রভাব"
      className="py-8 sm:py-10 bg-slate-50/70 dark:bg-[#0b101d] border-b border-slate-200/70 dark:border-slate-800/60 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {METRICS.map(({ id, value, label, icon: Icon, iconClass }, idx) => (
            <div
              key={id}
              className={`flex items-center gap-3 bg-white dark:bg-[#141414] rounded-xl px-4 py-3.5 border border-slate-200/80 dark:border-[#2a2a2a] shadow-xs ${
                idx === METRICS.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                  {value}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
