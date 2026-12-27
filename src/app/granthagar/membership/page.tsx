import type { Metadata } from "next";
import Membership from "../granthagarComponents/Membership";

export const metadata: Metadata = {
  title: "সদস্যপদ আবেদন | বাছার গ্রন্থাগার",
  description:
    "বাছার গ্রন্থাগারের শিক্ষার্থী (৳১০০) ও সাধারণ (৳২০০) সদস্যপদের সুবিধা, নীতিমালা এবং অনলাইন আবেদন ফর্ম।",
};

export default function MembershipPage() {
  return <Membership />;
}
