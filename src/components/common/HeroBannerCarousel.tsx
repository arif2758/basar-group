"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  BookOpen,
  Heart,
  HelpCircle,
  ShoppingBag,
  Laptop,
  GraduationCap,
  Briefcase,
  Users,
  Award,
  Truck,
  Coffee,
  Building2,
  Calendar,
  ShieldCheck,
  Gift,
  Trophy,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Sparkles,
  BookOpen,
  Heart,
  HelpCircle,
  ShoppingBag,
  Laptop,
  GraduationCap,
  Briefcase,
  Users,
  Award,
  Truck,
  Coffee,
  Building2,
  Calendar,
  ShieldCheck,
  Gift,
  Trophy,
  Utensils,
} as const;

export type HeroIconName = keyof typeof ICON_MAP;

export type HeroAccent = "emerald" | "blue" | "sky" | "amber";

export interface HeroCta {
  label: string;
  href: string;
  icon?: HeroIconName;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  badge: string;
  badgeIcon?: HeroIconName;
  badgeTag?: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  tertiaryCta?: HeroCta;
  trustPills?: Array<{
    icon: HeroIconName;
    label: string;
  }>;
}

interface HeroBannerCarouselProps {
  slides: HeroSlide[];
  accent?: HeroAccent;
  rounded?: boolean;
  heightClass?: string;
  enableAutoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
  ariaLabel?: string;
}

const ACCENT_STYLES: Record<
  HeroAccent,
  {
    badgeText: string;
    badgeDot: string;
    highlight: string;
    arrowChar: string;
    primaryBtn: string;
    primaryBg: string;
    primaryFg: string;
    secondaryHover: string;
    pillIcon: string;
    dotActive: string;
    topGlow: string;
  }
> = {
  emerald: {
    badgeText: "text-emerald-200",
    badgeDot: "bg-emerald-400",
    highlight:
      "text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300",
    arrowChar: "text-emerald-400",
    primaryBtn: "hover:brightness-110 shadow-lg shadow-emerald-600/35",
    primaryBg: "#059669",
    primaryFg: "#ffffff",
    secondaryHover: "hover:brightness-125",
    pillIcon: "text-emerald-400",
    dotActive: "bg-emerald-400 shadow-emerald-400/50",
    topGlow: "from-emerald-500/20",
  },
  blue: {
    badgeText: "text-amber-200",
    badgeDot: "bg-amber-400",
    highlight:
      "text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-200 to-cyan-200",
    arrowChar: "text-amber-400",
    primaryBtn: "hover:brightness-110 shadow-lg shadow-blue-600/40",
    primaryBg: "#1677ff",
    primaryFg: "#ffffff",
    secondaryHover: "hover:brightness-125",
    pillIcon: "text-amber-400",
    dotActive: "bg-[#1677ff] shadow-blue-500/50",
    topGlow: "from-sky-500/20",
  },
  sky: {
    badgeText: "text-sky-200",
    badgeDot: "bg-sky-400",
    highlight:
      "text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300",
    arrowChar: "text-sky-400",
    primaryBtn: "hover:brightness-110 shadow-lg shadow-sky-600/35",
    primaryBg: "#1677ff",
    primaryFg: "#ffffff",
    secondaryHover: "hover:brightness-125",
    pillIcon: "text-sky-400",
    dotActive: "bg-sky-400 shadow-sky-400/50",
    topGlow: "from-sky-500/20",
  },
  amber: {
    badgeText: "text-amber-200",
    badgeDot: "bg-amber-400",
    highlight:
      "text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300",
    arrowChar: "text-amber-400",
    primaryBtn: "hover:brightness-105 shadow-lg shadow-amber-500/35",
    primaryBg: "#f59e0b",
    primaryFg: "#0f172a",
    secondaryHover: "hover:brightness-125",
    pillIcon: "text-amber-400",
    dotActive: "bg-amber-400 shadow-amber-400/50",
    topGlow: "from-amber-500/20",
  },
};

function resolveIcon(name?: HeroIconName): LucideIcon | null {
  if (!name) return null;
  return ICON_MAP[name] ?? null;
}

const emptySubscribe = () => () => {};

