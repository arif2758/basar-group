"use client";

import React from "react";
import { BookOpen, Users, Award, Truck } from "lucide-react";
import { HeroBannerCarousel } from "@/components/common/HeroBannerCarousel";
import { GRANTHAGAR_HERO_SLIDES } from "@/data/heroBanners";

const STATS = [
  {
    icon: BookOpen,
    value: "500+",
    label: "উপলব্ধ বই",
    iconClass:
      "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Users,
    value: "200+",
    label: "সক্রিয় সদস্য",
    iconClass:
      "bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-800/40 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Award,
    value: "50+",
    label: "উদার দাতা",
    iconClass:
      "bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-800/40 text-amber-500 dark:text-amber-400",
  },
  {
    icon: Truck,
    value: "30min",
    label: "ফ্রি ডেলিভারি",
    iconClass:
      "bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-800/40 text-purple-600 dark:text-purple-400",
  },
];

const HeroGranthagar: React.FC = () => {
  return (
    <div className="w-full text-slate-900 dark:text-white transition-colors duration-200">
      <HeroBannerCarousel
        slides={GRANTHAGAR_HERO_SLIDES}
        accent="emerald"
        heightClass="h-[380px] sm:h-[430px] md:h-[470px]"
        ariaLabel="বাছার গ্রন্থাগার হিরো ব্যানার"
      />

      {/* Compact Stats Strip — clean spacing below hero so pagination dots stay 100% visible */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-5 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map(({ icon: Icon, value, label, iconClass }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white dark:bg-[#1f1f1f] p-3.5 sm:p-4 rounded-2xl border border-slate-200 dark:border-[#303030] shadow-sm"
            >
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 ${iconClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
                  {value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroGranthagar;
