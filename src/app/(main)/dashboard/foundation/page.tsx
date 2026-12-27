import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  HandHeart,
  Receipt,
  FileText,
  Clock,
  ShieldCheck,
  PlusCircle,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { dbConnect } from "@/lib/db";
import { User as UserModel } from "@/models/User";
import { FoundationDonation } from "@/models/FoundationDonation";
import { FoundationAidRequest } from "@/models/FoundationAidRequest";

export const metadata = {
  title: "ফাউন্ডেশন ড্যাশবোর্ড",
  description: "আপনার অনুদান হিস্ট্রি, সাহায্যের আবেদন ও সমাজসেবা ট্র্যাকিং",
};

export const dynamic = "force-dynamic";

const FUND_LABELS: Record<string, string> = {
  education: "শিক্ষা তহবিল",
  medical: "চিকিৎসা সহায়তা",
  winter_relief: "শীতবস্ত্র বিতরণ",
  general: "সাধারণ তহবিল",
  food_pack: "খাদ্য সহায়তা",
  orphan_care: "এতিম সহায়তা",
};

const AID_LABELS: Record<string, string> = {
  medical: "চিকিৎসা সহায়তা",
  scholarship: "শিক্ষাবৃত্তি",
  winter_clothes: "শীতবস্ত্র",
  emergency_food: "জরুরি খাদ্য",
  livelihood: "স্বাবলম্বী সহায়তা",
  other: "অন্যান্য",
};

