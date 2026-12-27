import type { Metadata } from "next";
import Events from "../granthagarComponents/Events";

export const metadata: Metadata = {
  title: "ইভেন্ট ও মাসিক কুইজ | বাছার গ্রন্থাগার",
  description:
    "বাছার গ্রন্থাগারের মাসিক রিডিং কুইজ, পাঠচক্র ও আগামী কমিউনিটি ইভেন্টসমূহ।",
};

export default function EventsPage() {
  return <Events />;
}
