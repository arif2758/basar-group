import type { Metadata } from "next";
import QuickDonation from "../foundationComponents/QuickDonation";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "অনলাইন অনুদান ও যাকাত | বাছার ফাউন্ডেশন",
  description:
    "বিকাশ, নগদ, রকেট বা ব্যাংকের মাধ্যমে নিরাপদে সরাসরি বাছার ফাউন্ডেশনে অনুদান ও যাকাত প্রদান করুন। তাৎক্ষণিক ডিজিটাল রসিদ সংগ্রহ করুন।",
  path: "/foundation/donate",
});

export default function DonatePage() {
  return (
    <div className="py-6 sm:py-10">
      <QuickDonation />
    </div>
  );
}
