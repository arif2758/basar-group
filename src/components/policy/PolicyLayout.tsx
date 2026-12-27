import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/socialCustomSVGIcon/SocialCustomSVGIcon";

export type PolicyKey = "privacy" | "terms" | "refund";

const POLICY_TABS: Array<{ key: PolicyKey; label: string; href: string }> = [
  { key: "privacy", label: "গোপনীয়তা নীতি", href: "/privacy" },
  { key: "terms", label: "শর্তাবলী", href: "/terms" },
  { key: "refund", label: "রিফান্ড পলিসি", href: "/refund-policy" },
];

interface PolicyLayoutProps {
  activeTab: PolicyKey;
  title: string;
  subtitle: string;
  updatedAt?: string;
  children: React.ReactNode;
}

export default function PolicyLayout({
  activeTab,
  title,
  subtitle,
  updatedAt = "ডিসেম্বর ২০২৬",
  children,
}: PolicyLayoutProps) {
  return (
    <div className="w-full bg-slate-50/60 dark:bg-[#070b14] text-slate-900 dark:text-white transition-colors duration-200 pb-14">
      {/* Compact Hero */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #064e3b 100%)",
        }}
        className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(16,185,129,0.16) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/10 text-emerald-200 text-xs font-semibold mb-4">
            <span>📌 সর্বশেষ হালনাগাদ: {updatedAt}</span>
          </p>

          <h1
            style={{ color: "#ffffff" }}
            className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3"
          >
            {title}
          </h1>

          <p
            style={{ color: "#e2e8f0" }}
            className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6"
          >
            {subtitle}
          </p>

          {/* Policy Switcher Tabs */}
          <nav
            aria-label="নীতিমালা মেনু"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-black/35 border border-white/10 backdrop-blur-md"
          >
            {POLICY_TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  style={
                    isActive
                      ? { backgroundColor: "#1677ff", color: "#ffffff" }
                      : { color: "#e2e8f0" }
                  }
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "shadow-sm"
                      : "hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Content Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <article className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 sm:p-9 shadow-sm space-y-8">
          {children}

          {/* Contact Help Strip */}
          <div className="pt-6 border-t border-slate-200 dark:border-[#262626]">
            <div className="rounded-2xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200/80 dark:border-[#2d2d2d] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  📌 কোনো প্রশ্ন বা সহায়তার প্রয়োজন?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  সরাসরি WhatsApp বা ফোনে যোগাযোগ করুন — আমরা দ্রুত সমাধানের চেষ্টা করব।
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                <a
                  href={`https://wa.me/8801742413416?text=${encodeURIComponent(
                    `${title} সম্পর্কে জানতে চাই।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "#25D366", color: "#ffffff" }}
                  className="h-10 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+8801742413416"
                  style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
                  className="h-10 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>01742-413416</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
