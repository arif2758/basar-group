import type { Metadata } from "next";
import AboutCoponent from "@/components/AboutCoponent";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description:
    "বাছার বাড়ি, উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ থেকে পরিচালিত BASAR Group-এর যাত্রা, মূল্যবোধ এবং স্বনির্ভর চারটি ডিপার্টমেন্ট—গ্রন্থাগার, ফাউন্ডেশন, সুপার শপ ও আইটি পার্ক সম্পর্কে জানুন।",
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return <AboutCoponent />;
}
