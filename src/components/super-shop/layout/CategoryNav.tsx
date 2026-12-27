import { unstable_cache } from "next/cache";
import { CategoryNavClient } from "./CategoryNavClient";
import Category from "@/models/Category";
import { Suspense } from "react";

export type CategoryNavItem = { name: string; slug: string };

const READY_ORDER = [
  "ready-to-cook-fish",
  "ready-to-cook-combos",
  "ready-to-cook-veg",
];

const getCategories = unstable_cache(
  async (): Promise<CategoryNavItem[]> => {
    const { dbConnect: connect } = await import("@/lib/db");
    await connect();
    const cats = await Category.find(
      { slug: { $in: READY_ORDER } },
      "name slug -_id"
    ).lean<CategoryNavItem[]>();
    return cats.sort(
      (a, b) => READY_ORDER.indexOf(a.slug) - READY_ORDER.indexOf(b.slug)
    );
  },
  ["ready-categories-nav-v2"],
  { revalidate: 60 }
);

async function CategoryNavContent() {
  const categories = await getCategories();
  return <CategoryNavClient categories={categories} />;
}

export default async function CategoryNav() {
  return (
    <Suspense fallback={<div className="h-10 bg-transparent animate-pulse" />}>
      <CategoryNavContent />
    </Suspense>
  );
}
