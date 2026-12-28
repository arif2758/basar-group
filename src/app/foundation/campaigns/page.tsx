import type { Metadata } from "next";
import UrgentCauses from "../foundationComponents/UrgentCauses";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "চলমান মানবিক ক্যাম্পেইন | বাছার ফাউন্ডেশন",
  description:
    "বন্যার্তদের ত্রাণ, এতিম ও দরিদ্র শিশুদের শিক্ষাবৃত্তি, ফ্রি চিকিৎসা ও দুস্থ মায়েদের কর্মসংস্থান ক্যাম্পেইনের লাইভ হিসাব ও তথ্য।",
  path: "/foundation/campaigns",
  ogTitle: "সক্রিয় মানবিক ক্যাম্পেইন | বাছার ফাউন্ডেশন",
});

export default function CampaignsPage() {
  return (
    <div className="py-6 sm:py-10">
      <UrgentCauses />
    </div>
  );
}
