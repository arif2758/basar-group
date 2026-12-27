"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Heart,
  ShoppingBag,
  Laptop,
  TreePine,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Layers,
  Users,
  Search,
  ChevronRight,
  Package,
} from "lucide-react";

export interface AdminStatsData {
  totalUsers: number;
  totalFamilyMembers: number;
  pendingFamilyRequests: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalBorrows: number;
  pendingBorrows: number;
  activeBorrows: number;
  activeFoundationProjects: number;
  pendingDonations: number;
  pendingAidRequests: number;
  totalITCourses: number;
  totalITEnrollments: number;
  pendingITEnrollments: number;
  activeITJobs: number;
  recentFamilyRequests: Array<{
    _id: string;
    title: string;
    parentKey: string;
    parentName?: string;
    status: string;
    createdAt: string;
  }>;
  recentOrders: Array<{
    _id: string;
    orderNumber: string;
    customerPhone: string;
    totalAmount?: number;
    status?: string;
    createdAt: string;
  }>;
  recentBorrows: Array<{
    _id: string;
    borrowCode: string;
    recipientName: string;
    phone: string;
    bookTitles: string;
    status: string;
    createdAt: string;
  }>;
}

interface AdminOverviewClientProps {
  stats: AdminStatsData;
  adminName: string;
}

const ORDER_STATUS_BN: Record<string, string> = {
  pending: "পেন্ডিং",
  confirmed: "নিশ্চিত",
  processing: "প্রসেসিং",
  shipped: "শিপড",
  delivered: "ডেলিভার্ড",
  cancelled: "বাতিল",
  returned: "রিটার্ন",
};

