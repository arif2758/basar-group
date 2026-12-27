"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Target,
  Eye,
  Leaf,
  Phone,
  ExternalLink,
} from "lucide-react";
import ImpactCounters from "@/components/ImpactCounters";
import SystemFlow from "@/components/SystemFlow";
import { WhatsAppIcon } from "@/socialCustomSVGIcon/SocialCustomSVGIcon";

const TIMELINE = [
  {
    step: "২০১৯",
    title: "যাত্রা শুরু",
    desc: "ছোট্ট একটি স্বপ্ন ও পারস্পরিক ঐক্যের ভিত্তিতে উত্তর বালাশুরে আমাদের পথচলা শুরু।",
    badgeClass:
      "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/50",
  },
  {
    step: "বর্তমান",
    title: "চারটি ডিপার্টমেন্ট",
    desc: "গ্রন্থাগার, ফাউন্ডেশন, সুপার শপ ও আইটি পার্ক—একই ছাদের নিচে সমন্বিতভাবে সক্রিয়।",
    badgeClass:
      "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200/70 dark:border-sky-800/50",
  },
  {
    step: "পরবর্তী ধাপ",
    title: "উপজেলা জুড়ে",
    desc: "রেডি-টু-কুক হোম ডেলিভারি ও প্রযুক্তি প্রশিক্ষণ পুরো শ্রীনগরে পৌঁছে দেওয়া।",
    badgeClass:
      "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/50",
  },
  {
    step: "ভবিষ্যৎ",
    title: "স্বনির্ভর সমাজ",
    desc: "নিজেদের ডিপার্টমেন্টগুলোর শক্তিতেই শিক্ষা ও মানবসেবা যেন কখনো থেমে না থাকে।",
    badgeClass:
      "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/70 dark:border-purple-800/50",
  },
];

const VALUES = [
  {
    title: "সততা",
    desc: "কাজ, সেবা ও লেনদেনে সবসময় ন্যায় ও প্রতিশ্রুতিতে অবিচল।",
    icon: ShieldCheck,
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/50",
  },
  {
    title: "বাস্তব প্রভাব",
    desc: "দেখানোর জন্য নয়—মানুষের দৈনন্দিন জীবনে সত্যিকারের উপকার।",
    icon: Target,
    iconClass:
      "bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 border-sky-200/80 dark:border-sky-800/50",
  },
  {
    title: "স্বচ্ছতা",
    desc: "অনুদান, সহায়তা ও প্রতিটি ডিপার্টমেন্টে পরিষ্কার ও জবাবদিহিমূলক প্রক্রিয়া।",
    icon: Eye,
    iconClass:
      "bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/50",
  },
  {
    title: "স্থায়িত্ব",
    desc: "নিজেদের ডিপার্টমেন্টগুলোর শক্তিতেই দীর্ঘদিন ধরে ভালো কাজ চালিয়ে যাওয়া।",
    icon: Leaf,
    iconClass:
      "bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border-purple-200/80 dark:border-purple-800/50",
  },
];

