"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type QuickSearchItem = {
  label: string;
  href: string;
  aliases: string[];
  accent?: string;
};

const QUICK_SEARCHES: QuickSearchItem[] = [
  {
    label: "ফিশ",
    href: "/super-shop/ready-fish",
    aliases: ["ফিশ", "মাছ", "fish", "ready fish", "রেডি ফিশ"],
    accent:
      "hover:bg-sky-50 hover:text-sky-700 hover:border-sky-400 dark:hover:bg-sky-950/40 dark:hover:text-sky-300 dark:hover:border-sky-600",
  },
  {
    label: "কম্বো",
    href: "/super-shop/combos",
    aliases: ["কম্বো", "প্যাকেজ", "combo", "package", "family pack", "সাপ্তাহিক"],
    accent:
      "hover:bg-amber-50 hover:text-amber-800 hover:border-amber-400 dark:hover:bg-amber-950/40 dark:hover:text-amber-300 dark:hover:border-amber-600",
  },
  {
    label: "শাক-সবজি",
    href: "/super-shop/ready-veg",
    aliases: ["শাক-সবজি", "সবজি", "শাক", "veg", "vegetable", "shak", "ready veg"],
    accent:
      "hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-400 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300 dark:hover:border-emerald-600",
  },
  {
    label: "রুই",
    href: "/super-shop/products?search=%E0%A6%B0%E0%A7%81%E0%A6%87",
    aliases: ["রুই", "রুই মাছ", "rui", "rohu", "roi"],
  },
  {
    label: "ইলিশ",
    href: "/super-shop/products?search=%E0%A6%87%E0%A6%B2%E0%A6%BF%E0%A6%B6",
    aliases: ["ইলিশ", "ilish", "hilsa"],
  },
  {
    label: "চিংড়ি",
    href: "/super-shop/products?search=%E0%A6%9A%E0%A6%BF%E0%A6%82%E0%A6%A1%E0%A6%BC%E0%A6%BF",
    aliases: ["চিংড়ি", "চিংড়ি", "chingri", "prawn", "shrimp"],
  },
  {
    label: "পাঙ্গাস",
    href: "/super-shop/products?search=%E0%A6%AA%E0%A6%BE%E0%A6%99%E0%A7%8D%E0%A6%97%E0%A6%BE%E0%A6%B8",
    aliases: ["পাঙ্গাস", "pangas", "pangasius"],
  },
  {
    label: "পালং শাক",
    href: "/super-shop/products?search=%E0%A6%AA%E0%A6%BE%E0%A6%B2%E0%A6%82",
    aliases: ["পালং", "পালং শাক", "palong", "spinach"],
  },
  {
    label: "আলু-পটল",
    href: "/super-shop/products?search=%E0%A6%86%E0%A6%B2%E0%A7%81",
    aliases: ["আলু", "পটল", "আলু-পটল", "alu", "potato", "potol"],
  },
];

// Exact alias lookup for category/popular jumps
const EXACT_ALIAS_MAP = QUICK_SEARCHES.reduce<Record<string, QuickSearchItem>>(
  (acc, item) => {
    [item.label, ...item.aliases].forEach((key) => {
      acc[key.trim().toLowerCase()] = item;
    });
    return acc;
  },
  {}
);

const normalizeText = (text: string) => text.trim().replace(/\s+/g, " ");

const buildSearchUrl = (query: string) =>
  `/super-shop/products?search=${encodeURIComponent(query)}`;

interface SearchDropdownProps {
  onClose: () => void;
}

export default function SearchDropdown({ onClose }: SearchDropdownProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const navigateByQuery = (raw: string) => {
    const cleaned = normalizeText(raw);
    if (!cleaned) return;

    const exact = EXACT_ALIAS_MAP[cleaned.toLowerCase()];
    if (exact) {
      router.push(exact.href);
    } else {
      router.push(buildSearchUrl(cleaned));
    }
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateByQuery(query);
  };

  const handleQuickSearch = (item: QuickSearchItem) => {
    router.push(item.href);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 top-[50px] z-1 bg-black/40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-2 border-b border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] shadow-xl animate-in slide-in-from-top-2 duration-200">
        <div className="container mx-auto px-4 py-3.5">
          <form onSubmit={handleSubmit} role="search">
            <div className="relative flex items-center">
              <Search
                className={`absolute left-3.5 size-4 transition-colors ${
                  focused ? "text-blue-600 dark:text-blue-400" : "text-slate-400"
                }`}
              />
              <Input
                ref={inputRef}
                type="search"
                placeholder="মাছ, কম্বো বা শাক-সবজি খুঁজুন... (যেমন: রুই, ইলিশ, পালং)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="h-10 pl-10 pr-10 rounded-full border border-slate-200 dark:border-[#303030] bg-slate-50 dark:bg-[#141414] text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 transition-all"
                autoComplete="off"
                spellCheck={false}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 h-8 w-8 rounded-full hover:text-red-500 cursor-pointer"
                onClick={onClose}
                aria-label="Close search"
              >
                <X className="size-4" />
              </Button>
            </div>
          </form>

          {/* Ready-to-Cook Quick Search Chips */}
          <div className="flex items-center gap-2 flex-wrap mt-3 pb-1">
            <TrendingUp className="size-3.5 text-slate-400 shrink-0" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              জনপ্রিয়:
            </span>
            {QUICK_SEARCHES.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleQuickSearch(item)}
                className={`text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-[#262626] border border-slate-200 dark:border-[#303030] text-slate-700 dark:text-slate-200 transition-colors cursor-pointer ${
                  item.accent ||
                  "hover:bg-blue-50 hover:text-blue-600 hover:border-blue-400 dark:hover:bg-blue-950/40 dark:hover:text-blue-400 dark:hover:border-blue-500"
                }`}
                aria-label={`${item.label} খুঁজুন`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
