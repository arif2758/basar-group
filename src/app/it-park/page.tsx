import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Calendar,
  Building2,
  Shield,
  ArrowRight,
  PhoneCall,
  MessageSquare,
} from "lucide-react";
import { dbConnect } from "@/lib/db";
import { ITCourse } from "@/models/ITCourse";
import ITParkDesignCarousel from "./ITcomponents/ITParkDesignCarousel";
import { HeroBannerCarousel } from "@/components/common/HeroBannerCarousel";
import { IT_PARK_HERO_SLIDES } from "@/data/heroBanners";

export const metadata = {
  title: "বাছার আইটি পার্ক",
  description:
    "উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জে প্রযুক্তি শিক্ষা, স্কিল বুটক্যাম্প, ফ্রিল্যান্সিং ক্যারিয়ার ও ডিজিটাল কর্মসংস্থান প্ল্যাটফর্ম।",
};

export const dynamic = "force-dynamic";

const DEFAULT_PREVIEW_COURSES = [
  {
    _id: "c1",
    title: "ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট (Next.js, React ও Node.js)",
    batchNumber: "Batch-08",
    discountFee: 8500,
    courseFee: 12000,
    instructorName: "ইঞ্জি. মো আরিফ বাছার",
    description:
      "আধুনিক ওয়েব অ্যাপ তৈরি, API ডিজাইন, ক্লাউড ডিপ্লয়মেন্ট ও ফ্রিল্যান্সিং মার্কেটপ্লেসে কাজ পাওয়ার পূর্ণাঙ্গ বুটক্যাম্প।",
  },
  {
    _id: "c2",
    title: "প্রফেশনাল UI/UX ডিজাইন ও Figma মাস্টারি",
    batchNumber: "Batch-05",
    discountFee: 6500,
    courseFee: 10000,
    instructorName: "তানভীর আহমেদ",
    description:
      "ইউজার রিসার্চ, ওয়্যারফ্রেম, আধুনিক মোবাইল ও ওয়েব ইন্টারফেস ডিজাইন এবং ইন্টারঅ্যাক্টিভ প্রোটোটাইপিং।",
  },
];