export default function AboutComponent() {
  return (
    <div className="w-full bg-white dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200 overflow-x-clip">
      {/* 1. Cohesive Dark Slate -> Emerald Hero */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #064e3b 100%)",
        }}
        className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 75% 20%, rgba(16,185,129,0.18) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/10 text-emerald-200 text-xs font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>প্রতিষ্ঠিত ২০১৯ · উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ</span>
            </div>

            <h1
              style={{ color: "#ffffff" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4"
            >
              {"একটি ছোট স্বপ্ন থেকে "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300">
                সবার জন্য সমন্বিত কার্যক্রম
              </span>
            </h1>

            <p
              style={{ color: "#e2e8f0" }}
              className="text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7"
            >
              বাছার পরিবারের একটি স্বপ্ন থেকে শুরু হয়েছিল আমাদের যাত্রা। এখন আমাদের লক্ষ্য—শিক্ষা, মানবসেবা, প্রযুক্তি দক্ষতা ও নির্ভরযোগ্য সেবার মাধ্যমে এলাকার প্রতিটি মানুষকে একসাথে এগিয়ে নেওয়া।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="#system-flow"
                style={{
                  backgroundColor: "#1677ff",
                  color: "#ffffff",
                  borderColor: "transparent",
                }}
                className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-bold hover:brightness-110 transition-all shadow-md inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>আমাদের ডিপার্টমেন্টগুলো দেখুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <Link
                href="/contact"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.50)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
                className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>যোগাযোগ করুন</span>
              </Link>
            </div>
          </div>

          {/* Right Real Campus Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src="https://res.cloudinary.com/tanjumart/image/upload/v1794799459/Twilight_Coffee_Garden_Courtyard_ekoiva.png"
                alt="বাছার বাড়ি ক্যাম্পাস ও কমিউনিটি হাব"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <p className="text-[11px] text-white/80 font-medium">
                    আমাদের ক্যাম্পাস
                  </p>
                  <p className="text-sm sm:text-base font-bold leading-tight">
                    বাছার বাড়ি (Basar Bari)
                  </p>
                </div>
                <span className="text-[10px] sm:text-[11px] font-semibold bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full whitespace-nowrap">
                  Learn · Earn · Empower
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unified Real Metrics (Single Source of Truth with Home `/`) */}
      <ImpactCounters />

      {/* 3. Timeline / Our Journey (Compact 2-col on mobile) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="text-center mb-7 sm:mb-9">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1.5">
            আমাদের যাত্রা
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            স্থানীয় কার্যক্রম থেকে দীর্ঘমেয়াদি সামাজিক উন্নয়নের পথে আমাদের ধাপগুলো।
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TIMELINE.map(({ step, title, desc, badgeClass }) => (
            <div
              key={step}
              className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#141414] p-4 sm:p-5 shadow-xs"
            >
              <span
                className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border mb-2.5 ${badgeClass}`}
              >
                {step}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                {title}
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Self-Sustaining Model (Reused directly from Home `/`) */}
      <SystemFlow />

      {/* 5. Core Values (Compact 2-col on mobile) */}
      <section className="py-10 sm:py-14 bg-white dark:bg-[#070b14] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-9">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1.5">
              আমাদের মূল্যবোধ
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              যে নীতিগুলোর ওপর ভিত্তি করে আমাদের প্রতিটি সিদ্ধান্ত ও সেবা পরিচালিত হয়।
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {VALUES.map(({ title, desc, icon: Icon, iconClass }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#141414] p-4 sm:p-5 shadow-xs"
              >
                <span
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-3 ${iconClass}`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1">
                  {title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom CTA + Real Campus Bridge */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div
          style={{
            background:
              "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #064e3b 100%)",
          }}
          className="rounded-3xl p-7 sm:p-10 text-center shadow-lg border border-white/10"
        >
          <h2
            style={{ color: "#ffffff" }}
            className="text-2xl sm:text-3xl font-black tracking-tight mb-2.5"
          >
            আমাদের সাথে যুক্ত হোন
          </h2>
          <p
            style={{ color: "#e2e8f0" }}
            className="text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-6"
          >
            কোনো প্রশ্ন, পরামর্শ বা সরাসরি ক্যাম্পাস ভিজিট করতে চাইলে নির্দ্বিধায় যোগাযোগ করুন।
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
            <Link
              href="/contact"
              style={{
                backgroundColor: "#1677ff",
                color: "#ffffff",
                borderColor: "transparent",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-bold hover:brightness-110 transition-all shadow-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>যোগাযোগ করুন</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>

            <a
              href={`https://wa.me/8801742413416?text=${encodeURIComponent(
                "BASAR Group সম্পর্কে জানতে চাই।"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "#25D366",
                color: "#ffffff",
                borderColor: "transparent",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-bold hover:brightness-105 transition-all shadow-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href="tel:+8801742413416"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.50)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold hover:brightness-125 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>01742-413416</span>
            </a>

            <Link
              href="/#location"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.10)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
              className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>ম্যাপে অবস্থান</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
