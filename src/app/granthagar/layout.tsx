// src/app/granthagar/layout.tsx
import type { Metadata } from "next";
import GranthagarHeader from "@/components/granthagar/layout/GranthagarHeader";
import FooterGranthagar from "./granthagarComponents/FooterGranthagar";
import { BookCartProvider } from "@/context/BookCartContext";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "বাছার গ্রন্থাগার — সবার জন্য উন্মুক্ত বই ও পাঠাগার",
  path: "/granthagar",
  keywords: [
    "বাছার গ্রন্থাগার",
    "BASAR Granthagar",
    "উত্তর বালাশুর",
    "শ্রীনগর",
    "মুন্সীগঞ্জ",
    "কমিউনিটি গ্রন্থাগার",
  ],
});
function GranthagarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BookCartProvider>
      <div className="min-h-screen flex flex-col bg-[#f5f5f5] dark:bg-[#141414] text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden selection:bg-blue-600 selection:text-white">
        <GranthagarHeader />
        <main className="flex-grow flex flex-col w-full">
          {children}
        </main>
        <FooterGranthagar />
      </div>
    </BookCartProvider>
  );
}

export default GranthagarLayout;
