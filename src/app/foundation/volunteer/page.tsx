import type { Metadata } from "next";
import VolunteerAndPartner from "../foundationComponents/VolunteerAndPartner";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "স্বেচ্ছাসেবক ও জরুরি রক্তদাতা নেটওয়ার্ক | বাছার ফাউন্ডেশন",
  description:
    "বাছার ফাউন্ডেশনের স্বেচ্ছাসেবক বা জরুরি রক্তদাতা নেটওয়ার্কে যুক্ত হয়ে সমাজ গঠনে সরাসরি অবদান রাখুন।",
  path: "/foundation/volunteer",
  ogTitle: "স্বেচ্ছাসেবক ও রক্তদাতা নিবন্ধন | বাছার ফাউন্ডেশন",
});

export default function VolunteerPage() {
  return (
    <div className="py-6 sm:py-10">
      <VolunteerAndPartner />
    </div>
  );
}
