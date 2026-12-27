import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PolicyLayout from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "গোপনীয়তা নীতি (Privacy Policy) | BASAR Group",
  description:
    "BASAR Group কীভাবে আপনার ব্যক্তিগত তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে তা জানুন।",
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      activeTab="privacy"
      title="গোপনীয়তা নীতি (Privacy Policy)"
      subtitle="আপনার ব্যক্তিগত তথ্য কীভাবে সংগ্রহ, ব্যবহার ও নিরাপদে রাখা হয় তার সহজ বিবরণ।"
    >
      <section>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          BASAR Group–এ আপনাকে স্বাগতম। আমাদের ওয়েবসাইট, সুপার শপ, গ্রন্থাগার,
          ফাউন্ডেশন অথবা আইটি পার্কের সেবা ব্যবহার করার মাধ্যমে আপনি এই গোপনীয়তা
          নীতির শর্তসমূহ মেনে নিচ্ছেন।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 তথ্য সংগ্রহ
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          সেবা প্রদানের প্রয়োজনে আমরা ব্যবহারকারীর কাছ থেকে নাম, মোবাইল নম্বর,
          ঠিকানা এবং প্রয়োজন অনুযায়ী (ঐচ্ছিক) ইমেইল সংগ্রহ করি। আপনি যখন অ্যাকাউন্ট
          তৈরি করেন, সুপার শপে অর্ডার দেন, বই ধার নেওয়ার আবেদন করেন, ফাউন্ডেশন
          বা কোর্সে যুক্ত হন কিংবা যোগাযোগ ফর্ম পূরণ করেন—তখন এই তথ্যগুলো নেওয়া হয়।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 তথ্য ব্যবহারের উদ্দেশ্য
        </h2>
        <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>🔸 অর্ডার ডেলিভারি, বই ধার ও সেবা পরিচালনা করা</p>
          <p>🔸 অর্ডার বা আবেদনের অবস্থা জানানো ও গ্রাহকের সাথে যোগাযোগ করা</p>
          <p>🔸 ওয়েবসাইট ও ব্যবহারকারীর অভিজ্ঞতা আরও সহজ ও উন্নত করা</p>
          <p>🔸 প্রতারণা ও ভুয়া অনুরোধ প্রতিরোধ করে প্ল্যাটফর্ম নিরাপদ রাখা</p>
          <p>🔸 নতুন সেবা বা প্রয়োজনীয় আপডেট জানানো</p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 তথ্যের নিরাপত্তা ও গোপনীয়তা
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          আমরা কখনোই আপনার ব্যক্তিগত তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি করি না।
          শুধুমাত্র সেবা সম্পন্ন করার জন্য (যেমন: ডেলিভারি, পেমেন্ট যাচাই বা
          কারিগরি সহায়তা) প্রয়োজনীয় ন্যূনতম তথ্য সীমিত পরিসরে ব্যবহৃত হতে পারে।
          এছাড়া আইনগত বাধ্যবাধকতা থাকলে প্রযোজ্য আইন অনুযায়ী পদক্ষেপ নেওয়া হবে।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 লগ ফাইল ও কুকিজ
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          ওয়েবসাইটের নিরাপত্তা ও সঠিক কার্যকারিতার জন্য আমাদের সিস্টেম ব্রাউজার
          ধরন, সময় ও সাধারণ লগ তথ্য সংরক্ষণ করতে পারে। পাশাপাশি আপনার কার্ট, লগইন
          অবস্থা ও থিম (লাইট/ডার্ক) মনে রাখতে আমরা কুকিজ ও লোকাল স্টোরেজ ব্যবহার
          করি। আপনি চাইলে ব্রাউজার সেটিংস থেকে কুকিজ বন্ধ করতে পারেন।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 আপনার অধিকার
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          আপনি যেকোনো সময় আপনার ব্যক্তিগত তথ্য জানতে, সংশোধন করতে অথবা মুছে
          ফেলার অনুরোধ করতে পারেন। এজন্য আমাদের{" "}
          <Link
            href="/contact"
            className="underline font-semibold text-[#1677ff] hover:text-[#4096ff]"
          >
            যোগাযোগ পেইজ
          </Link>{" "}
          অথবা নিচের ফোন/WhatsApp নম্বরে জানালে আমরা দ্রুত ব্যবস্থা নেবো।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 নীতিমালার পরিবর্তন
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          সময় ও সেবার প্রয়োজনে আমরা এই গোপনীয়তা নীতিমালা হালনাগাদ করতে পারি।
          পরিবর্তিত নীতিমালা এই পেইজে প্রকাশিত হওয়ার পর থেকেই কার্যকর হবে।
        </p>
      </section>
    </PolicyLayout>
  );
}
