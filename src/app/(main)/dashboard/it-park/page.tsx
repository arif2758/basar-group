import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Laptop,
  Briefcase,
  Award,
  GraduationCap,
  Calendar,
  ArrowRight,
  Code,
  Sparkles,
} from "lucide-react";
import { dbConnect } from "@/lib/db";
import { User as UserModel } from "@/models/User";
import { ITCourseEnrollment } from "@/models/ITCourseEnrollment";
import { ITJobApplication } from "@/models/ITJobApplication";

export const metadata = {
  title: "আইটি পার্ক ড্যাশবোর্ড",
  description: "আপনার প্রযুক্তি দক্ষতা, কোর্স অগ্রগতি ও চাকরির আবেদন ব্যবস্থাপনা",
};

export const dynamic = "force-dynamic";

const ENROLL_STATUS: Record<string, { label: string; className: string }> = {
  pending: {
    label: "যাচাই চলছে",
    className: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50",
  },
  confirmed: {
    label: "নিশ্চিত",
    className: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
  cancelled: {
    label: "বাতিল",
    className: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50",
  },
};

const APP_STATUS: Record<string, { label: string; className: string }> = {
  applied: {
    label: "আবেদন জমা",
    className: "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/50",
  },
  shortlisted: {
    label: "শর্টলিস্টেড",
    className: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50",
  },
  interviewed: {
    label: "ইন্টারভিউ",
    className: "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/50",
  },
  hired: {
    label: "নির্বাচিত",
    className: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50",
  },
  rejected: {
    label: "বাতিল",
    className: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50",
  },
};

interface EnrollmentRow {
  _id: string;
  courseTitle: string;
  batchNumber: string;
  admissionRoll: string;
  paidAmount: number;
  status: string;
  createdAt: string;
}

interface ApplicationRow {
  _id: string;
  jobTitle: string;
  status: string;
  createdAt: string;
}

export default async function ITParkDashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/it-park");
  }

  let enrollments: EnrollmentRow[] = [];
  let applications: ApplicationRow[] = [];

  try {
    await dbConnect();
    const userEmail = session.user.email?.trim() || "";
    const dbUser = userEmail
      ? await UserModel.findOne({ email: userEmail }).select("mobile").lean<{ mobile?: string }>()
      : null;
    const userPhone = dbUser?.mobile?.trim() || "";

    const itOr: Record<string, string>[] = [];
    if (userEmail) itOr.push({ email: userEmail });
    if (userPhone) itOr.push({ phone: userPhone });

    if (itOr.length > 0) {
      const [rawEnrolls, rawApps] = await Promise.all([
        ITCourseEnrollment.find({ $or: itOr })
          .sort({ createdAt: -1 })
          .limit(20)
          .select("_id courseTitle batchNumber admissionRoll paidAmount status createdAt")
          .lean(),
        ITJobApplication.find({ $or: itOr })
          .sort({ createdAt: -1 })
          .limit(20)
          .select("_id jobTitle status createdAt")
          .lean(),
      ]);

      enrollments = JSON.parse(JSON.stringify(rawEnrolls));
      applications = JSON.parse(JSON.stringify(rawApps));
    }
  } catch (err) {
    console.error("IT Park dashboard fetch error:", err);
  }

  const confirmedCount = enrollments.filter((e) => e.status === "confirmed").length;

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header Banner - Ant Design Theme */}
      <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/40">
            <Laptop className="size-3.5" />
            <span>ডিপার্টমেন্ট #৪ — বাছার আইটি পার্ক</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            আইটি পার্ক ড্যাশবোর্ড
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
            প্রোগ্রামিং ও আইটি কোর্স অগ্রগতি, চাকরির আবেদন ট্র্যাকিং এবং টেক ইভেন্ট ও সেমিনারে অংশগ্রহণ পরিচালনা করুন।
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
          <Link
            href="/it-park/courses"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-10 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
          >
            <GraduationCap className="size-3.5 sm:size-4 text-purple-600 shrink-0" />
            <span>কোর্স খুঁজুন</span>
          </Link>
          <Link
            href="/it-park/jobs"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 h-10 rounded-xl text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90 shadow-xs whitespace-nowrap"
            style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
          >
            <Briefcase className="size-3.5 sm:size-4 shrink-0" />
            <span>চাকরির পোর্টাল</span>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
            <GraduationCap className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {enrollments.length.toLocaleString("bn-BD")} টি
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">আবেদনকৃত কোর্স</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
            <Briefcase className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {applications.length.toLocaleString("bn-BD")} টি
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">চাকরির আবেদন</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <Award className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {confirmedCount.toLocaleString("bn-BD")} টি
          </p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">নিশ্চিত ব্যাচ</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] transition-colors flex flex-col items-center text-center">
          <div className="size-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
            <Calendar className="size-5" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">সক্রিয়</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">ইভেন্ট আপডেট</p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-6">
        {/* Enrolled Courses Section */}
        <div className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Code className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  আমার কোর্সসমূহ ও ভর্তির অবস্থা
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  ওয়েব ডেভেলপমেন্ট, পাইথন, ফ্রিল্যান্সিং ও ডিজিটাল মার্কেটিং ট্রেনিং
                </p>
              </div>
            </div>
            <Link
              href="/it-park/courses"
              className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: "#1677ff" }}
            >
              <span>নতুন কোর্স দেখুন</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="py-12 px-4 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-3">
              <GraduationCap className="size-10 text-slate-400 dark:text-slate-500 mx-auto opacity-70" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                আপনি এখনো কোনো কোর্সে আবেদন করেননি
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                বাছার আইটি পার্কের প্রফেশনাল প্রযুক্তি কোর্সে যুক্ত হয়ে নিজের ক্যারিয়ার গড়ে তুলুন।
              </p>
              <Link
                href="/it-park/courses"
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl text-xs font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
              >
                <span>কোর্স ক্যাটালগ দেখুন</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#2a2a2a]">
              {enrollments.map((c) => {
                const badge = ENROLL_STATUS[c.status] || ENROLL_STATUS.pending;
                return (
                  <div
                    key={c._id}
                    className="py-3.5 first:pt-1 last:pb-1 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{c.courseTitle}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {c.batchNumber} • রোল: <span className="font-mono">{c.admissionRoll}</span> •{" "}
                        {new Date(c.createdAt).toLocaleDateString("bn-BD")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        ৳ {(c.paidAmount || 0).toLocaleString("bn-BD")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Career & Event Cards (2 equal columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Job Applications Card */}
          <div className="rounded-2xl p-6 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 flex flex-col justify-between transition-colors">
            <div className="space-y-3">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="size-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Briefcase className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    চাকরির আবেদন ও সিভি
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    আইটি সেক্টরে নিয়োগ ও ইন্টার্নশিপ আবেদনের স্ট্যাটাস
                  </p>
                </div>
              </div>

              {applications.length === 0 ? (
                <div className="p-6 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-2">
                  <Briefcase className="size-8 text-blue-500 mx-auto" />
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    কোনো চলমান আবেদন নেই
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    আমাদের ক্যারিয়ার পোর্টালে নিয়মিত নতুন আইটি সার্কুলার প্রকাশ করা হয়।
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-[#2a2a2a] bg-slate-50 dark:bg-[#262626] rounded-xl border border-slate-200/70 dark:border-[#303030] px-4">
                  {applications.map((a) => {
                    const badge = APP_STATUS[a.status] || APP_STATUS.applied;
                    return (
                      <div key={a._id} className="py-3 flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 dark:text-white truncate">{a.jobTitle}</p>
                          <p className="text-slate-500 dark:text-slate-400">
                            {new Date(a.createdAt).toLocaleDateString("bn-BD")}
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
              href="/it-park/jobs"
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl text-xs font-semibold transition-colors"
              style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
            >
              <span>চাকরির সার্কুলার দেখুন</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {/* IT Events & Hackathons Card */}
          <div className="rounded-2xl p-6 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] space-y-4 flex flex-col justify-between transition-colors text-center">
            <div className="space-y-3">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="size-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Calendar className="size-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    আইটি ইভেন্ট ও কর্মশালা
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    সেমিনার, হ্যাকাথন ও টেক ওয়ার্কশপে অংশগ্রহণ
                  </p>
                </div>
              </div>

              <div className="p-6 text-center rounded-2xl bg-slate-50 dark:bg-[#262626] border border-dashed border-slate-200 dark:border-[#303030] space-y-2">
                <Sparkles className="size-8 text-amber-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  আসন্ন ইভেন্টসমূহ
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  পরবর্তী সেমিনার ও অনলাইন কর্মশালার আসন বুক করুন।
                </p>
              </div>
            </div>

            <Link
              href="/it-park/events"
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl text-xs font-semibold transition-colors"
              style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
            >
              <span>ইভেন্ট শিডিউল দেখুন</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
