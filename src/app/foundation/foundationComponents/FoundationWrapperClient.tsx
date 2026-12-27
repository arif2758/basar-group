"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Hero from "./Hero";
import QuickNavHub from "./QuickNavHub";
import {
  Heart,
  HelpCircle,
  ArrowRight,
  GraduationCap,
  Utensils,
  Stethoscope,
  Home,
  ShieldCheck,
  MapPin,
} from "lucide-react";

const COMPACT_STATS = [
  {
    value: "১,২৫০+",
    label: "শিক্ষার্থী সহায়তা",
    icon: GraduationCap,
    iconClass: "bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400",
  },
  {
    value: "৫০০+",
    label: "খাদ্য প্যাকেজ বিতরণ",
    icon: Utensils,
    iconClass:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
  },
  {
    value: "১৫০+",
    label: "বিনামূল্যে স্বাস্থ্যসেবা",
    icon: Stethoscope,
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400",
  },
  {
    value: "৮৫+",
    label: "পরিবার সহায়তা",
    icon: Home,
    iconClass:
      "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
  },
];

const CORE_FOCUS = [
  {
    title: "শিক্ষা বৃত্তি ও উপকরণ",
    desc: "বই-খাতা ও বৃত্তি দিয়ে সুবিধাবঞ্চিত শিক্ষার্থীদের পড়াশোনা চালু রাখা।",
    icon: GraduationCap,
    colorClass:
      "bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-sky-200/70 dark:border-sky-800/50",
  },
  {
    title: "খাদ্য ও জরুরি ত্রাণ",
    desc: "অসহায় পরিবারে নিয়মিত খাদ্য প্যাকেজ ও দুর্যোগকালীন জরুরি সহায়তা।",
    icon: Utensils,
    colorClass:
      "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200/70 dark:border-amber-800/50",
  },
  {
    title: "স্বাস্থ্য ও চিকিৎসা সহায়তা",
    desc: "বিনামূল্যে প্রাথমিক স্বাস্থ্যসেবা, ওষুধ ও জরুরি চিকিৎসায় পাশে থাকা।",
    icon: Stethoscope,
    colorClass:
      "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-800/50",
  },
];

function FoundationWrapperClient() {
  return (
    <div className="w-full bg-white dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200">
      {/* 1. Hero Section (untouched) */}
      <Hero />

      {/* 2. Compact Impact Counters Strip */}
      <section
        aria-label="আমাদের সামাজিক প্রভাব"
        className="py-6 sm:py-8 bg-slate-50/70 dark:bg-[#0b101d] border-b border-slate-200/70 dark:border-slate-800/60"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {COMPACT_STATS.map(({ value, label, icon: Icon, iconClass }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-white dark:bg-[#141414] rounded-xl px-3.5 py-3 sm:px-4 sm:py-3.5 border border-slate-200/80 dark:border-[#2a2a2a] shadow-xs"
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 ${iconClass}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                    {value}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Quick Navigation Hub into All 6 Sub-Pages */}
      <QuickNavHub />

      {/* 4. Concise Mission & Core Focus (replaces sprawling About/Programs/Stories/Gallery bloat) */}
      <section className="py-10 sm:py-14 bg-slate-50/70 dark:bg-[#0b101d] border-y border-slate-200/70 dark:border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left: Mission + 3 Focus Items */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1677ff] dark:text-[#4096ff] mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>স্বচ্ছতা ও মানবিক দায়বদ্ধতা</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                  স্থানীয় মানুষের পাশে স্বচ্ছ ও দীর্ঘমেয়াদি সহায়তা
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  কোনো মধ্যস্থতাকারী ছাড়াই শিক্ষা, খাদ্য ও চিকিৎসা সহায়তা সরাসরি প্রয়োজনীয় মানুষের হাতে পৌঁছে দিতে কাজ করছে বাছার ফাউন্ডেশন।
                </p>
              </div>

              <div className="space-y-2.5">
                {CORE_FOCUS.map(({ title, desc, icon: Icon, colorClass }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#141414] border border-slate-200/80 dark:border-[#2a2a2a]"
                  >
                    <span
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${colorClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href="/foundation/campaigns"
                  style={{ color: "#1677ff" }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                >
                  <span>সক্রিয় ক্যাম্পেইনসমূহ দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="hidden sm:inline text-xs text-slate-400">•</span>
                <Link
                  href="/foundation/donors"
                  style={{ color: "#059669" }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                >
                  <span>সম্মানিত দাতাদের তালিকা</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Single Strong Editorial Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-[#303030] shadow-sm">
                <Image
                  src="https://images.pexels.com/photos/6646944/pexels-photo-6646944.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="বাছার ফাউন্ডেশন মানবিক সহায়তা কার্যক্রম"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-[11px] text-white/80 font-medium inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-300" />
                      <span>উত্তর বালাশুর, শ্রীনগর</span>
                    </p>
                    <p className="text-sm font-bold leading-tight mt-0.5">
                      বাছার ফাউন্ডেশন
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-1 rounded-full whitespace-nowrap">
                    ১০০% স্বচ্ছতা
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Compact Bottom CTA Banner */}
      <section className="py-12 sm:py-14 bg-gradient-to-r from-blue-600 via-[#1677ff] to-sky-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="size-12 rounded-2xl bg-white/15 backdrop-blur-md text-white flex items-center justify-center mx-auto mb-4 shadow-md">
            <Heart className="size-6 fill-current" />
          </div>
          <h2
            style={{ color: "#ffffff" }}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2.5"
          >
            একটি উজ্জ্বল আগামীর জন্য আসুন হাত ধরি একসাথে
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-blue-100 leading-relaxed mb-6">
            আপনার ছোট্ট একটি সহায়তা বদলে দিতে পারে কোনো শিশু, শিক্ষার্থী বা পরিবারের ভবিষ্যৎ।
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/foundation/donate"
              style={{
                backgroundColor: "#ffffff",
                color: "#1677ff",
                borderColor: "transparent",
              }}
              className="w-full sm:w-auto h-11 px-7 rounded-full text-sm font-bold hover:brightness-95 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Heart className="size-4 fill-current shrink-0" />
              <span>অনলাইনে অনুদান দিন</span>
              <ArrowRight className="size-4 shrink-0" />
            </Link>

            <Link
              href="/foundation/request-aid"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.16)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.35)",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-bold backdrop-blur-md hover:brightness-110 transition-all active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <HelpCircle className="size-4 shrink-0" />
              <span>সহায়তার জন্য আবেদন করুন</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FoundationWrapperClient;