export default function AdminOverviewClient({
  stats,
  adminName,
}: AdminOverviewClientProps) {
  const [filterQuery, setFilterQuery] = useState("");

  const totalPendingActions =
    stats.pendingFamilyRequests +
    stats.pendingOrders +
    stats.pendingBorrows +
    stats.pendingDonations +
    stats.pendingAidRequests +
    stats.pendingITEnrollments;

  const bn = (n: number) => n.toLocaleString("bn-BD");

  // ৪টি ডিপার্টমেন্ট + ফ্যামিলি ট্রি (ক্রম: ১. লাইব্রেরি, ২. ফাউন্ডেশন, ৩. সুপার শপ, ৪. আইটি পার্ক, ৫. ফ্যামিলি ট্রি)
  const modules = [
    {
      id: "library",
      serial: 1,
      kind: "ডিপার্টমেন্ট",
      title: "লাইব্রেরি (গ্রন্থাগার)",
      tagline: "ডিজিটাল ক্যাটালগ, বই ধার ও পাঠক ট্র্যাকিং",
      icon: BookOpen,
      adminHref: "/admin/library",
      publicHref: "/granthagar",
      status: "সক্রিয়",
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40",
      metrics: [
        { label: "মোট বই ধার", value: `${bn(stats.totalBorrows)} টি` },
        { label: "পেন্ডিং আবেদন", value: `${bn(stats.pendingBorrows)} টি` },
        { label: "চলতি / সক্রিয়", value: `${bn(stats.activeBorrows)} টি` },
      ],
    },
    {
      id: "foundation",
      serial: 2,
      kind: "ডিপার্টমেন্ট",
      title: "ফাউন্ডেশন",
      tagline: "মানবসেবা, চিকিৎসা সহায়তা ও অনুদান ফান্ড",
      icon: Heart,
      adminHref: "/admin/foundation",
      publicHref: "/foundation",
      status: "সক্রিয়",
      iconColor: "text-rose-600 dark:text-rose-400",
      iconBg: "bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40",
      metrics: [
        { label: "সক্রিয় প্রজেক্ট", value: `${bn(stats.activeFoundationProjects)} টি` },
        { label: "পেন্ডিং অনুদান", value: `${bn(stats.pendingDonations)} টি` },
        { label: "পেন্ডিং আবেদন", value: `${bn(stats.pendingAidRequests)} টি` },
      ],
    },
    {
      id: "shop",
      serial: 3,
      kind: "ডিপার্টমেন্ট",
      title: "সুপার শপ",
      tagline: "রেডি-টু-কুক পণ্য, ইনভেন্টরি ও অর্ডার ডেলিভারি",
      icon: ShoppingBag,
      adminHref: "/admin/shop",
      publicHref: "/super-shop",
      status: "সক্রিয়",
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBg: "bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/40",
      metrics: [
        { label: "ইনভেন্টরি পণ্য", value: `${bn(stats.totalProducts)} টি` },
        { label: "সর্বমোট অর্ডার", value: `${bn(stats.totalOrders)} টি` },
        { label: "পেন্ডিং অর্ডার", value: `${bn(stats.pendingOrders)} টি` },
      ],
    },
    {
      id: "it-park",
      serial: 4,
      kind: "ডিপার্টমেন্ট",
      title: "আইটি পার্ক",
      tagline: "প্রযুক্তি প্রশিক্ষণ, কোর্স ভর্তি ও ক্যারিয়ার পোর্টাল",
      icon: Laptop,
      adminHref: "/admin/it-park",
      publicHref: "/it-park",
      status: "সক্রিয়",
      iconColor: "text-purple-600 dark:text-purple-400",
      iconBg: "bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40",
      metrics: [
        { label: "আইটি কোর্স", value: `${bn(stats.totalITCourses)} টি` },
        { label: "ভর্তি আবেদন", value: `${bn(stats.totalITEnrollments)} টি` },
        { label: "সক্রিয় জব", value: `${bn(stats.activeITJobs)} টি` },
      ],
    },
    {
      id: "family-tree",
      serial: 5,
      kind: "বংশলতিকা",
      title: "ফ্যামিলি ট্রি",
      tagline: "বংশলতিকা সদস্য, সম্পর্ক ম্যাপিং ও রেকর্ড",
      icon: TreePine,
      adminHref: "/admin/family-tree",
      publicHref: "/family-tree",
      status: "সক্রিয়",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40",
      metrics: [
        { label: "নথিভুক্ত সদস্য", value: `${bn(stats.totalFamilyMembers)} জন` },
        { label: "পেন্ডিং রিকোয়েস্ট", value: `${bn(stats.pendingFamilyRequests)} টি` },
        { label: "প্রজন্ম বিস্তার", value: "৬ টি" },
      ],
    },
  ];

  const filteredModules = modules.filter(
    (m) =>
      m.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      m.tagline.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="w-full space-y-6">
      {/* ── 1. Top Admin Welcome Banner ── */}
      <div className="rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-5 sm:p-7 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#1677ff] dark:bg-blue-950/50 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/40">
              <Sparkles className="size-3.5" />
              <span>বাছার গ্রুপ সেন্ট্রাল অ্যাডমিন কন্ট্রোল</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              স্বাগতম, {adminName || "সুপার অ্যাডমিন"}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              সেন্ট্রাল অ্যাডমিন প্যানেল থেকে ৪টি ডিপার্টমেন্ট ও ফ্যামিলি ট্রির লাইভ ডেটাবেজ রেকর্ড ও অপারেশন পরিচালনা করুন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>সিস্টেম লাইভ ও স্বাভাবিক</span>
            </div>
            <Link
              href="/admin/users"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-semibold transition-colors shadow-xs"
              style={{ backgroundColor: "#f1f5f9", color: "#0f172a", border: "1px solid #cbd5e1" }}
            >
              <Users className="size-3.5 text-blue-600" />
              <span>ইউজার কন্ট্রোল</span>
            </Link>
            <Link
              href="/admin/family-tree"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-semibold transition-opacity hover:opacity-90 shadow-xs"
              style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
            >
              <TreePine className="size-3.5" />
              <span>ফ্যামিলি ট্রি</span>
            </Link>
          </div>
        </div>

        {/* Quick Highlights Strip */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#2a2a2a] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <ShieldCheck className="size-4 text-[#1677ff] shrink-0" />
            <span>রোল: সুপার অ্যাডমিন</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Layers className="size-4 text-emerald-500 shrink-0" />
            <span>সক্রিয় মডিউল: ৫ টি</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Users className="size-4 text-purple-500 shrink-0" />
            <span>মোট রেজিস্টার্ড ইউজার: {bn(stats.totalUsers)}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Clock className="size-4 text-amber-500 shrink-0" />
            <span>
              {totalPendingActions > 0
                ? `${bn(totalPendingActions)} টি পেন্ডিং অ্যাকশন`
                : "সব আবেদন আপডেট"}
            </span>
          </div>
        </div>
      </div>

      {/* ── 2. Global KPI Summary Row ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              সক্রিয় মডিউল
            </span>
            <div className="size-7 rounded-lg bg-blue-50 dark:bg-[#262626] flex items-center justify-center text-[#1677ff]">
              <Layers className="size-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">৫</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">টি</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              ফ্যামিলি সদস্য
            </span>
            <div className="size-7 rounded-lg bg-emerald-50 dark:bg-[#262626] flex items-center justify-center text-emerald-600">
              <TreePine className="size-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {bn(stats.totalFamilyMembers)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">জন</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              শপ অর্ডার
            </span>
            <div className="size-7 rounded-lg bg-amber-50 dark:bg-[#262626] flex items-center justify-center text-amber-600">
              <ShoppingBag className="size-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {bn(stats.totalOrders)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">টি</span>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              মোট ইউজার
            </span>
            <div className="size-7 rounded-lg bg-purple-50 dark:bg-[#262626] flex items-center justify-center text-purple-600">
              <Users className="size-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {bn(stats.totalUsers)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">জন</span>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              পেন্ডিং রিভিউ
            </span>
            <div className="size-7 rounded-lg bg-rose-50 dark:bg-[#262626] flex items-center justify-center text-rose-600">
              <AlertCircle className="size-4" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-xl sm:text-2xl font-bold text-rose-600 dark:text-rose-400">
              {bn(totalPendingActions)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">টি অ্যাকশন</span>
          </div>
        </div>
      </div>

      {/* ── 3. The 4 Departments + Family Tree Hub ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
              <span>ডিপার্টমেন্ট ও মডিউল ওভারভিউ</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#1677ff] font-semibold">
                ৪ ডিপার্টমেন্ট + ফ্যামিলি ট্রি
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              প্রতিটি মডিউলের ডেডিকেটেড অ্যাডমিন কনসোল ও লাইভ অপারেশন পরিচালনা করুন
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="ডিপার্টমেন্ট খুঁজুন..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-[#1677ff] dark:focus:border-[#1677ff] transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="group rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:border-[#1677ff] dark:hover:border-[#1677ff] hover:shadow-[0_8px_20px_0_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#262626] text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-[#333]">
                    #{bn(mod.serial)} {mod.kind}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {mod.status}
                  </span>
                </div>

                <div className="flex flex-col items-center text-center my-3">
                  <div
                    className={`size-16 sm:size-18 rounded-2xl flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-105 shadow-xs ${mod.iconBg}`}
                  >
                    <Icon className={`size-8 sm:size-9 ${mod.iconColor}`} />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1677ff] dark:group-hover:text-[#1677ff] transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed mt-1.5">
                    {mod.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100 dark:border-[#2a2a2a] my-2">
                  {mod.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-100 dark:border-[#262626] p-2 text-center"
                    >
                      <span className="block text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                        {metric.label}
                      </span>
                      <span className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Link
                    href={mod.adminHref}
                    className="w-full h-10 px-4 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 transition-opacity hover:opacity-90 shadow-xs active:scale-[0.98]"
                    style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
                  >
                    <span>অ্যাডমিন কন্ট্রোল</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <div className="flex items-center justify-between px-1 text-[11px]">
                    <span className="text-slate-400 dark:text-slate-500">পাবলিক প্রিভিউ:</span>
                    <Link
                      href={mod.publicHref}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#1677ff] dark:hover:text-[#1677ff] transition-colors font-medium"
                    >
                      <span>ভিজিট করুন</span>
                      <ExternalLink className="size-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 4. Quick Attention / Recent Alerts Section ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
        {/* Family Tree Pending Requests Card */}
        <div className="rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-5 sm:p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <TreePine className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  ফ্যামিলি ট্রি পেন্ডিং আবেদন
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  নতুন সদস্য যুক্ত হওয়ার আবেদন পর্যালোচনা
                </p>
              </div>
            </div>
            <Link
              href="/admin/family-tree"
              className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: "#1677ff" }}
            >
              <span>সকল আবেদন</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>

          {stats.recentFamilyRequests.length === 0 ? (
            <div className="py-8 text-center rounded-xl bg-slate-50/50 dark:bg-[#141414] border border-dashed border-slate-200 dark:border-[#2a2a2a]">
              <CheckCircle2 className="size-8 text-emerald-500 mx-auto mb-2 opacity-80" />
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                কোনো পেন্ডিং আবেদন নেই!
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                সকল ফ্যামিলি রিকোয়েস্ট আপডেট করা হয়েছে।
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {stats.recentFamilyRequests.map((req) => (
                <div
                  key={req._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-100 dark:border-[#262626]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {req.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      অভিভাবক: {req.parentName || req.parentKey}
                    </p>
                  </div>
                  <Link
                    href="/admin/family-tree"
                    className="shrink-0 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40 hover:bg-emerald-100 transition-colors"
                  >
                    রিভিউ
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Super Shop Recent Orders Card */}
        <div className="rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-5 sm:p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <ShoppingBag className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  সুপার শপ সাম্প্রতিক অর্ডার
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  নতুন কেনাকাটা ও ডেলিভারি স্ট্যাটাস
                </p>
              </div>
            </div>
            <Link
              href="/admin/shop"
              className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: "#1677ff" }}
            >
              <span>সকল অর্ডার</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <div className="py-8 text-center rounded-xl bg-slate-50/50 dark:bg-[#141414] border border-dashed border-slate-200 dark:border-[#2a2a2a]">
              <Package className="size-8 text-amber-500 mx-auto mb-2 opacity-80" />
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                সাম্প্রতিক কোনো অর্ডার নেই
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                সুপার শপের নতুন অর্ডার আসলে এখানে প্রদর্শিত হবে।
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {stats.recentOrders.map((ord) => (
                <div
                  key={ord._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-100 dark:border-[#262626]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      অর্ডার #{ord.orderNumber}
                      {ord.status ? (
                        <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/40">
                          {ORDER_STATUS_BN[ord.status] || ord.status}
                        </span>
                      ) : null}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      ফোন: {ord.customerPhone} · ৳ {bn(ord.totalAmount || 0)}
                    </p>
                  </div>
                  <Link
                    href="/admin/shop"
                    className="shrink-0 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800/40 hover:bg-blue-100 transition-colors"
                  >
                    বিস্তারিত
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Library Recent Borrows Card */}
        <div className="rounded-2xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] p-5 sm:p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[#1677ff] dark:text-blue-400 flex items-center justify-center">
                <BookOpen className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  গ্রন্থাগার — পেন্ডিং বই ধারের আবেদন
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  নতুন বই ধারের আবেদন যা অনুমোদন পেন্ডিং
                </p>
              </div>
            </div>
            <Link
              href="/admin/library"
              className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: "#1677ff" }}
            >
              <span>সব রেকর্ড</span>
              <ChevronRight className="size-3.5" />
            </Link>
          </div>

          {stats.recentBorrows.length === 0 ? (
            <div className="py-8 text-center rounded-xl bg-slate-50/50 dark:bg-[#141414] border border-dashed border-slate-200 dark:border-[#2a2a2a]">
              <CheckCircle2 className="size-8 text-blue-400 mx-auto mb-2 opacity-80" />
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                কোনো পেন্ডিং বই ধারের আবেদন নেই
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                সব আবেদন প্রসেস করা হয়েছে।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {stats.recentBorrows.map((borrow) => (
                <div
                  key={borrow._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-100 dark:border-[#262626]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                      {borrow.borrowCode}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                      {borrow.recipientName} · {borrow.phone}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                      {borrow.bookTitles}
                    </p>
                  </div>
                  <Link
                    href="/admin/library"
                    className="shrink-0 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800/40 hover:bg-blue-100 transition-colors"
                  >
                    রিভিউ
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
