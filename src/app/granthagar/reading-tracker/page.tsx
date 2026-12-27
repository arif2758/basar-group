import type { Metadata } from "next";
import ReadingTracker from "../granthagarComponents/ReadingTracker";

export const metadata: Metadata = {
  title: "রিডিং ট্র্যাকার | বাছার গ্রন্থাগার",
  description:
    "বই পড়ার অগ্রগতি, লক্ষ্যমাত্রা ও অর্জিত ব্যাজ ট্র্যাক করার প্রিভিউ — বাছার গ্রন্থাগার।",
};

export default function ReadingTrackerPage() {
  return <ReadingTracker />;
}
