import type { Metadata } from "next";
import AidRequestSection from "../foundationComponents/AidRequestSection";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "মানবিক সহায়তার আবেদন | বাছার ফাউন্ডেশন",
  description:
    "চিকিৎসা, শিক্ষা ফি, জরুরি খাদ্য ত্রাণ বা জীবিকা অর্জনের জন্য সরাসরি বাছার ফাউন্ডেশনে আবেদন করুন। কোনো মধ্যস্থতাকারী নেই।",
  path: "/foundation/request-aid",
  ogTitle: "মানবিক সহায়তার আবেদন পোর্টাল | বাছার ফাউন্ডেশন",
});

export default function RequestAidPage() {
  return (
    <div className="py-6 sm:py-10">
      <AidRequestSection />
    </div>
  );
}
