import { Metadata } from "next";
import { dbConnect } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { ReadyCategoryStorefront } from "@/components/super-shop/products/ReadyCategoryStorefront";
import type { IProduct } from "@/types/product";

export const metadata: Metadata = {
  title: "রেডি টু কুক শাক-সবজি | বাসার সুপার শপ",
  description:
    "বাছাই, খোসা ছাড়ানো, ধোয়া ও পছন্দমতো কাটা তাজা শাক-সবজি। ন্যূনতম ৫০০ গ্রাম প্যাক—সেম-ডে ডেলিভারি।",
};

export const revalidate = 60;

async function getVegProducts(): Promise<IProduct[]> {
  try {
    await dbConnect();
    const cat = await Category.findOne({ slug: "ready-to-cook-veg" })
      .select("_id")
      .lean();
    const query = cat
      ? {
          status: "published",
          $or: [{ productType: "ready_veg" }, { category: cat._id }],
        }
      : { status: "published", productType: "ready_veg" };

    const docs = await Product.find(query)
      .populate("category", "name slug")
      .sort({ featured: -1, bestseller: -1, createdAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(docs)) as IProduct[];
  } catch (err) {
    console.error("Failed to fetch ready_veg products:", err);
    return [];
  }
}

export default async function ReadyVegPage() {
  const products = await getVegProducts();
  const subCategories = Array.from(
    new Set(
      products.map((p) => p.subCategory).filter((s): s is string => Boolean(s))
    )
  );

  return (
    <ReadyCategoryStorefront
      badgeText="🥬 রেডি টু কুক শাক-সবজি"
      title="বাছাই, ধোয়া ও কাটা শাক-সবজি — বাঁচান প্রতিদিনের ১ ঘণ্টা"
      subtitle="ভাজি কুচি, ঝোল কিউব, পাতা বাছাই বা কিচেন মিক্স—কেমিক্যাল মুক্ত ও ফুড-গ্রেড প্যাকে ন্যূনতম ৫০০ গ্রাম থেকে।"
      theme="veg"
      products={products}
      subCategories={subCategories}
      crossLink={{
        label: "📦 দেখুন ফিশ + ভেজি কম্বো প্যাক",
        desc: "এক অর্ডারেই এক বেলার রান্না বা পুরো সপ্তাহের বাজার—অতিরিক্ত ছাড়ে!",
        href: "/super-shop/combos",
      }}
    />
  );
}
