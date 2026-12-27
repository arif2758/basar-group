import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "রিফান্ড ও রিটার্ন পলিসি (Refund Policy) | BASAR Group",
  description:
    "BASAR Group-এর সুপার শপ পণ্য ফেরত, রিপ্লেসমেন্ট ও রিফান্ড সংক্রান্ত নীতিমালা।",
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      activeTab="refund"
      title="রিফান্ড ও রিটার্ন পলিসি"
      subtitle="গ্রাহকের সন্তুষ্টি ও ন্যায্যতা নিশ্চিত করতে আমাদের রিটার্ন ও অর্থ ফেরত নীতিমালা।"
    >
      <section>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          BASAR Group সবসময় গ্রাহকের সন্তুষ্টি ও স্বচ্ছতায় বিশ্বাসী। আমাদের
          যেকোনো সেবা বা পণ্যের ক্ষেত্রে নিচের নিয়ম অনুযায়ী রিটার্ন, রিপ্লেসমেন্ট
          বা রিফান্ড প্রযোজ্য হবে।
        </p>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 সুপার শপ (রেডি-টু-কুক ফিশ, কম্বো ও শাক-সবজি)
        </h2>
        <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            🔸 রেডি-টু-কুক মাছ ও শাক-সবজি পচনশীল পণ্য হওয়ায় ডেলিভারি গ্রহণের সময়
            ডেলিভারিম্যানের সামনেই প্যাক ও মান দেখে নেওয়ার অনুরোধ করা হচ্ছে।
          </p>
          <p>
            🔸 ভুল পণ্য সরবরাহ, ওজনে উল্লেখযোগ্য গরমিল অথবা প্যাকেটে পণ্যের মান
            নষ্ট থাকলে ডেলিভারি পাওয়ার{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              ২ থেকে ৪ ঘণ্টার মধ্যে
            </span>{" "}
            ছবি বা ভিডিওসহ আমাদের WhatsApp বা ফোনে জানান।
          </p>
          <p>
            🔸 যাচাই সাপেক্ষে আমরা দ্রুত নতুন পণ্য রিপ্লেস করে দেবো অথবা প্রযোজ্য
            মূল্য ফেরত দেবো।
          </p>
          <p>
            🔸 পণ্য গ্রহণের পর সঠিকভাবে ফ্রিজে সংরক্ষণ না করলে, রান্না করে ফেললে বা
            ব্যবহারের পর রিটার্ন বা রিফান্ড গ্রহণযোগ্য হবে না।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 আইটি পার্ক ও অন্যান্য পেইড সেবা
        </h2>
        <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            🔸 কারিগরি ত্রুটি বা ভুলবশত নির্ধারিত মূল্যের চেয়ে অতিরিক্ত অর্থ বা
            একই পেমেন্ট দুবার কেটে নেওয়া হলে যাচাই শেষে অতিরিক্ত সম্পূর্ণ অর্থ ফেরত
            দেওয়া হবে।
          </p>
          <p>
            🔸 কোর্স বা কর্মশালা শুরুর আগে বাতিলের অনুরোধ জানালে নির্ধারিত নীতি
            অনুযায়ী রিফান্ড বিবেচনা করা হবে। তবে কোর্স শুরু হওয়ার পর আংশিক
            রিফান্ড প্রযোজ্য নয়।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 ফাউন্ডেশন অনুদান
        </h2>
        <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            🔸 স্বেচ্ছাপ্রণোদিত অনুদান সাধারণত অফেরতযোগ্য। তবে কারিগরি ত্রুটি বা
            ভুলবশত ডাবল ট্রানজেকশন হলে প্রমাণ সাপেক্ষে অতিরিক্ত অর্থ ফেরত দেওয়া
            হবে।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 রিফান্ড প্রক্রিয়া ও সময়সীমা
        </h2>
        <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 রিফান্ডের আবেদনের সময় আপনার নাম, অর্ডার/লেনদেন নম্বর, মোবাইল নম্বর
            এবং সমস্যার সংক্ষিপ্ত বিবরণ (প্রয়োজনে ছবি/ভিডিও) প্রদান করুন।
          </p>
          <p>
            📌 যে মাধ্যমে পেমেন্ট করা হয়েছে (যেমন: বিকাশ, নগদ বা রকেট) সাধারণত
            সেই একই মাধ্যমে অর্থ ফেরত দেওয়া হবে।
          </p>
          <p>
            📌 অনুরোধটি যাচাই ও অনুমোদনের পর{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              ৩ থেকে ৫ কার্যদিবসের মধ্যে
            </span>{" "}
            রিফান্ড সম্পন্ন করা হবে এবং ফোনে বা মেসেজে জানানো হবে।
          </p>
        </div>
      </section>
    </PolicyLayout>
  );
}