export function HeroBannerCarousel({
  slides,
  accent = "emerald",
  rounded = false,
  heightClass = "h-[430px] sm:h-[480px] md:h-[510px] lg:h-[540px]",
  enableAutoplay = true,
  autoplayDelay = 5500,
  className,
  ariaLabel = "হিরো ব্যানার কারোসেল",
}: HeroBannerCarouselProps) {
  const theme = ACCENT_STYLES[accent];
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const plugins = useMemo(() => {
    if (!isClient || !enableAutoplay || slides.length <= 1) return [];
    return [
      Autoplay({
        delay: autoplayDelay,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ];
  }, [isClient, enableAutoplay, autoplayDelay, slides.length]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: slides.length > 1,
      align: "start",
    },
    plugins
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    queueMicrotask(() => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (!slides || slides.length === 0) return null;

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative w-full overflow-hidden group select-none bg-slate-950",
        rounded &&
          "rounded-2xl sm:rounded-3xl border border-slate-200/70 dark:border-[#303030] shadow-md",
        className
      )}
    >
      {/* Carousel Track */}
      <div className="overflow-hidden w-full" ref={emblaRef}>
        <div className="flex w-full">
          {slides.map((slide, index) => {
            const BadgeIcon = resolveIcon(slide.badgeIcon) ?? Sparkles;
            const PrimaryIcon = resolveIcon(slide.primaryCta?.icon);
            const SecondaryIcon = resolveIcon(slide.secondaryCta?.icon);
            const TertiaryIcon = resolveIcon(slide.tertiaryCta?.icon);

            return (
              <div
                key={slide.id}
                className="relative flex-[0_0_100%] min-w-0 w-full"
              >
                <div className={cn("relative w-full overflow-hidden", heightClass)}>
                  {/* Clean Full-Bleed Background Image */}
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes={rounded ? "(max-width: 1280px) 100vw, 1280px" : "100vw"}
                    className="object-cover object-center z-0"
                  />

                  {/* Balanced Vignette + Central Contrast Scrim for Bangla Readability */}
                  <div
                    className="absolute inset-0 z-[1] pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.62) 50%, rgba(0,0,0,0.48) 100%)",
                    }}
                  />
                  <div
                    className="absolute inset-0 z-[1] pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 75%)",
                    }}
                  />
                  {/* Subtle Top Brand Glow */}
                  <div
                    className={cn(
                      "absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-28 bg-gradient-to-b via-transparent to-transparent blur-3xl pointer-events-none z-[1]",
                      theme.topGlow
                    )}
                  />

                  {/* Top Centered Badge */}
                  <div
                    className={cn(
                      "absolute top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold tracking-wide shadow-md whitespace-nowrap max-w-[92%]",
                      theme.badgeText
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full animate-pulse shrink-0",
                        theme.badgeDot
                      )}
                    />
                    <BadgeIcon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{slide.badge}</span>
                    {slide.badgeTag && (
                      <span className="hidden sm:inline-block bg-white/10 text-white/90 px-2 py-0.5 rounded-full text-[10px] font-medium ml-1 whitespace-nowrap">
                        {slide.badgeTag}
                      </span>
                    )}
                  </div>

                  {/* Centered Content Overlay */}
                  <div className="relative z-10 w-full h-full max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 pb-10 flex flex-col justify-center items-center text-center">
                    {index === 0 ? (
                      <h1 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-white leading-[1.28] sm:leading-[1.22] drop-shadow-md text-balance">
                        {slide.titlePrefix}
                        {" "}
                        <span className={theme.highlight}>
                          {slide.titleHighlight}
                        </span>
                        {slide.titleSuffix ? ` ${slide.titleSuffix}` : ""}
                      </h1>
                    ) : (
                      <h2 className="text-2xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-white leading-[1.28] sm:leading-[1.22] drop-shadow-md text-balance">
                        {slide.titlePrefix}
                        {" "}
                        <span className={theme.highlight}>
                          {slide.titleHighlight}
                        </span>
                        {slide.titleSuffix ? ` ${slide.titleSuffix}` : ""}
                      </h2>
                    )}

                    <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-slate-100 font-normal leading-relaxed drop-shadow-sm text-balance">
                      <span
                        className={cn(
                          "font-black text-sm sm:text-base mr-1.5 inline-block select-none",
                          theme.arrowChar
                        )}
                      >
                        ⤷
                      </span>
                      {slide.subtitle}
                    </p>

                    {/* Action CTAs — inline color/bg/border defeats unlayered AntD link reset */}
                    {(slide.primaryCta || slide.secondaryCta || slide.tertiaryCta) && (
                      <div className="w-full max-w-2xl mx-auto mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                        {slide.primaryCta && (
                          <Link
                            href={slide.primaryCta.href}
                            style={{
                              backgroundColor: "#1677ff",
                              color: "#ffffff",
                              borderColor: "transparent",
                            }}
                            className="w-full max-w-[260px] sm:max-w-none sm:w-auto h-10 sm:h-11 px-6 sm:px-7 rounded-full text-xs sm:text-sm font-bold hover:brightness-110 shadow-lg shadow-blue-600/35 transition-all active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            {PrimaryIcon && (
                              <PrimaryIcon className="w-4 h-4 shrink-0" />
                            )}
                            <span>{slide.primaryCta.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        )}
                        {slide.secondaryCta && (
                          <Link
                            href={slide.secondaryCta.href}
                            style={{
                              backgroundColor: "rgba(0, 0, 0, 0.50)",
                              color: "#ffffff",
                              border: "1px solid rgba(255, 255, 255, 0.08)",
                            }}
                            className="w-full max-w-[260px] sm:max-w-none sm:w-auto h-10 sm:h-11 px-5 sm:px-6 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-md hover:brightness-125 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            {SecondaryIcon && (
                              <SecondaryIcon className="w-4 h-4 shrink-0" />
                            )}
                            <span>{slide.secondaryCta.label}</span>
                          </Link>
                        )}
                        {slide.tertiaryCta && (
                          <Link
                            href={slide.tertiaryCta.href}
                            style={{
                              backgroundColor: "rgba(255, 255, 255, 0.10)",
                              color: "#ffffff",
                              border: "1px solid rgba(255, 255, 255, 0.06)",
                            }}
                            className="hidden sm:inline-flex h-11 px-5 rounded-full text-sm font-semibold hover:brightness-125 backdrop-blur-md transition-all duration-200 active:scale-95 items-center justify-center gap-2 whitespace-nowrap"
                          >
                            {TertiaryIcon && (
                              <TertiaryIcon className="w-4 h-4 shrink-0" />
                            )}
                            <span>{slide.tertiaryCta.label}</span>
                          </Link>
                        )}
                      </div>
                    )}

                    {/* Optional Borderless Trust Pills */}
                    {slide.trustPills && slide.trustPills.length > 0 && (
                      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-items-start sm:justify-center gap-x-3 sm:gap-x-2.5 gap-y-1.5 sm:gap-y-2 mt-5 sm:mt-6 w-fit sm:w-full max-w-sm sm:max-w-3xl mx-auto text-[10.5px] sm:text-xs">
                        {slide.trustPills.map((pill, pIdx) => {
                          const PillIcon = resolveIcon(pill.icon);
                          return (
                            <div
                              key={pIdx}
                              className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full bg-black/45 backdrop-blur-sm text-slate-100 font-medium select-none pointer-events-none whitespace-nowrap"
                            >
                              {PillIcon && (
                                <PillIcon
                                  className={cn("w-3.5 h-3.5 shrink-0", theme.pillIcon)}
                                />
                              )}
                              <span>{pill.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Discoverable Desktop Navigation Arrows (subtle at rest, bright on hover) */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 lg:h-11 lg:w-11 rounded-full bg-black/45 backdrop-blur-md border border-white/25 shadow-xl hover:bg-black/80 text-white transition-all opacity-60 group-hover:opacity-100 items-center justify-center cursor-pointer active:scale-95"
            aria-label="আগের স্লাইড"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 lg:h-11 lg:w-11 rounded-full bg-black/45 backdrop-blur-md border border-white/25 shadow-xl hover:bg-black/80 text-white transition-all opacity-60 group-hover:opacity-100 items-center justify-center cursor-pointer active:scale-95"
            aria-label="পরের স্লাইড"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Clean Borderless Pagination Dots */}
          <div className="absolute bottom-3.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => scrollTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer p-0 border-0",
                  index === selectedIndex
                    ? cn("w-6 sm:w-8 shadow-sm", theme.dotActive)
                    : "w-1.5 bg-white/50 hover:bg-white/90"
                )}
                aria-label={`স্লাইড ${index + 1}`}
                aria-current={index === selectedIndex ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
