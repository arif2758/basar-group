"use client";

import React from "react";
import {
  Crown,
  Award,
  Star,
  Heart,
  ArrowRight,
  Sparkles,
  Building2,
  Info,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import {
  formatBDT,
  type DonorTierGroup,
  type RecentDonationItem,
} from "@/lib/foundation-donor-utils";

interface DonorWallProps {
  tiers: DonorTierGroup[];
  recentDonors: RecentDonationItem[];
  corporatePartners: Array<{ name: string; role: string }>;
  isSampleData: boolean;
}

const TIER_ICONS = {
  platinum: Crown,
  gold: Award,
  silver: Star,
  supporter: Heart,
};

const DonorWall = ({
  tiers,
  recentDonors,
  corporatePartners,
  isSampleData,
}: DonorWallProps) => {
  return (
    <section className="py-8 sm:py-12 bg-slate-50 dark:bg-[#0b101d] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-[#2b2111] text-amber-600 dark:text-[#d89614] border border-amber-200/80 dark:border-[#594214] text-xs font-bold mb-3.5 tracking-wide shadow-xs">
            <Sparkles className="size-3.5" />
            <span>সম্মানিত দাতাদের প্রাচীর</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2.5 tracking-tight">
            যাঁদের উদারতায় দূর হচ্ছে সমাজের অন্ধকার
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            যেকোনো দাতার নামের ওপর ক্লিক করলেই তাঁর মোট অবদান ও অনুদানের সম্পূর্ণ ইতিহাস দেখতে পারবেন।
          </p>

          {isSampleData && (
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/50 text-sky-700 dark:text-sky-300 text-[11px] font-semibold">
              <Info className="size-3.5 shrink-0" />
              <span>নমুনা তালিকা — যাচাইকৃত আসল অনুদান যুক্ত হলে স্বয়ংক্রিয়ভাবে আপডেট হবে</span>
            </div>
          )}
        </div>

        {/* Donor Tiers */}
        <div className="space-y-6">
          {tiers.map((tier) => {
            const TierIcon = TIER_ICONS[tier.key] ?? Star;
            return (
              <div
                key={tier.key}
                className="bg-white dark:bg-[#141414] rounded-2xl p-5 sm:p-7 border border-slate-200 dark:border-[#303030] shadow-xs"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`bg-gradient-to-r ${tier.color} p-2.5 rounded-xl text-white shadow-xs shrink-0`}
                  >
                    <TierIcon className="size-4.5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {tier.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      অনুদান সীমা {tier.minAmountLabel}
                    </p>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    tier.donors.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"
                  } gap-3.5`}
                >
                  {tier.donors.map((donor) => {
                    const cardInner = (
                      <>
                        <div className="min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-1">
                              {donor.name}
                            </h4>
                            {!donor.isAnonymous && (
                              <ChevronRight className="size-4 text-slate-400 group-hover:text-[#1677ff] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                            <span>বছর: {donor.latestYear}</span>
                            <span>•</span>
                            <span>
                              {donor.donationCount.toLocaleString("bn-BD")} বার অনুদান
                            </span>
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-200/80 dark:border-[#262626] flex justify-between items-baseline gap-2">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                            {donor.isAnonymous ? "মোট অবদান" : "ইতিহাস দেখুন"}
                          </span>
                          <span className="text-sm sm:text-base font-extrabold text-[#1677ff] dark:text-[#4096ff]">
                            {formatBDT(donor.totalAmount)}
                          </span>
                        </div>
                      </>
                    );

                    if (donor.isAnonymous) {
                      return (
                        <div
                          key={donor.slug}
                          className="bg-slate-50 dark:bg-[#1b1b1b] p-4 rounded-xl border border-slate-200 dark:border-[#2a2a2a] flex flex-col justify-between"
                        >
                          {cardInner}
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={donor.slug}
                        href={`/foundation/donors/${donor.slug}`}
                        className="group bg-slate-50 dark:bg-[#1b1b1b] p-4 rounded-xl border border-slate-200 dark:border-[#2a2a2a] flex flex-col justify-between hover:border-[#1677ff] dark:hover:border-[#1677ff] hover:shadow-sm transition-all"
                      >
                        {cardInner}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Donations */}
        <div className="mt-8 rounded-2xl bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Heart className="size-4 text-rose-500 fill-current" />
              <span>সাম্প্রতিক অনুদানসমূহ</span>
            </h4>
            <span className="text-[11px] text-slate-400 font-medium">
              {isSampleData ? "নমুনা আপডেট" : "যাচাইকৃত আপডেট"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {recentDonors.map((rd) => {
              const content = (
                <>
                  <p className="font-bold text-slate-900 dark:text-white truncate">
                    {rd.donorName}
                  </p>
                  <p className="text-emerald-600 dark:text-[#49aa19] font-extrabold mt-0.5">
                    {formatBDT(rd.amount)}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {rd.dateLabel}
                  </p>
                </>
              );

              if (rd.donorSlug && !rd.isAnonymous) {
                return (
                  <Link
                    key={rd.id}
                    href={`/foundation/donors/${rd.donorSlug}`}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200 dark:border-[#2a2a2a] hover:border-[#1677ff] text-xs transition-colors"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <div
                  key={rd.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200 dark:border-[#2a2a2a] text-xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        {/* Strategic Partners */}
        <div className="mt-8">
          <h4 className="text-center text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-4">
            প্রাতিষ্ঠানিক ও কৌশলগত অংশীদারবৃন্দ
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {corporatePartners.map((cp) => (
              <div
                key={cp.name}
                className="p-4 rounded-xl bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] text-center"
              >
                <Building2 className="size-5 text-[#1677ff] dark:text-[#4096ff] mx-auto mb-1.5" />
                <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                  {cp.name}
                </h5>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {cp.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA to Donate */}
        <div className="mt-10 text-center">
          <Link
            href="/foundation/donate"
            style={{
              backgroundColor: "#1677ff",
              color: "#ffffff",
              borderColor: "transparent",
            }}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-xs"
          >
            <Heart className="size-4 fill-current" />
            <span>আপনিও মানবতার এই অভিযাত্রায় যুক্ত হোন</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DonorWall;
