// src\components\layout\Footer.tsx

import LinkNext from "next/link";
import Image from "next/image";
import SocialLinks from "@/components/common/SocialLinks";

const FOOTER_DATA = {
  shop: [
    { label: "সব পণ্য", href: "/super-shop/products" },
    { label: "ফিশ", href: "/super-shop/ready-fish" },
    { label: "কম্বো", href: "/super-shop/combos" },
    { label: "শাক-সবজি", href: "/super-shop/ready-veg" },
    { label: "অফারসমূহ", href: "/super-shop/products?sale=true" },
  ],
  support: [
    { label: "অর্ডার ট্র্যাক করুন", href: "/super-shop/track-order" },
    { label: "যোগাযোগ করুন", href: "/super-shop/contact" },
    { label: "রিটার্ন পলিসি", href: "/super-shop/return-policy" },
    { label: "ডেলিভারি চার্জ", href: "/super-shop/shipping-info" },
  ],
  account: [
    { label: "আমার প্রোফাইল", href: "/dashboard" },
    { label: "অর্ডার হিস্টোরি", href: "/dashboard/shop/my-orders" },
    { label: "উইশলিস্ট", href: "/super-shop/wishlist" },
    { label: "লগইন", href: "/login" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] mt-20 transition-colors duration-200">
      <div className="container sm:max-w-6xl sm:mx-auto px-4 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand & Dynamic Socials */}
          <div className="col-span-2 lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <LinkNext href="/super-shop" className="inline-flex items-center gap-2.5 group">
                <Image
                  src="/logo/super-shop-logo.svg"
                  alt="BASAR Super Shop"
                  width={40}
                  height={40}
                  unoptimized
                  className="h-10 w-10 shrink-0 transition-transform group-hover:scale-105"
                />
                <span className="flex flex-col leading-none">
                  <span className="text-xl sm:text-2xl font-black tracking-tight whitespace-nowrap">
                    <span className="text-slate-900 dark:text-white">Super</span>{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">Shop</span>
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 dark:text-slate-500 uppercase mt-1">
                    BASAR GROUP
                  </span>
                </span>
              </LinkNext>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                রেডি-টু-কুক · ফিশ ও শাক-সবজি। পরিষ্কার, কাটা ও রান্নার জন্য প্রস্তুত ফিশ, কম্বো প্যাক এবং শাক-সবজি—সেম-ডে টাইম স্লট ডেলিভারিতে।
              </p>
            </div>

            {/* Social Icons Container */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                Follow Us
              </h4>
              <SocialLinks includeExtras />
            </div>
          </div>

          {/* Quick Links Group */}
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-900 dark:text-white">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_DATA.shop.map((link) => (
                <li key={link.href}>
                  <LinkNext
                    href={link.href}
                    className="text-[13px] text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="size-1 rounded-full bg-blue-600 dark:bg-blue-400 scale-0 group-hover:scale-100 transition-transform" />
                    {link.label}
                  </LinkNext>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-900 dark:text-white">
              Support
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_DATA.support.map((link) => (
                <li key={link.href}>
                  <LinkNext
                    href={link.href}
                    className="text-[13px] text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="size-1 rounded-full bg-blue-600 dark:bg-blue-400 scale-0 group-hover:scale-100 transition-transform" />
                    {link.label}
                  </LinkNext>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-900 dark:text-white">
              Account
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_DATA.account.map((link) => (
                <li key={link.href}>
                  <LinkNext
                    href={link.href}
                    className="text-[13px] text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="size-1 rounded-full bg-blue-600 dark:bg-blue-400 scale-0 group-hover:scale-100 transition-transform" />
                    {link.label}
                  </LinkNext>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 💳 Trust Badges & Payment */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-[#303030] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Payment Partners
            </p>
            <div className="flex items-center gap-5 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <div className="relative w-[45px] h-[25px]">
                <Image
                  src="/payment-method-logo/bkash.svg"
                  alt="bkash"
                  fill
                  className="object-contain"
                  sizes="45px"
                />
              </div>
              <div className="relative w-[45px] h-[25px]">
                <Image
                  src="/payment-method-logo/nagad.svg"
                  alt="nagad"
                  fill
                  className="object-contain"
                  sizes="45px"
                />
              </div>
              <div className="relative w-[45px] h-[25px]">
                <Image
                  src="/payment-method-logo/rocket.png"
                  alt="rocket"
                  fill
                  className="object-contain"
                  sizes="45px"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Certified Secure
              </p>
              <div className="flex gap-2">
                <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#1f1f1f] text-slate-700 dark:text-slate-300 text-[10px] font-bold border border-slate-200 dark:border-[#303030]">
                  SSL SECURED
                </span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#1f1f1f] text-slate-700 dark:text-slate-300 text-[10px] font-bold border border-slate-200 dark:border-[#303030]">
                  100% ORIGINAL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-[#303030] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <p className="text-center">
            © {new Date().getFullYear()}{" "}
            Basar Group Super Shop. All rights reserved.
          </p>
          <div className="flex gap-6 sm:gap-8">
            <LinkNext
              href="/"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              বাছার গ্রুপ মূল সাইট
            </LinkNext>
            <LinkNext
              href="/super-shop/privacy"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Privacy
            </LinkNext>
            <LinkNext
              href="/super-shop/terms"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Terms
            </LinkNext>
          </div>
        </div>
      </div>
    </footer>
  );
}
