"use client";

import { HeroBannerCarousel } from "@/components/common/HeroBannerCarousel";
import { FOUNDATION_HERO_SLIDES } from "@/data/heroBanners";

const Hero = () => {
  return (
    <section id="home">
      <HeroBannerCarousel
        slides={FOUNDATION_HERO_SLIDES}
        accent="blue"
        heightClass="h-[430px] sm:h-[480px] md:h-[510px] lg:h-[520px]"
        ariaLabel="বাছার ফাউন্ডেশন হিরো ব্যানার"
      />
    </section>
  );
};

export default Hero;
