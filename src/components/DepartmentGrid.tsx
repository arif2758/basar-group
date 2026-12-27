"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import departmentsData from "../data/departments.json";

const DepartmentGrid: React.FC = () => {
  const { departments = [] } = departmentsData || {};

  return (
    <section
      id="departments"
      className="py-12 sm:py-16 bg-white dark:bg-[#070b14] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-2.5">
            আমাদের মূল ডিপার্টমেন্টসমূহ
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            শিক্ষা, মানবসেবা, নিরাপদ খাদ্য ও প্রযুক্তি দক্ষতা—চারটি সমন্বিত সেবা একই প্ল্যাটফর্মে।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {departments.map((dept) => (
            <Link
              key={dept.id}
              href={`/${dept.slug}`}
              className="group flex flex-col bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#303030] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Top Accent Bar */}
              <div
                className="h-1 w-full shrink-0"
                style={{ backgroundColor: dept.color }}
              />

              {/* Clean Fixed-Ratio Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#1a1a1a]">
                <Image
                  src={dept.image}
                  alt={dept.name.bn}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Compact Content */}
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {dept.name.bn}
                </h3>
                <p
                  className="text-xs font-semibold mb-3"
                  style={{ color: dept.color }}
                >
                  {dept.tagline.bn}
                </p>

                <ul className="space-y-1.5 mb-5 flex-1">
                  {dept.features.bn.slice(0, 2).map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 flex items-start gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: dept.color }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="inline-flex items-center justify-between w-full px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors"
                  style={{
                    borderColor: `${dept.color}40`,
                    color: dept.color,
                  }}
                >
                  <span>বিস্তারিত দেখুন</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentGrid;
