"use client";

import Link from "next/link";
import { Heart, HelpCircle, Phone, ArrowRight } from "lucide-react";

export default function HomeCtaBand() {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#070b14] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          style={{
            background:
              "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #064e3b 100%)",
          }}
          className="relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-12 text-center shadow-lg border border-slate-700/40"
        >
          <div className="max-w-2xl mx-auto space-y-4">
            <h2
              style={{ color: "#ffffff" }}
              className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
            >
              একসাথে গড়ে তুলি একটি স্বনির্ভর ও মানবিক সমাজ
            </h2>
            <p
              style={{ color: "#e2e8f0" }}
              className="text-sm sm:text-base leading-relaxed"
            >
              অনুদান দিন, সহায়তার জন্য আবেদন করুন অথবা স্বেচ্ছাসেবক হিসেবে যুক্ত হয়ে আমাদের সাথে কাজ করুন।
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/foundation/donate"
                style={{
                  backgroundColor: "#1677ff",
                  color: "#ffffff",
                  borderColor: "transparent",
                }}
                className="w-full sm:w-auto h-11 px-7 rounded-full text-sm font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md"
              >
                <Heart className="w-4 h-4 fill-current shrink-0" />
                <span>অনুদান দিন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                href="/foundation/request-aid"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.50)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
                className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>সহায়তার আবেদন</span>
              </Link>
              <Link
                href="/contact"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.10)",
                  color: "#ffffff",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
                className="w-full sm:w-auto h-11 px-6 rounded-full text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>যোগাযোগ করুন</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
