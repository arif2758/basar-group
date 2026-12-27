"use client";

import { Star } from "lucide-react";

const QUOTES = [
  {
    id: 1,
    initial: "র",
    name: "রহিমা খাতুন",
    role: "গ্রন্থাগার সদস্য",
    quote:
      "বাছার গ্রন্থাগারের মাধ্যমে আমার ছেলের পড়ার আগ্রহ অনেক বেড়েছে। পরিবেশ ও সহায়তা দুটোই অসাধারণ।",
    avatarClass: "bg-emerald-600 text-white",
  },
  {
    id: 2,
    initial: "আ",
    name: "আবদুল করিম",
    role: "আইটি পার্ক শিক্ষার্থী",
    quote:
      "প্রযুক্তি প্রশিক্ষণের ফলেই আমি এখন অনলাইনে কাজ শিখে নিজের পায়ে দাঁড়ানোর আত্মবিশ্বাস পেয়েছি।",
    avatarClass: "bg-blue-600 text-white",
  },
  {
    id: 3,
    initial: "মো",
    name: "মোহাম্মদ আলী",
    role: "সুপার শপ ক্রেতা",
    quote:
      "পরিষ্কার ও রান্নার জন্য প্রস্তুত মাছ-সবজি সময়মতো হাতে পেয়ে দৈনন্দিন রান্না অনেক সহজ হয়ে গেছে।",
    avatarClass: "bg-amber-600 text-white",
  },
];

export default function Testimonials() {
  return (
    <section className="py-12 sm:py-14 bg-slate-50/70 dark:bg-[#0b101d] border-y border-slate-200/70 dark:border-slate-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
            সদস্য ও ক্রেতাদের অভিজ্ঞতা
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            যাঁরা আমাদের সেবা ব্যবহার করছেন তাঁদের কথা
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {QUOTES.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl p-6 flex flex-col shadow-xs"
            >
              <div className="flex items-center gap-0.5 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    style={{ fill: "#f59e0b", color: "#f59e0b" }}
                    className="w-4 h-4"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex-1 mb-5">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-[#262626]">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${item.avatarClass}`}
                >
                  {item.initial}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
