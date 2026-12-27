import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "শর্তাবলী (Terms & Conditions) | BASAR Group",
  description:
    "BASAR Group-এর ওয়েবসাইট, সুপার শপ, গ্রন্থাগার, ফাউন্ডেশন ও আইটি পার্ক ব্যবহারের শর্তাবলী।",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <PolicyLayout
      activeTab="terms"
      title="শর্তাবলী (Terms & Conditions)"
      subtitle="আমাদের ওয়েবসাইট ও সেবাগুলো সুন্দরভাবে পরিচালনার জন্য কিছু সহজ ও স্বচ্ছ নিয়মাবলী।"
    >
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 1. অ্যাকাউন্ট ও প্রোফাইল তথ্য
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 1.1 আপনার অ্যাকাউন্টের পাসওয়ার্ড ও লগইন তথ্য একান্তই আপনার
            ব্যক্তিগত। এগুলো অন্য কারো সাথে শেয়ার না করার জন্য অনুরোধ করা হচ্ছে।
          </p>
          <p>
            📌 1.2 অর্ডার, বই ধার, ফাউন্ডেশন আবেদন বা কোর্স এনরোলমেন্টের সময় সঠিক
            নাম, সচল মোবাইল নম্বর ও স্পষ্ট ঠিকানা প্রদান করা জরুরি।
          </p>
          <p>
            📌 1.3 ভুয়া তথ্য, ছদ্মনাম বা প্রতারণামূলক অর্ডার/আবেদন শনাক্ত হলে
            সেটি বাতিল করার এবং প্রয়োজনে অ্যাকাউন্ট স্থগিত করার অধিকার BASAR
            Group সংরক্ষণ করে।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 2. সুপার শপ (রেডি-টু-কুক ফিশ, কম্বো ও শাক-সবজি)
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 2.1 আমাদের রেডি-টু-কুক পণ্যসমূহ প্যাক-ভিত্তিক এবং নির্ধারিত
            সেম-ডে টাইম স্লটে ডেলিভারি করা হয়। আবহাওয়া, বাজার পরিস্থিতি বা
            অনিবার্য কারণে ডেলিভারি সময়ে সামান্য পরিবর্তন হতে পারে।
          </p>
          <p>
            📌 2.2 প্রদর্শিত পণ্যের মূল্য, প্যাকের ওজন ও স্টক পূর্ব নোটিশ ছাড়াই
            পরিবর্তন হতে পারে। অর্ডার নিশ্চিত হওয়ার আগে আমাদের টিম প্রয়োজনে ফোনে
            কনফার্ম করবে।
          </p>
          <p>
            📌 2.3 পণ্য গ্রহণের সময় ডেলিভারিম্যানের সামনেই প্যাক ও পরিমাণ যাচাই
            করে নেওয়ার জন্য অনুরোধ করা হচ্ছে।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 3. গ্রন্থাগার, ফাউন্ডেশন ও আইটি পার্ক
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 3.1 গ্রন্থাগার থেকে ধার নেওয়া বই নির্ধারিত সময়ের মধ্যে পরিষ্কার ও
            অক্ষত অবস্থায় ফেরত দিতে হবে। বই ক্ষতিগ্রস্ত বা হারিয়ে গেলে কর্তৃপক্ষকে
            অবহিত করে সমাধান করতে হবে।
          </p>
          <p>
            📌 3.2 ফাউন্ডেশনের সহায়তা ও অনুদান কার্যক্রম স্বচ্ছতার সাথে পরিচালিত
            হয়। সহায়তা আবেদনে সঠিক ও যাচাইযোগ্য তথ্য প্রদান করা বাধ্যতামূলক।
          </p>
          <p>
            📌 3.3 আইটি পার্কের কোর্স, কর্মশালা ও ইভেন্টে শৃঙ্খলা এবং অন্যদের
            প্রতি সম্মান বজায় রাখা আবশ্যক।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 4. কনটেন্ট ও কপিরাইট
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 4.1 BASAR Group-এর অনুমতি ছাড়া ওয়েবসাইটের লেখা, ছবি, লোগো, ডিজাইন
            বা প্রশিক্ষণ উপকরণ বাণিজ্যিকভাবে কপি বা পুনঃবিতরণ করা যাবে না।
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-3 text-slate-900 dark:text-white">
          🔖 5. শর্তাবলী পরিবর্তন
        </h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <p>
            📌 5.1 আমাদের যেকোনো সেবা গ্রহণের মাধ্যমে আপনি উপরের শর্তাবলী মেনে
            নিচ্ছেন। প্রয়োজনে যেকোনো সময় এই শর্তাবলী সংশোধন বা হালনাগাদ করার
            অধিকার BASAR Group রাখে।
          </p>
        </div>
      </section>
    </PolicyLayout>
  );
}
