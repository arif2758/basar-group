import { Suspense } from "react";
import Product from "@/models/Product";
import HeroSection from "@/components/super-shop/home/HeroSection";
import HomeProductGrid from "@/components/super-shop/home/HomeProductGrid";
import { IProduct } from "@/types/product";
import { dbConnect } from "@/lib/db";

export const revalidate = 60;

async function getHomepageData() {
  try {
    await dbConnect();

    const [featuredFish, readyFish, readyVeg, combos] = await Promise.all([
      Product.find({
        productType: "ready_fish",
        featured: true,
        status: "published",
      })
        .populate("category", "slug name")
        .sort({ createdAt: -1 })
        .limit(8)
        .lean(),
      Product.find({ productType: "ready_fish", status: "published" })
        .populate("category", "slug name")
        .sort({ featured: -1, bestseller: -1, createdAt: -1 })
        .limit(4)
        .lean(),
      Product.find({ productType: "ready_veg", status: "published" })
        .populate("category", "slug name")
        .sort({ featured: -1, bestseller: -1, createdAt: -1 })
        .limit(4)
        .lean(),
      Product.find({ productType: "combo_package", status: "published" })
        .populate("category", "slug name")
        .sort({ featured: -1, createdAt: -1 })
        .limit(4)
        .lean(),
    ]);

    const serialize = (arr: unknown[]) =>
      JSON.parse(JSON.stringify(arr)) as IProduct[];

    // Hero carousel strictly shows ready-to-cook fish images
    const featuredList = featuredFish.length > 0 ? featuredFish : readyFish;

    return {
      featuredProducts: serialize(featuredList),
      readyFishProducts: serialize(readyFish),
      readyVegProducts: serialize(readyVeg),
      comboProducts: serialize(combos),
    };
  } catch (error) {
    console.error("Error fetching super-shop homepage data:", error);
    return {
      featuredProducts: [],
      readyFishProducts: [],
      readyVegProducts: [],
      comboProducts: [],
    };
  }
}

export default async function SuperShopPage() {
  const {
    featuredProducts,
    readyFishProducts,
    readyVegProducts,
    comboProducts,
  } = await getHomepageData();

  return (
    <div className="min-h-screen pb-20">
      {/* 1. Featured Fish Hero Carousel */}
      <Suspense
        fallback={
          <div className="h-[36vh] animate-pulse bg-muted/50 rounded-xl m-4" />
        }
      >
        {featuredProducts.length > 0 && (
          <HeroSection featuredProducts={featuredProducts} />
        )}
      </Suspense>

      {/* 2. Ready-to-Cook Fish */}
      {readyFishProducts.length > 0 && (
        <HomeProductGrid
          title="রেডি টু কুক ফিশ"
          icon="🐟"
          products={readyFishProducts}
          viewMoreLink="/super-shop/ready-fish"
        />
      )}

      {/* 3. Combo Packs */}
      {comboProducts.length > 0 && (
        <HomeProductGrid
          title="কম্বো প্যাক"
          icon="📦"
          products={comboProducts}
          viewMoreLink="/super-shop/combos"
        />
      )}

      {/* 4. Ready-to-Cook Vegetables */}
      {readyVegProducts.length > 0 && (
        <HomeProductGrid
          title="রেডি টু কুক শাক-সবজি"
          icon="🥬"
          products={readyVegProducts}
          viewMoreLink="/super-shop/ready-veg"
        />
      )}
    </div>
  );
}