const STATUS_BADGES: Record<string, { label: string; className: string }> = {
  verified: {
    label: "ভেরিফায়েড",
    className: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
  pending: {
    label: "যাচাই চলছে",
    className: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50",
  },
  under_review: {
    label: "পর্যালোচনাধীন",
    className: "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/50",
  },
  approved: {
    label: "অনুমোদিত",
    className: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
  disbursed: {
    label: "প্রদান সম্পন্ন",
    className: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
  rejected: {
    label: "বাতিল",
    className: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50",
  },
};

interface DonationRow {
  _id: string;
  receiptNumber: string;
  amount: number;
  fundCategory: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

interface AidRow {
  _id: string;
  aidType: string;
  requestedAmount: number;
  status: string;
  createdAt: string;
}

export default async function FoundationDashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/foundation");
  }

  let donations: DonationRow[] = [];
  let aidRequests: AidRow[] = [];

  try {
    await dbConnect();
    const userEmail = session.user.email?.trim() || "";
    const dbUser = userEmail
      ? await UserModel.findOne({ email: userEmail }).select("mobile").lean<{ mobile?: string }>()
      : null;
    const userPhone = dbUser?.mobile?.trim() || "";

    const donationOr: Record<string, string>[] = [];
    if (userEmail) donationOr.push({ donorEmail: userEmail });
    if (userPhone) donationOr.push({ donorPhone: userPhone });

    const [rawDonations, rawAids] = await Promise.all([
      donationOr.length
        ? FoundationDonation.find({ $or: donationOr })
            .sort({ createdAt: -1 })
            .limit(20)
            .select("_id receiptNumber amount fundCategory paymentMethod status createdAt")
            .lean()
        : [],
      userPhone
        ? FoundationAidRequest.find({ phone: userPhone })
            .sort({ createdAt: -1 })
            .limit(10)
            .select("_id aidType requestedAmount status createdAt")
            .lean()
        : [],
    ]);

    donations = JSON.parse(JSON.stringify(rawDonations));
    aidRequests = JSON.parse(JSON.stringify(rawAids));
  } catch (err) {
    console.error("Foundation dashboard fetch error:", err);
  }

  const totalDonated = donations
    .filter((d) => d.status !== "rejected")
    .reduce((sum, d) => sum + (d.amount || 0), 0);
  const receiptCount = donations.filter((d) => d.status === "verified").length;

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header Banner - Ant Design Theme */}
      <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40">
            <Heart className="size-3.5" />
            <span>ডিপার্টমেন্ট #২ — বাছার ফাউন্ডেশন</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            ফাউন্ডেশন ড্যাশবোর্ড
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            আপনার দেওয়া অনুদানের ইতিহাস, মানি রিসিপ্ট, শিক্ষা/চিকিৎসা সহায়তার আবেদন ও সমাজকল্যাণমূলক কার্যক্রম পর্যবেক্ষণ করুন।
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
          <Link
            href="/foundation/donate"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-10 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
          >
            <HandHeart className="size-3.5 sm:size-4 text-rose-600 shrink-0" />
            <span>অনুদান প্রদান</span>
          </Link>
          <Link
            href="/foundation/request-aid"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-10 rounded-xl text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90 shadow-xs whitespace-nowrap"
            style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
          >
            <PlusCircle className="size-3.5 sm:size-4 shrink-0" />
            <span>সাহায্যের আবেদন</span>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
            <Heart className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            ৳ {totalDonated.toLocaleString("bn-BD")}
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">মোট অনুদান</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
            <Receipt className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {receiptCount.toLocaleString("bn-BD")} টি
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">ভেরিফায়েড রিসিপ্ট</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
            <FileText className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {aidRequests.length.toLocaleString("bn-BD")} টি
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">সহায়তা আবেদন</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <Users className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">সক্রিয়</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">ভলান্টিয়ার স্ট্যাটাস</p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-6">
        {/* Donation History Section */}
        <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <Receipt className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  আমার অনুদান হিস্ট্রি ও মানি রিসিপ্ট
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  আপনার ইমেইল বা প্রোফাইল মোবাইল নম্বরের সাথে মিল থাকা অনুদানসমূহ
                </p>
              </div>
            </div>
            <Link
              href="/foundation/donate"
              className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: "#1677ff" }}
            >
              <span>নতুন অনুদান দিন</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {donations.length === 0 ? (
            <div className="py-12 px-4 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-3">
              <Heart className="size-10 text-slate-400 dark:text-slate-500 mx-auto opacity-70" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                এখনো কোনো অনুদানের রেকর্ড পাওয়া যায়নি
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                বাছার ফাউন্ডেশন ডিপার্টমেন্টের মাধ্যমে দরিদ্র, অসহায় ও এতিমদের কল্যাণে আপনার হাত বাড়িয়ে দিন।
              </p>
              <Link
                href="/foundation/donate"
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl text-xs font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
              >
                <span>অনুদান পেজে যান</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#2a2a2a]">
              {donations.map((d) => {
                const badge = STATUS_BADGES[d.status] || STATUS_BADGES.pending;
                return (
                  <div
                    key={d._id}
                    className="py-3.5 first:pt-1 last:pb-1 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-rose-500 shrink-0" />
                        <span>{FUND_LABELS[d.fundCategory] || d.fundCategory}</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 pl-6">
                        রিসিপ্ট: <span className="font-mono">{d.receiptNumber}</span> •{" "}
                        {new Date(d.createdAt).toLocaleDateString("bn-BD")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-sm font-black text-slate-900 dark:text-white">
                        ৳ {(d.amount || 0).toLocaleString("bn-BD")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Aid Applications & Volunteering (2 equal columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Aid Applications Card */}
          <div className="rounded-2xl p-6 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 flex flex-col justify-between transition-colors">
            <div className="space-y-3">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="size-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <FileText className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    সাহায্য বা বৃত্তির আবেদন
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    চিকিৎসা, শিক্ষা বা জরুরি ত্রাণ সহায়তার আবেদনের অবস্থা
                  </p>
                </div>
              </div>

              {aidRequests.length === 0 ? (
                <div className="p-6 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-2">
                  <Clock className="size-8 text-amber-500 mx-auto" />
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    কোনো চলমান আবেদন নেই
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    জরুরি পরিস্থিতিতে বাছার ফাউন্ডেশন মানুষের পাশে দাঁড়াতে বদ্ধপরিকর।
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-[#2a2a2a] bg-slate-50 dark:bg-[#262626] rounded-xl border border-slate-200/70 dark:border-[#303030] px-4">
                  {aidRequests.map((aid) => {
                    const badge = STATUS_BADGES[aid.status] || STATUS_BADGES.pending;
                    return (
                      <div key={aid._id} className="py-3 flex items-center justify-between gap-2 text-xs">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {AID_LABELS[aid.aidType] || aid.aidType}
                          </p>
                          <p className="text-slate-500 dark:text-slate-400">
                            ৳ {(aid.requestedAmount || 0).toLocaleString("bn-BD")} •{" "}
                            {new Date(aid.createdAt).toLocaleDateString("bn-BD")}
                          </p>
                        </div>
                        <span
                          className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/foundation/request-aid"
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl text-xs font-semibold transition-colors"
              style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
            >
              <span>নতুন আবেদনের ফর্ম</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {/* Volunteering Card */}
          <div className="rounded-2xl p-6 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 flex flex-col justify-between transition-colors text-center">
            <div className="space-y-3">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="size-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Users className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    ভলান্টিয়ারিং ও সমাজকল্যাণ
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    রক্তদান, শীতবস্ত্র বিতরণ ও ত্রাণ কার্যক্রমে সক্রিয় অংশগ্রহণ
                  </p>
                </div>
              </div>

              <div className="p-6 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-2">
                <ShieldCheck className="size-8 text-emerald-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  ভলান্টিয়ার টিম সক্রিয়
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  পরবর্তী মানবসেবা ইভেন্টে আপনার এলাকার জন্য অবদান রাখুন।
                </p>
              </div>
            </div>

            <Link
              href="/foundation/volunteer"
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl text-xs font-semibold transition-colors"
              style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
            >
              <span>ভলান্টিয়ার নেটওয়ার্ক দেখুন</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
