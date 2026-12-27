"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Mission() {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#070b14] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              আমাদের গল্প ও দর্শন
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight">
              একটি ছোট স্বপ্ন থেকে সবার জন্য সমন্বিত কার্যক্রম
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              বাছার পরিবারের একটি স্বপ্ন থেকে শুরু হয়েছিল আমাদের যাত্রা। এখন আমাদের লক্ষ্য—শিক্ষা, মানবসেবা, প্রযুক্তি দক্ষতা ও নির্ভরযোগ্য সেবার মাধ্যমে এলাকার প্রতিটি মানুষকে এগিয়ে নেওয়া।
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>আমাদের সম্পর্কে বিস্তারিত</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-[#303030] shadow-sm">
              <Image
                src="https://res.cloudinary.com/tanjumart/image/upload/v1794799459/Twilight_Coffee_Garden_Courtyard_ekoiva.png"
                alt="বাছার ইকো কোর্টইয়ার্ড ও কমিউনিটি হাব"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <div className="text-xs text-white/80">প্রতিষ্ঠিত</div>
                  <div className="text-lg font-black leading-tight">২০১৯</div>
                </div>
                <span className="text-[11px] font-semibold bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full">
                  Learn · Earn · Empower
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
