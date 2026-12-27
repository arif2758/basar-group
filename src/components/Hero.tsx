"use client";

import { HeroBannerCarousel } from "@/components/common/HeroBannerCarousel";
import { HOME_HERO_SLIDES } from "@/data/heroBanners";

export default function Hero() {
  return (
    <HeroBannerCarousel
      slides={HOME_HERO_SLIDES}
      accent="emerald"
      ariaLabel="BASAR Group মূল হিরো ব্যানার"
    />
  );
}
