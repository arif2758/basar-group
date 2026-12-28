import type { Metadata } from "next";
import DonorWall from "../foundationComponents/DonorWall";
import { getPublicDonorWallData } from "@/lib/foundation-donors";
import { buildDepartmentMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "সম্মানিত দাতাদের প্রাচীর | বাছার ফাউন্ডেশন",
  description:
    "বাছার ফাউন্ডেশনের সম্মানিত পৃষ্ঠপোষক, শুভাকাঙ্ক্ষী ও সহযোগী সংস্থাসমূহের তালিকা ও অনুদানের ইতিহাস।",
  path: "/foundation/donors",
});

export default async function DonorsPage() {
  const data = await getPublicDonorWallData();

  return (
    <div className="py-6 sm:py-10">
      <DonorWall
        tiers={data.tiers}
        recentDonors={data.recentDonors}
        corporatePartners={data.corporatePartners}
        isSampleData={data.isSampleData}
      />
    </div>
  );
}
