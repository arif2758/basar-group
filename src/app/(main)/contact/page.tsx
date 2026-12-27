import type { Metadata } from "next";
import ContactUS from "@/components/ContactUS";

export const metadata: Metadata = {
  title: "যোগাযোগ করুন | BASAR Group",
  description:
    "হোয়াটসঅ্যাপ, সরাসরি কল বা সরাসরি ঠিকানায় যোগাযোগ করুন — বাছার বাড়ি, উত্তর বালাশুর, শ্রীনগর, মুন্সীগঞ্জ।",
};

export default function ContactPage() {
  return <ContactUS />;
}
