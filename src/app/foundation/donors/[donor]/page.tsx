import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  Crown,
  Heart,
  Info,
  ReceiptText,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  FUND_CATEGORY_LABELS,
  PAYMENT_METHOD_LABELS,
  TIER_META,
  formatBDT,
  formatBnDate,
  getPublicDonorBySlug,
} from "@/lib/foundation-donors";

export const dynamic = "force-dynamic";

const TIER_ICONS = {
  platinum: Crown,
  gold: Award,
  silver: Star,
  supporter: Heart,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ donor: string }>;
}): Promise<Metadata> {
  const { donor: slug } = await params;
  const result = await getPublicDonorBySlug(slug);

  if (!result) {
    return { title: "দাতা পাওয়া যায়নি | বাছার ফাউন্ডেশন" };
  }

  return {
    title: `${result.donor.name} — অনুদানের ইতিহাস | বাছার ফাউন্ডেশন`,
    description: `${result.donor.name}-এর বাছার ফাউন্ডেশনে মোট অনুদান ${formatBDT(
      result.donor.totalAmount
    )} এবং সম্পূর্ণ অনুদানের ইতিহাস।`,
  };
}

export default async function DonorDetailPage({
  params,
}: {
  params: Promise<{ donor: string }>;
}) {
  const { donor: slug } = await params;
  const result = await getPublicDonorBySlug(slug);

  if (!result) {
    notFound();
  }

  const { donor, isSampleData } = result;
  const tierMeta = TIER_META[donor.tierKey];
  const TierIcon = TIER_ICONS[donor.tierKey] ?? Heart;
  const initialChar = donor.name.trim().charAt(0) || "দ";

  return (
    <div className="w-full py-8 sm:py-12 px-4 sm:px-6 bg-slate-50 dark:bg-[#0b101d] transition-colors">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Link */}
        <Link
          href="/foundation/donors"
          style={{ color: "#1677ff" }}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:underline"
        >
          <ArrowLeft className="size-4 shrink-0" />
          <span>দাতাদের তালিকায় ফিরে যান</span>
        </Link>

        {/* Profile Summary Card */}
        <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div
              className={`size-16 sm:size-20 rounded-2xl bg-gradient-to-br ${tierMeta.color} text-white flex items-center justify-center text-2xl sm:text-3xl font-black shadow-md shrink-0`}
            >
              {initialChar}
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r ${tierMeta.color} text-white text-[11px] font-bold shadow-xs`}
                >
                  <TierIcon className="size-3" />
                  <span>{tierMeta.title}</span>
                </span>

                {isSampleData && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/50 text-sky-700 dark:text-sky-300 text-[11px] font-semibold">
                    <Info className="size-3" />
                    <span>নমুনা ইতিহাস</span>
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {donor.name}
              </h1>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                সর্বশেষ অনুদান: {formatBnDate(donor.lastDonationDate)}
              </p>
            </div>
          </div>

          {/* 3 Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100 dark:border-[#262626]">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200/80 dark:border-[#2a2a2a]">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                মোট অনুদান
              </p>
              <p className="text-lg sm:text-xl font-black text-[#1677ff] dark:text-[#4096ff] mt-0.5">
                {formatBDT(donor.totalAmount)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200/80 dark:border-[#2a2a2a]">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                মোট অবদান সংখ্যা
              </p>
              <p className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                {donor.donationCount.toLocaleString("bn-BD")} বার
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200/80 dark:border-[#2a2a2a]">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                যুক্ত হয়েছেন
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1">
                {formatBnDate(donor.firstDonationDate)}
              </p>
            </div>
          </div>
        </div>

        {/* Fund Breakdown */}
        <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            খাতভিত্তিক অবদান
          </h2>
          <div className="space-y-3">
            {donor.fundBreakdown.map((item) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatBDT(item.amount)}{" "}
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      ({item.percent.toLocaleString("bn-BD")}%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-[#222222] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1677ff] to-emerald-500"
                    style={{ width: `${Math.max(4, item.percent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full Contribution History */}
        <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ReceiptText className="size-5 text-emerald-600 dark:text-emerald-400" />
              <span>অনুদানের সম্পূর্ণ ইতিহাস</span>
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              মোট {donor.donationCount.toLocaleString("bn-BD")}টি রেকর্ড
            </span>
          </div>

          <div className="space-y-3">
            {donor.contributions.map((entry) => (
              <div
                key={entry.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#1b1b1b] border border-slate-200/80 dark:border-[#2a2a2a] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/50">
                      {FUND_CATEGORY_LABELS[entry.fundCategory] ?? "সাধারণ তহবিল"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="size-3.5" />
                      <span>যাচাইকৃত</span>
                    </span>
                  </div>

                  {entry.notes && (
                    <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                      {entry.notes}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3" />
                      {formatBnDate(entry.date)}
                    </span>
                    <span>•</span>
                    <span>
                      মাধ্যম: {PAYMENT_METHOD_LABELS[entry.paymentMethod] ?? entry.paymentMethod}
                    </span>
                    <span className="hidden sm:inline">•</span>
                    <span className="font-mono">{entry.receiptNumber}</span>
                  </div>
                </div>

                <div className="text-lg sm:text-xl font-black text-[#1677ff] dark:text-[#4096ff] shrink-0 sm:text-right">
                  {formatBDT(entry.amount)}
                </div>
              </div>
            ))}
          </div>

          {/* Privacy Guarantee */}
          <div className="pt-2 flex items-start gap-2 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p>
              গোপনীয়তার স্বার্থে দাতার মোবাইল নম্বর, ইমেইল এবং ট্রানজেকশন আইডি সর্বজনীন পেইজে প্রকাশ করা হয় না।
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-2">
          <Link
            href="/foundation/donate"
            style={{
              backgroundColor: "#1677ff",
              color: "#ffffff",
              borderColor: "transparent",
            }}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-sm"
          >
            <Heart className="size-4 fill-current" />
            <span>আপনিও এই মানবিক যাত্রায় অংশ নিন</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
