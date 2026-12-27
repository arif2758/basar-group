import type { Metadata } from "next";
import Donors from "../granthagarComponents/Donors";

export const metadata: Metadata = {
  title: "বই দাতাদের তালিকা ও বই দান | বাছার গ্রন্থাগার",
  description:
    "বাছার গ্রন্থাগারের সম্মানিত বই দাতাদের তালিকা এবং আপনার অব্যবহৃত বই দান করার ফর্ম।",
};

export default function DonorsPage() {
  return <Donors />;
}
