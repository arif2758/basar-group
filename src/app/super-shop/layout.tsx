import type { Metadata } from "next";
import { Providers } from "@/components/super-shop/providers/Providers";
import Header from "@/components/super-shop/layout/Header";
import Footer from "@/components/super-shop/layout/Footer";

export const metadata: Metadata = {
  title: "BASAR Super Shop | রেডি-টু-কুক · ফিশ ও শাক-সবজি",
  description:
    "পরিষ্কার, কাটা ও রান্নার জন্য প্রস্তুত ফিশ, কম্বো প্যাক এবং শাক-সবজি—সেম-ডে টাইম স্লট হোম ডেলিভারি।",
};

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
