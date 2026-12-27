"use client";

import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/socialCustomSVGIcon/SocialCustomSVGIcon";

const MAPS_SHORT_URL = "https://maps.app.goo.gl/RhT13S2JtbtzLyiW8";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=23.5305009,90.2230053&z=17&t=k&hl=bn&output=embed";

export default function HomeLocationMap() {
  return (
    <section
      id="location"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/70 dark:bg-[#0b1120] transition-colors"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
            আমাদের অবস্থান
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            সরাসরি বাছার বাড়ি ক্যাম্পাসে আসুন অথবা ম্যাপ দেখে দিকনির্দেশনা নিন
          </p>
        </div>

        <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Location Details & Actions */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    বাছার বাড়ি (Basar Bari)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ, বাংলাদেশ
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-slate-100 dark:border-[#262626]">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white mb-1">
                    খোলার সময়
                  </p>
                  <p className="flex justify-between gap-3">
                    <span>শনি – বৃহস্পতি</span>
                    <span className="font-semibold">সকাল ৯ – রাত ৯</span>
                  </p>
                  <p className="flex justify-between gap-3">
                    <span>শুক্রবার</span>
                    <span className="font-semibold">বিকাল ৩ – রাত ৯</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={MAPS_SHORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: "#1677ff", color: "#ffffff" }}
                className="w-full h-11 px-5 rounded-xl text-sm font-bold hover:brightness-110 transition-all shadow-xs flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Google Maps-এ খুলুন</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/8801742413416?text=${encodeURIComponent(
                    "বাছার বাড়ি লোকেশন ও সেবা সম্পর্কে জানতে চাই।"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "#25D366", color: "#ffffff" }}
                  className="w-full sm:flex-1 shrink-0 h-11 px-4 rounded-xl text-sm font-bold hover:brightness-105 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+8801742413416"
                  style={{
                    backgroundColor: "#0f172a",
                    color: "#ffffff",
                  }}
                  className="w-full sm:flex-1 shrink-0 h-11 px-4 rounded-xl text-sm font-bold border border-white/10 hover:brightness-125 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>01742-413416</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Satellite Google Map */}
          <div className="lg:col-span-7 relative h-72 sm:h-80 lg:h-full lg:min-h-[340px] w-full bg-slate-100 dark:bg-[#1a1a1a] border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#303030]">
            <iframe
              title="বাছার বাড়ি (Basar Bari) লোকেশন ম্যাপ"
              src={MAPS_EMBED_URL}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