export default async function ITParkOverviewPage() {
  let courses: any[] = [];

  try {
    await dbConnect();
    const rawCourses = await ITCourse.find({ status: { $ne: "completed" } })
      .sort({ isFeatured: -1, createdAt: -1 })
      .limit(2)
      .lean();
    courses = JSON.parse(JSON.stringify(rawCourses));
  } catch (err) {
    console.error("Error fetching overview data:", err);
  }

  const isPreview = courses.length === 0;
  const displayCourses = isPreview ? DEFAULT_PREVIEW_COURSES : courses.slice(0, 2);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Unified Hero Banner Carousel */}
      <div className="space-y-4">
        <HeroBannerCarousel
          slides={IT_PARK_HERO_SLIDES}
          accent="sky"
          rounded
          heightClass="h-[380px] sm:h-[430px] md:h-[470px]"
          ariaLabel="বাছার আইটি পার্ক হিরো ব্যানার"
        />

        {/* Compact Honest Highlights Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="space-y-0.5 text-center sm:text-left sm:px-2">
            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">৪+</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">কোর স্কিল ট্র্যাক</p>
          </div>
          <div className="space-y-0.5 text-center sm:text-left sm:px-2">
            <span className="text-xl sm:text-2xl font-black text-[#1677ff]">১০০%</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">প্রজেক্ট-ভিত্তিক শেখা</p>
          </div>
          <div className="space-y-0.5 text-center sm:text-left sm:px-2">
            <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">৫টি</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">ডেডিকেটেড সেবাকর্নার</p>
          </div>
          <div className="space-y-0.5 text-center sm:text-left sm:px-2">
            <span className="text-xl sm:text-2xl font-black text-purple-600 dark:text-purple-400">ইকো</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">উত্তর বালাশুর ক্যাম্পাস</p>
          </div>
        </div>
      </div>

      {/* 6 Quick Nav Hub Cards (all clickable) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            আইটি পার্কের প্রধান সেবাসমূহ
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">সব সেকশনে দ্রুত যান</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/it-park/courses"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-[#1677ff] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">প্রযুক্তি কোর্স ও বুটক্যাম্প</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              ওয়েব ডেভেলপমেন্ট, UI/UX ডিজাইন, পাইথন ও ডিজিটাল মার্কেটিং লাইভ কোর্স।
            </p>
          </Link>

          <Link
            href="/it-park/jobs"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">আইটি জব পোর্টাল</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              প্রযুক্তি পদের চাকরির সার্কুলার ও সরাসরি অনলাইন সিভি সাবমিশন সুবিধা।
            </p>
          </Link>

          <Link
            href="/it-park/events"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">সেমিনার ও হ্যাকাথন</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              টেক ওয়ার্কশপ, ফ্রিল্যান্সিং সেমিনার ও হ্যাকাথনে অংশগ্রহণ করুন।
            </p>
          </Link>

          <Link
            href="/it-park/coworking"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">কো-ওয়ার্কিং স্পেস</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              ফ্রিল্যান্সার ও স্টার্টআপদের জন্য হাই-স্পিড ইন্টারনেট ও নিরিবিলি ডেস্ক।
            </p>
          </Link>

          <Link
            href="/it-park/guardian"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">অভিভাবক গাইড</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              সন্তানের প্রযুক্তির সঠিক ব্যবহার ও সাইবার সিকিউরিটি সচেতনতা গাইড।
            </p>
          </Link>

          <Link
            href="/contact"
            className="p-5 bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-2xl shadow-xs hover:border-[#1677ff]/60 hover:-translate-y-0.5 transition-all space-y-2.5 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#1677ff] transition-colors flex items-center justify-between">
              <span className="text-slate-900 dark:text-white group-hover:text-[#1677ff]">পরামর্শ ও যোগাযোগ</span>
              <ArrowRight className="w-4 h-4 text-[#1677ff] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              কোর্স, কো-ওয়ার্কিং বা মেন্টরশিপ বিষয়ে সরাসরি আমাদের সাথে কথা বলুন।
            </p>
          </Link>
        </div>
      </div>

      {/* Featured Courses Callout */}
      <div className="bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] rounded-3xl p-5 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#1677ff]" />
                জনপ্রিয় কোর্স ও বুটক্যাম্প
              </h2>
              {isPreview && (
                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
                  নমুনা সূচি
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              আসন্ন ব্যাচগুলোতে প্রাক-নিবন্ধন ও বিস্তারিত সিলেবাস দেখুন
            </p>
          </div>
          <Link
            href="/it-park/courses"
            className="text-xs font-bold hover:underline flex items-center gap-1 cursor-pointer shrink-0"
            style={{ color: "#1677ff" }}
          >
            সব কোর্স দেখুন <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayCourses.map((c: any) => (
            <div
              key={c._id}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-[#262626] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-[#1677ff]">
                  {c.batchNumber || "New Batch"}
                </span>
                <span className="text-sm font-black text-slate-900 dark:text-white">
                  ৳ {(c.discountFee || c.courseFee || 8500).toLocaleString("bn-BD")}
                </span>
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{c.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{c.description}</p>
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{c.instructorName}</span>
                <Link
                  href="/it-park/courses"
                  className="text-xs font-bold hover:underline flex items-center gap-1 cursor-pointer"
                  style={{ color: "#1677ff" }}
                >
                  ভর্তি আবেদন <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Proposed IT Park Architectural Design Gallery (8 Designs + Lightbox) */}
      <section id="campus-gallery" className="scroll-mt-20">
        <ITParkDesignCarousel />
      </section>

      {/* Compact CTA Band (consistent with /about) */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-6 sm:p-8 text-white shadow-sm border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              প্রযুক্তি দক্ষতায় নিজেকে এগিয়ে নিতে চান?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              কোর্স নির্বাচন, ফি, কো-ওয়ার্কিং বুকিং বা মেন্টরশিপ বিষয়ে জানতে সরাসরি আমাদের সাথে যোগাযোগ করুন।
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              href="/it-park/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl text-xs sm:text-sm font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
            >
              <GraduationCap className="w-4 h-4" />
              কোর্সসমূহ দেখুন
            </Link>
            <a
              href="tel:+8801742413416"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl text-xs sm:text-sm font-bold transition-colors hover:bg-white/15"
              style={{
                backgroundColor: "rgba(255,255,255,0.08)",
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <PhoneCall className="w-4 h-4" />
              01742-413416
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
