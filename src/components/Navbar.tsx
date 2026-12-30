"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Home,
  BookOpen,
  Building2,
  ShoppingCart,
  Laptop,
  Info,
  Phone,
  ChevronDown,
  ArrowRight,
  Book,
  FileText,
  Bookmark,
  Users,
  Calendar,
  CreditCard,
  Search,
  Target,
  TrendingUp,
  LayoutDashboard,
  ShieldCheck,
  Heart,
  LayoutGrid,
  Layers,
  Trophy,
  GitPullRequestDraft,
  Store,
  ShoppingBag,
  MessageSquare,
  Lightbulb,
  Briefcase,
  Shield,
  Menu as MenuIcon,
  X,
  Leaf,
  Apple,
  Package,
  Fish,
  Wheat,
  Cookie,
  Coffee,
  Sparkles,
  LogOut,
  User as UserIcon,
  Droplet,
  HeartPulse,
} from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";
import UnifiedUserMenu from "./UnifiedUserMenu";
import { buildLoginHref } from "@/lib/authRedirect";

// Category definitions for Super Shop (Ready-to-Cook Focus)
const categories = [
  {
    key: "ready-fish",
    label: "ফিশ",
    subtitle: "কাটা ও ধোয়া • ৫০০g+ প্যাক",
    icon: Fish,
    href: "/super-shop/ready-fish",
    iconClass: "bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400",
    hoverClass: "hover:bg-sky-50/70 dark:hover:bg-sky-950/30 hover:text-sky-700 dark:hover:text-sky-300",
  },
  {
    key: "combos",
    label: "কম্বো",
    subtitle: "সাপ্তাহিক ও ফ্যামিলি মাছের প্যাক",
    icon: Package,
    href: "/super-shop/combos",
    iconClass: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
    hoverClass: "hover:bg-amber-50/70 dark:hover:bg-amber-950/30 hover:text-amber-700 dark:hover:text-amber-300",
  },
  {
    key: "ready-veg",
    label: "শাক-সবজি",
    subtitle: "বাছাই ও কাটা • ৫০০g+ প্যাক",
    icon: Leaf,
    href: "/super-shop/ready-veg",
    iconClass: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
    hoverClass: "hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 hover:text-emerald-700 dark:hover:text-emerald-300",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    library: false,
    foundation: false,
    shop: false,
    categories: false,
    itpark: false,
    blood: false,
  });

  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Auto-hiding Navbar on scroll (exact behavior from SuperNavbar.tsx)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show when mobile menu or active dropdown is open
      if (mobileOpen || activeDropdown !== null) {
        setIsVisible(true);
        return;
      }

      // Don't hide near the top
      if (currentScrollY < 80) {
        setIsVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
        window.dispatchEvent(new CustomEvent("navbar-visibility", { detail: { isVisible: false } }));
      } else {
        setIsVisible(true);
        window.dispatchEvent(new CustomEvent("navbar-visibility", { detail: { isVisible: true } }));
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, mobileOpen, activeDropdown]);

  // Close dropdowns and drawer on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".nav-dropdown-container")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Smooth hover handlers with invisible hover bridge
  const handleMouseEnter = (key: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 240);
  };

  const toggleMobileSubmenu = (key: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Determine if a main section is currently active
  const isSectionActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  // Common Navlink Styles (Consistent across Links and Buttons, pure bg + text color, NO underline)
  const navItemClass = (isActive: boolean) =>
    `main-nav-item relative px-2.5 xl:px-3 py-1.5 text-[13px] font-medium rounded-lg flex items-center gap-1.5 transition-all duration-150 select-none cursor-pointer ${
      isActive ? "main-nav-item-active" : ""
    }`;

  return (
    <>
      {/* Desktop & Mobile Top Header (Ant Design Theme + Auto-Hiding) */}
      <header
        className={`sticky top-0 z-50 w-full bg-white/95 dark:bg-[#1f1f1f]/95 backdrop-blur-md border-b border-slate-200/60 dark:border-[#2a2a2a] transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-[50px] items-center justify-between gap-2 xl:gap-3">
            
            {/* Logo Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 group shrink-0 focus:outline-none"
            >
              <div className="relative h-8 w-8 rounded-lg bg-white dark:bg-[#1e1e1e] shadow-xs border border-slate-200 dark:border-[#333] flex items-center justify-center group-hover:border-blue-400 dark:group-hover:border-blue-500 group-hover:shadow transition-all duration-300">
                <span
                  className="bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent font-black text-lg select-none"
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  B
                </span>
              </div>

              <div className="leading-tight flex flex-col justify-center text-center">
                <div className="text-[14px] font-bold tracking-widest text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  BASAR
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">
                  Learn. Earn. Empower.
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Menu */}
            <nav className="hidden lg:flex items-center justify-end flex-1 gap-1 xl:gap-1.5 nav-dropdown-container">
              
              {/* Home */}
              <Link
                href="/"
                className={navItemClass(pathname === "/")}
              >
                <Home className="w-3.5 h-3.5 opacity-70" />
                <span>হোম</span>
              </Link>

              {/* Library (Dropdown) */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("library")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === "library" ? null : "library")}
                  className={navItemClass(isSectionActive("/granthagar") || activeDropdown === "library")}
                >
                  <BookOpen className="w-3.5 h-3.5 opacity-70" />
                  <span>গ্রন্থাগার</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      activeDropdown === "library" ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                    }`}
                  />
                </button>

                {/* Dropdown with invisible padding bridge (pt-2.5) */}
                {activeDropdown === "library" && (
                  <div className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                    <div className="w-[430px] rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/90 dark:border-[#303030] shadow-[0_12px_36px_0_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_0_rgba(0,0,0,0.5)] p-3">
                      
                      {/* Top Action Banner */}
                      <Link
                        href="/granthagar"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100/80 dark:hover:bg-blue-900/50 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          <div>
                            <div className="text-[13px] font-semibold">গ্রন্থাগার হোম ভিজিট করুন</div>
                            <div className="text-[11px] text-blue-600/70 dark:text-blue-400/70">৫০০+ বই, পাঠক সেবা ও তথ্যভাণ্ডার</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      {/* 2-Column Links Layout (3 + 3 balanced) */}
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-slate-100 dark:border-[#282828]">
                        
                        {/* Col 1: Books & Collection */}
                        <div>
                          <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            বই ও সংগ্রহ
                          </div>
                          <div className="space-y-0.5 mt-1">
                            <Link
                              href="/granthagar/books-catalog"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <Book className="w-3.5 h-3.5 text-blue-500 opacity-80" />
                              <span>বই ক্যাটালগ</span>
                            </Link>
                            <Link
                              href="/granthagar/request-book"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5 text-indigo-500 opacity-80" />
                              <span>নতুন বই অনুরোধ</span>
                            </Link>
                            <Link
                              href="/granthagar/donors"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <Users className="w-3.5 h-3.5 text-purple-500 opacity-80" />
                              <span>দাতা তালিকা ও বই দান</span>
                            </Link>
                          </div>
                        </div>

                        {/* Col 2: Membership & Activities */}
                        <div>
                          <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            সদস্য ও কার্যক্রম
                          </div>
                          <div className="space-y-0.5 mt-1">
                            <Link
                              href="/granthagar/membership"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <CreditCard className="w-3.5 h-3.5 text-emerald-500 opacity-80" />
                              <span>সদস্যপদ আবেদন</span>
                            </Link>
                            <Link
                              href="/granthagar/reading-tracker"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <Bookmark className="w-3.5 h-3.5 text-amber-500 opacity-80" />
                              <span>রিডিং ট্র্যাকার</span>
                            </Link>
                            <Link
                              href="/granthagar/events"
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <Calendar className="w-3.5 h-3.5 text-rose-500 opacity-80" />
                              <span>ইভেন্ট ও কুইজ</span>
                            </Link>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Foundation (Dropdown) */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("foundation")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === "foundation" ? null : "foundation")}
                  className={navItemClass(isSectionActive("/foundation") || activeDropdown === "foundation")}
                >
                  <Building2 className="w-3.5 h-3.5 opacity-70" />
                  <span>ফাউন্ডেশন</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      activeDropdown === "foundation" ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                    }`}
                  />
                </button>

                {/* Dropdown with invisible padding bridge */}
                {activeDropdown === "foundation" && (
                  <div className="absolute top-full left-0 pt-2.5 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                    <div className="w-[320px] rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/90 dark:border-[#303030] shadow-[0_12px_36px_0_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_0_rgba(0,0,0,0.5)] p-3">
                      
                      {/* Top Banner */}
                      <Link
                        href="/foundation"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Building2 className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          <div>
                            <div className="text-[13px] font-semibold">ফাউন্ডেশন হোম ভিজিট করুন</div>
                            <div className="text-[11px] text-rose-600/70 dark:text-rose-400/70">মানবসেবা ও সমাজকল্যাণমূলক উদ্যোগ</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-rose-600 dark:text-rose-400 group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      <div className="space-y-1 mt-2.5 pt-2 border-t border-slate-100 dark:border-[#282828]">
                        <Link
                          href="/foundation/donate"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Heart className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">অনলাইন অনুদান</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">যাকাত ও সরাসরি মানবিক সহায়তা</div>
                          </div>
                        </Link>

                        <Link
                          href="/foundation/request-aid"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">সহায়তার আবেদন</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">শিক্ষা, খাদ্য ও চিকিৎসা সহায়তা</div>
                          </div>
                        </Link>

                        <Link
                          href="/foundation/campaigns"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Sparkles className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">ক্যাম্পেইনসমূহ</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">চলমান তহবিল ও উন্নয়ন প্রকল্প</div>
                          </div>
                        </Link>

                        <Link
                          href="/foundation/volunteer"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Users className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">স্বেচ্ছাসেবক ও রক্তদান</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">মাঠপর্যায়ে মানবিক সেবায় যুক্ত হোন</div>
                          </div>
                        </Link>

                        <Link
                          href="/foundation/donors"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Trophy className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">ডোনর ওয়াল</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">দাতাদের তালিকা ও অনুদানের ইতিহাস</div>
                          </div>
                        </Link>
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* Super Shop (Modern 2-Column Mega-Dropdown) */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("shop")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === "shop" ? null : "shop")}
                  className={navItemClass(isSectionActive("/super-shop") || activeDropdown === "shop")}
                >
                  <ShoppingCart className="w-3.5 h-3.5 opacity-70" />
                  <span>সুপার শপ</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      activeDropdown === "shop" ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                    }`}
                  />
                </button>

                {/* Mega Dropdown with invisible padding bridge */}
                {activeDropdown === "shop" && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                    <div className="w-[520px] rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/90 dark:border-[#303030] shadow-[0_12px_36px_0_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_0_rgba(0,0,0,0.5)] p-4">
                      
                      <div className="grid grid-cols-12 gap-4">
                        
                        {/* Left Column: Hub & Quick Links (5 cols) */}
                        <div className="col-span-5 flex flex-col justify-between pr-3 border-r border-slate-100 dark:border-[#282828]">
                          <div>
                            <Link
                              href="/super-shop"
                              className="block p-3 rounded-xl bg-sky-50/80 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100/80 dark:hover:bg-sky-900/50 transition-colors group"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[13px] font-semibold">সুপার শপ হোম</span>
                                <ArrowRight className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform" />
                              </div>
                              <p className="text-[11px] text-sky-600/80 dark:text-sky-400/80">
                                রেডি টু কুক ফিশ, কম্বো ও শাক-সবজি
                              </p>
                            </Link>

                            <div className="space-y-1 mt-3">
                              <Link
                                href="/super-shop/products"
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                              >
                                <LayoutGrid className="w-4 h-4 text-sky-500 opacity-85" />
                                <span>সব পণ্য</span>
                              </Link>
                              <Link
                                href="/super-shop/cart"
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                              >
                                <ShoppingBag className="w-4 h-4 text-emerald-500 opacity-85" />
                                <span>আমার কার্ট</span>
                              </Link>
                              <Link
                                href="/super-shop/track-order"
                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                              >
                                <ShoppingCart className="w-4 h-4 text-amber-500 opacity-85" />
                                <span>অর্ডার ট্র্যাক</span>
                              </Link>
                            </div>
                          </div>

                          <Link
                            href="/super-shop/contact"
                            className="flex items-center gap-2 px-2.5 py-1.5 mt-2 rounded-lg text-[12px] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5 opacity-70" />
                            <span>কাস্টমার সাপোর্ট</span>
                          </Link>
                        </div>

                        {/* Right Column: Focused Ready-to-Cook List (7 cols) */}
                        <div className="col-span-7">
                          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-[#282828]">
                            <span className="text-[12px] font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                              <LayoutGrid className="w-3.5 h-3.5 text-sky-600" />
                              রেডি টু কুক বিভাগ
                            </span>
                            <Link
                              href="/super-shop/products"
                              className="text-[11.5px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              সব দেখুন
                            </Link>
                          </div>

                          <div className="space-y-1.5">
                            {categories.map((cat) => {
                              const IconComponent = cat.icon;
                              return (
                                <Link
                                  key={cat.key}
                                  href={cat.href}
                                  className={`flex items-center gap-3 p-2.5 rounded-xl text-slate-800 dark:text-slate-200 transition-colors group ${cat.hoverClass}`}
                                >
                                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${cat.iconClass}`}>
                                    <IconComponent className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[13px] font-semibold leading-tight">{cat.label}</p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{cat.subtitle}</p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* IT Park (Dropdown) */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("itpark")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === "itpark" ? null : "itpark")}
                  className={navItemClass(isSectionActive("/it-park") || activeDropdown === "itpark")}
                >
                  <Laptop className="w-3.5 h-3.5 opacity-70" />
                  <span>আইটি পার্ক</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      activeDropdown === "itpark" ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                    }`}
                  />
                </button>

                {/* Dropdown with invisible padding bridge */}
                {activeDropdown === "itpark" && (
                  <div className="absolute top-full right-0 xl:left-0 pt-2.5 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                    <div className="w-[330px] rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/90 dark:border-[#303030] shadow-[0_12px_36px_0_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_0_rgba(0,0,0,0.5)] p-3">
                      
                      {/* Top Banner */}
                      <Link
                        href="/it-park"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100/80 dark:hover:bg-sky-900/50 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Laptop className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                          <div>
                            <div className="text-[13px] font-semibold">IT Park হোম ভিজিট করুন</div>
                            <div className="text-[11px] text-sky-600/70 dark:text-sky-400/70">প্রযুক্তি, প্রশিক্ষণ ও কর্মসংস্থান</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-sky-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      <div className="space-y-1 mt-2.5 pt-2 border-t border-slate-100 dark:border-[#282828]">
                        <Link
                          href="/it-park"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Laptop className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">IT Park ওভারভিউ</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">ক্যাম্পাস ভিশন ও প্রধান সেবাসমূহ</div>
                          </div>
                        </Link>

                        <Link
                          href="/it-park/courses"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Lightbulb className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">প্রযুক্তি কোর্স ও বুটক্যাম্প</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">প্রোগ্রামিং, ফ্রিল্যান্সিং ও ক্যারিয়ার ট্রেনিং</div>
                          </div>
                        </Link>

                        <Link
                          href="/it-park/jobs"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Briefcase className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">ক্যারিয়ার ও চাকরি</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">আইটি ও ডিজিটাল কর্মসংস্থানের সুযোগ</div>
                          </div>
                        </Link>

                        <Link
                          href="/it-park/events"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Calendar className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">আইটি ইভেন্টসমূহ</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">সেমিনার, হ্যাকাথন ও টেক কর্মশালা</div>
                          </div>
                        </Link>

                        <Link
                          href="/it-park/coworking"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Building2 className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">কো-ওয়ার্কিং স্পেস</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">ফ্রিল্যান্সার ও স্টার্টআপদের কাজের পরিবেশ</div>
                          </div>
                        </Link>

                        <Link
                          href="/it-park/guardian"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Shield className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">অভিভাবক গাইড</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">নতুন প্রজন্মের প্রযুক্তিগত ভবিষ্যৎ ও নিরাপত্তা</div>
                          </div>
                        </Link>
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* Blood Donation (Dropdown) - Hidden temporarily from main Navbar
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("blood")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === "blood" ? null : "blood")}
                  className={navItemClass(isSectionActive("/blood-donation") || activeDropdown === "blood")}
                >
                  <Droplet className="w-3.5 h-3.5 opacity-70 text-rose-500" />
                  <span>রক্তদান</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                      activeDropdown === "blood" ? "rotate-180 text-rose-500" : ""
                    }`}
                  />
                </button>

                {activeDropdown === "blood" && (
                  <div className="absolute top-full right-0 xl:left-0 pt-2.5 z-50 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                    <div className="w-[330px] rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/90 dark:border-[#303030] shadow-[0_12px_36px_0_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_0_rgba(0,0,0,0.5)] p-3">
                      <Link
                        href="/blood-donation"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100/80 dark:hover:bg-rose-900/50 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Droplet className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          <div>
                            <div className="text-[13px] font-semibold">রক্তদান নেটওয়ার্ক হোম</div>
                            <div className="text-[11px] text-rose-600/70 dark:text-rose-400/70">৬৪ জেলার জীবন রক্ষাকারী প্ল্যাটফর্ম</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-rose-600 dark:text-rose-400 group-hover:translate-x-0.5 transition-transform" />
                      </Link>

                      <div className="space-y-1 mt-2.5 pt-2 border-t border-slate-100 dark:border-[#282828]">
                        <Link
                          href="/blood-donation/find-donor"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Search className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">রক্তদাতা সন্ধান</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">জেলা ও গ্রুপ ভিত্তিক সার্চ</div>
                          </div>
                        </Link>

                        <Link
                          href="/blood-donation/emergency"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                            <HeartPulse className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">জরুরি রক্তের পোস্ট (SOS)</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">তাৎক্ষণিক লাইভ রক্তের আবেদন</div>
                          </div>
                        </Link>

                        <Link
                          href="/blood-donation/register"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Users className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">রক্তদাতা নিবন্ধন</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">ডোনার কার্ড ও ভলান্টিয়ার প্রোফাইল</div>
                          </div>
                        </Link>

                        <Link
                          href="/blood-donation/live-requests"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">লাইভ রক্তের রিকুয়েস্ট</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">সরাসরি মুমূর্ষু রোগীকে সাহায্য করুন</div>
                          </div>
                        </Link>

                        <Link
                          href="/blood-donation/guideline"
                          className="flex items-start gap-3 p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="text-[13px] font-medium text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">রক্তের সামঞ্জস্যতা ও FAQ</div>
                            <div className="text-[11.5px] text-slate-500 dark:text-slate-400">রক্তদানের নিয়ম ও মেডিকেল গাইড</div>
                          </div>
                        </Link>
                      </div>

                    </div>
                  </div>
                )}
              </div>
              */}

              {/* Family Tree */}
              <Link
                href="/family-tree"
                className={navItemClass(
                  isSectionActive("/family-tree") ||
                  isSectionActive("/descendant") ||
                  isSectionActive("/admin/family-tree")
                )}
              >
                <Users className="w-3.5 h-3.5 opacity-70" />
                <span>ফ্যামিলি ট্রি</span>
              </Link>

              {/* Blueprint */}
              <Link
                href="/blueprint"
                className={navItemClass(isSectionActive("/blueprint"))}
              >
                <Layers className="w-3.5 h-3.5 opacity-70" />
                <span>ব্লুপ্রিন্ট</span>
              </Link>

            </nav>

            {/* Right Side: ThemeSwitcher + Mobile Menu Button */}
            <div className="flex items-center gap-2 xl:gap-2.5 shrink-0">
              
              {/* ThemeSwitcher */}
              <ThemeSwitcher className="h-8 px-2 text-xs" />

              {/* Unified User Menu */}
              <div className="ml-1">
                <UnifiedUserMenu variant="sm" loggedOutVariant="button" />
              </div>

              {/* Mobile Menu Toggle Button */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop & Container (Ant Design Theme #1f1f1f) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-white dark:bg-[#1f1f1f] shadow-2xl flex flex-col z-10 border-l border-slate-200 dark:border-[#303030]">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 h-[50px] border-b border-slate-200 dark:border-[#303030] shrink-0">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-sm flex items-center justify-center">
                  <span className="text-white font-bold text-sm select-none">
                    B
                  </span>
                </div>
                <div className="flex flex-col justify-center text-center leading-tight">
                  <div className="font-bold text-sm tracking-widest text-slate-900 dark:text-white">BASAR</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Learn. Earn. Empower.
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
              
              {/* Home */}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-colors ${
                  pathname === "/"
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                }`}
              >
                <Home className="w-4 h-4 opacity-75" />
                <span>হোম</span>
              </Link>

              {/* Library Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu("library")}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 opacity-75" />
                    <span>গ্রন্থাগার</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      mobileExpanded.library ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {mobileExpanded.library && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-100 dark:border-[#2a2a2a] ml-4 my-1">
                    <Link
                      href="/granthagar"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      গ্রন্থাগার হোম ভিজিট করুন
                    </Link>
                    <Link
                      href="/granthagar/books-catalog"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      বই ক্যাটালগ
                    </Link>
                    <Link
                      href="/granthagar/request-book"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      নতুন বই অনুরোধ
                    </Link>
                    <Link
                      href="/granthagar/donors"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      দাতা তালিকা ও বই দান
                    </Link>
                    <Link
                      href="/granthagar/membership"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      সদস্যপদ আবেদন
                    </Link>
                    <Link
                      href="/granthagar/reading-tracker"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      রিডিং ট্র্যাকার
                    </Link>
                    <Link
                      href="/granthagar/events"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      ইভেন্ট ও কুইজ
                    </Link>
                  </div>
                )}
              </div>

              {/* Foundation Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu("foundation")}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 opacity-75" />
                    <span>ফাউন্ডেশন</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      mobileExpanded.foundation ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {mobileExpanded.foundation && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-100 dark:border-[#2a2a2a] ml-4 my-1">
                    <Link
                      href="/foundation"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                    >
                      ফাউন্ডেশন হোম ভিজিট করুন
                    </Link>
                    <Link
                      href="/foundation/donate"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      অনলাইন অনুদান
                    </Link>
                    <Link
                      href="/foundation/request-aid"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      সহায়তার আবেদন
                    </Link>
                    <Link
                      href="/foundation/campaigns"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      ক্যাম্পেইনসমূহ
                    </Link>
                    <Link
                      href="/foundation/volunteer"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      স্বেচ্ছাসেবক ও রক্তদান
                    </Link>
                    <Link
                      href="/foundation/donors"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      ডোনর ওয়াল
                    </Link>
                  </div>
                )}
              </div>

              {/* Super Shop Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu("shop")}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-4 h-4 opacity-75" />
                    <span>সুপার শপ</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      mobileExpanded.shop ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {mobileExpanded.shop && (
                  <div className="pl-4 pr-2 py-1 space-y-1.5 border-l-2 border-slate-100 dark:border-[#2a2a2a] ml-4 my-1">
                    <Link
                      href="/super-shop"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      সুপার শপ হোম
                    </Link>
                    <Link
                      href="/super-shop/products"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      সব পণ্য
                    </Link>

                    {/* Quick Category Chips for Mobile */}
                    <div className="py-1">
                      <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        রেডি টু কুক বিভাগ:
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 px-2 pt-1">
                        {categories.map((cat) => (
                          <Link
                            key={cat.key}
                            href={cat.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-2.5 py-1.5 text-[12px] font-medium text-center rounded-lg bg-slate-50 dark:bg-[#1f1f1f] text-slate-700 dark:text-slate-300 hover:bg-sky-50 hover:text-sky-700 transition-colors truncate"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/super-shop/track-order"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      অর্ডার ট্র্যাক
                    </Link>
                    <Link
                      href="/super-shop/cart"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      আমার কার্ট
                    </Link>
                  </div>
                )}
              </div>

              {/* IT Park Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu("itpark")}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Laptop className="w-4 h-4 opacity-75" />
                    <span>আইটি পার্ক</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      mobileExpanded.itpark ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {mobileExpanded.itpark && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-100 dark:border-[#2a2a2a] ml-4 my-1">
                    <Link
                      href="/it-park"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      IT Park হোম ভিজিট করুন
                    </Link>
                    <Link
                      href="/it-park/courses"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      প্রযুক্তি কোর্স ও বুটক্যাম্প
                    </Link>
                    <Link
                      href="/it-park/jobs"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      আইটি ক্যারিয়ার ও চাকরি
                    </Link>
                    <Link
                      href="/it-park/events"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      সেমিনার ও ইভেন্টসমূহ
                    </Link>
                    <Link
                      href="/it-park/coworking"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      কো-ওয়ার্কিং স্পেস
                    </Link>
                    <Link
                      href="/it-park/guardian"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-blue-600"
                    >
                      অভিভাবক গাইড
                    </Link>
                  </div>
                )}
              </div>

              {/* Blood Donation Accordion - Hidden temporarily from mobile drawer
              <div>
                <button
                  type="button"
                  onClick={() => toggleMobileSubmenu("blood")}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Droplet className="w-4 h-4 opacity-75 text-rose-500" />
                    <span>রক্তদান</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      mobileExpanded.blood ? "rotate-180 text-rose-600" : ""
                    }`}
                  />
                </button>

                {mobileExpanded.blood && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-slate-100 dark:border-[#2a2a2a] ml-4 my-1">
                    <Link
                      href="/blood-donation"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                    >
                      রক্তদান হোম ভিজিট করুন
                    </Link>
                    <Link
                      href="/blood-donation/find-donor"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-rose-600"
                    >
                      রক্তদাতা খুঁজুন
                    </Link>
                    <Link
                      href="/blood-donation/emergency"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-rose-600"
                    >
                      জরুরি রক্তের অনুরোধ (SOS)
                    </Link>
                    <Link
                      href="/blood-donation/register"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-rose-600"
                    >
                      রক্তদাতা নিবন্ধন
                    </Link>
                    <Link
                      href="/blood-donation/live-requests"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-rose-600"
                    >
                      জরুরি লাইভ আবেদন
                    </Link>
                    <Link
                      href="/blood-donation/guideline"
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-1.5 text-[13px] text-slate-600 dark:text-slate-300 hover:text-rose-600"
                    >
                      রক্তের সামঞ্জস্যতা ও FAQ
                    </Link>
                  </div>
                )}
              </div>
              */}

              {/* Family Tree */}
              <Link
                href="/family-tree"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-colors ${
                  isSectionActive("/family-tree") ||
                  isSectionActive("/descendant") ||
                  isSectionActive("/admin/family-tree")
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                }`}
              >
                <Users className="w-4 h-4 opacity-75" />
                <span>ফ্যামিলি ট্রি</span>
              </Link>

              {/* Blueprint */}
              <Link
                href="/blueprint"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl transition-colors ${
                  isSectionActive("/blueprint")
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                }`}
              >
                <Layers className="w-4 h-4 opacity-75 text-emerald-500" />
                <span>ব্লুপ্রিন্ট</span>
              </Link>

            </div>

            {/* Mobile Auth (Bottom) */}
            <div className="px-3 pt-3 pb-4 border-t border-slate-100 dark:border-[#222]">
              {status === "loading" ? (
                <div className="h-10 bg-slate-100 dark:bg-[#222] animate-pulse rounded-xl"></div>
              ) : session?.user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-[#2a2a2a]">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <UserIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {session.user.fullname}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                    >
                      <UserIcon className="w-4 h-4" />
                      প্রোফাইল
                    </Link>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        signOut();
                      }}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-sm font-medium hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      লগ আউট
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  href={buildLoginHref(
                    `${pathname || ""}${
                      typeof window !== "undefined" ? window.location.search : ""
                    }`
                  )}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1677ff] hover:bg-[#4096ff] text-white text-sm font-medium transition-colors shadow-sm"
                >
                  লগিন / সাইন আপ
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
