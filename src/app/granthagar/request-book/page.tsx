import type { Metadata } from "next";
import RequestBook from "../granthagarComponents/RequestBook";

export const metadata: Metadata = {
  title: "বইয়ের অনুরোধ | বাছার গ্রন্থাগার",
  description:
    "বাছার গ্রন্থাগারে নতুন বই যুক্ত করার জন্য সরাসরি অনুরোধ পাঠান অথবা আসন্ন বইয়ের তালিকা দেখুন।",
};

export default function RequestBookPage() {
  return <RequestBook />;
}
