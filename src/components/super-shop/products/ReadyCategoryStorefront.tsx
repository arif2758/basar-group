import Link from "next/link";
import {
  Clock,
  ShieldCheck,
  Package,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import ProductCard from "@/components/super-shop/products/ProductCard";
import { cn } from "@/lib/utils";
import type { IProduct } from "@/types/product";

interface ReadyCategoryStorefrontProps {
  title: string;
  subtitle: string;
  badgeText: string;
  theme: "fish" | "veg" | "combo";
  products: IProduct[];
  subCategories?: string[];
  crossLink?: {
    label: string;
    href: string;
    desc: string;
  };
}

const THEME_MAP = {
  fish: {
    banner:
      "bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 border-sky-200/80 dark:from-[#0c1e2e] dark:via-[#181818] dark:to-[#0b2530] dark:border-sky-900/50",
    badge:
      "bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
  veg: {
    banner:
      "bg-gradient-to-br from-emerald-50 via-white to-green-50/70 border-emerald-200/80 dark:from-[#0b2218] dark:via-[#181818] dark:to-[#0d261a] dark:border-emerald-900/50",
    badge:
      "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  combo: {
    banner:
      "bg-gradient-to-br from-amber-50 via-white to-orange-50/70 border-amber-200/80 dark:from-[#261a0a] dark:via-[#181818] dark:to-[#2a1c0b] dark:border-amber-900/50",
    badge:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
} as const;

export function ReadyCategoryStorefront({
  title,
  subtitle,
  badgeText,
  theme,
  products,
  crossLink,
}: ReadyCategoryStorefrontProps) {
  const t = THEME_MAP[theme];

  return (
    <div className="container mx-auto px-4 pt-4 pb-20 space-y-6">
      {/* Compact Clean Hero */}
      <section className={cn("rounded-2xl border p-5 sm:p-7", t.banner)}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="max-w-2xl space-y-2.5">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border",
                t.badge
              )}
            >
              {badgeText}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* 3 Compact Trust Micro-Badges */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
            <div className="rounded-xl bg-white/85 dark:bg-[#1f1f1f]/90 border border-slate-200/80 dark:border-[#303030] px-3 py-2.5 text-center">
              <Clock className={cn("size-4 mx-auto mb-1", t.iconColor)} />
              <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                আজই ডেলিভারি
              </p>
              <p className="text-[10px] text-slate-500">টাইম স্লট</p>
            </div>
            <div className="rounded-xl bg-white/85 dark:bg-[#1f1f1f]/90 border border-slate-200/80 dark:border-[#303030] px-3 py-2.5 text-center">
              <Package className={cn("size-4 mx-auto mb-1", t.iconColor)} />
              <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                ৫০০g+ প্যাক
              </p>
              <p className="text-[10px] text-slate-500">রেডি কাট</p>
            </div>
            <div className="rounded-xl bg-white/85 dark:bg-[#1f1f1f]/90 border border-slate-200/80 dark:border-[#303030] px-3 py-2.5 text-center">
              <ShieldCheck className={cn("size-4 mx-auto mb-1", t.iconColor)} />
              <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                ১০০% ফ্রেশ
              </p>
              <p className="text-[10px] text-slate-500">কেমিক্যাল মুক্ত</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {products.map((product, idx) => (
            <ProductCard
              key={String(product._id || product.slug)}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] p-12 text-center space-y-2">
          <p className="text-base font-bold text-slate-900 dark:text-white">
            এই বিভাগে এখনো কোনো পণ্য নেই
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            শীঘ্রই নতুন পণ্য যোগ করা হবে।
          </p>
        </div>
      )}

      {/* Cross-link + Custom Request Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        {crossLink && (
          <Link
            href={crossLink.href}
            className="group flex items-center justify-between p-5 rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] hover:border-slate-300 dark:hover:border-[#454545] transition-all"
          >
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {crossLink.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {crossLink.desc}
              </p>
            </div>
            <ArrowRight className="size-5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        )}

        <Link
          href={`https://wa.me/8801742413416?text=${encodeURIComponent(
            "আমি কাস্টম রেডি-টু-কুক অর্ডার দিতে চাই।"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-5 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/35 transition-all"
        >
          <div className="space-y-1">
            <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <MessageCircle className="size-4 text-emerald-600 dark:text-emerald-400" />
              তালিকায় নেই? কাস্টম অর্ডার করুন
            </p>
            <p className="text-xs text-emerald-700/80 dark:text-emerald-300/80">
              পছন্দের মাছ, সবজি বা বিশেষ কাটিং লিখে হোয়াটসঅ্যাপে পাঠান।
            </p>
          </div>
          <ArrowRight className="size-5 text-emerald-600 group-hover:translate-x-1 transition-all shrink-0" />
        </Link>
      </div>
    </div>
  );
}
