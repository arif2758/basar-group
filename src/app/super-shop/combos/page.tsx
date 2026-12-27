import { Metadata } from "next";
import { dbConnect } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { ReadyCategoryStorefront } from "@/components/super-shop/products/ReadyCategoryStorefront";
import type { IProduct } from "@/types/product";

export const metadata: Metadata = {
  title: "কম্বো প্যাক | বাসার সুপার শপ",
  description:
    "রেডি টু কুক মাছ ও শাক-সবজির সাশ্রয়ী সাপ্তাহিক ও ফ্যামিলি কম্বো প্যাক।",
};

export const revalidate = 60;

async function getComboProducts(): Promise<IProduct[]> {
  try {
    await dbConnect();
    const cat = await Category.findOne({ slug: "ready-to-cook-combos" })
      .select("_id")
      .lean();
    const query = cat
      ? {
          status: "published",
          $or: [{ productType: "combo_package" }, { category: cat._id }],
        }
      : { status: "published", productType: "combo_package" };

    const docs = await Product.find(query)
      .populate("category", "name slug")
      .sort({ featured: -1, createdAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(docs)) as IProduct[];
  } catch (err) {
    console.error("Failed to fetch combo products:", err);
    return [];
  }
}

export default async function CombosPage() {
  const products = await getComboProducts();
  const subCategories = Array.from(
    new Set(
      products.map((p) => p.subCategory).filter((s): s is string => Boolean(s))
    )
  );

  return (
    <ReadyCategoryStorefront
      badgeText="📦 সাশ্রয়ী কম্বো ও সাপ্তাহিক বাজার"
      title="কম্বো প্যাক"
      subtitle="রেডি টু কুক মাছ + শাক-সবজি একসাথে নিলে বাড়তি ছাড় এবং ৳১০০০+ অর্ডারে ফ্রি সেম-ডে ডেলিভারি।"
      theme="combo"
      products={products}
      subCategories={subCategories}
      crossLink={{
        label: "🐟 আলাদা করে মাছ বেছে নিন",
        desc: "২২+ ধরনের তাজা কাটা মাছ দেখুন আমাদের রেডি ফিশ সেকশনে",
        href: "/super-shop/ready-fish",
      }}
    />
  );
}
