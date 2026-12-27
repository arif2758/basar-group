"use client";

import Hero from "@/components/Hero";
import ImpactCounters from "@/components/ImpactCounters";
import DepartmentGrid from "@/components/DepartmentGrid";
import SystemFlow from "@/components/SystemFlow";
import Mission from "@/components/Mission";
import HomeLocationMap from "@/components/HomeLocationMap";
import HomeCtaBand from "@/components/HomeCtaBand";

export default function Home() {
  return (
    <div className="w-full bg-white dark:bg-[#070b14] transition-colors duration-300 overflow-x-clip">
      <Hero />
      <ImpactCounters />
      <DepartmentGrid />
      <SystemFlow />
      <Mission />
      <HomeLocationMap />
      <HomeCtaBand />
    </div>
  );
}
