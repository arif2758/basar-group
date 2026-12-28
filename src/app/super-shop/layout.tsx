import type { Metadata } from "next";
import { Providers } from "@/components/super-shop/providers/Providers";
import Header from "@/components/super-shop/layout/Header";
import Footer from "@/components/super-shop/layout/Footer";
import { buildDepartmentMetadata } from "@/lib/seo";

export const metadata: Metadata = buildDepartmentMetadata({
  title: "বাছার সুপার শপ — রেডি-টু-কুক ফিশ, কম্বো ও শাক-সবজি",
  path: "/super-shop",
  keywords: [
    "বাছার সুপার শপ",
    "BASAR Super Shop",
    "রেডি টু কুক ফিশ",
    "রেডি টু কুক সবজি",
    "শ্রীনগর",
    "মুন্সীগঞ্জ",
  ],
});

export default function SuperShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Providers>
      <div className="min-h-screen flex flex-col bg-[#f5f5f5] dark:bg-[#141414] text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-blue-600 selection:text-white">
        <Header />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </div>
    </Providers>
  );
}
