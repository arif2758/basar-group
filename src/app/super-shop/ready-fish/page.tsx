import { Metadata } from "next";
import { dbConnect } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { ReadyCategoryStorefront } from "@/components/super-shop/products/ReadyCategoryStorefront";
import type { IProduct } from "@/types/product";

export const metadata: Metadata = {
  title: "রেডি টু কুক ফিশ | বাসার সুপার শপ",
  description:
    "প্রতিদিন সকালে সংগৃহীত তাজা মাছ—আঁশ ছাড়ানো, কাটা ও ধোয়া অবস্থায় ন্যূনতম ৫০০ গ্রাম প্যাকে সেম-ডে ডেলিভারি।",
};

export const revalidate = 60;

async function getFishProducts(): Promise<IProduct[]> {
  try {
    await dbConnect();
    const cat = await Category.findOne({ slug: "ready-to-cook-fish" })
      .select("_id")
      .lean();
    const query = cat
      ? {
          status: "published",
          $or: [{ productType: "ready_fish" }, { category: cat._id }],
        }
      : { status: "published", productType: "ready_fish" };

    const docs = await Product.find(query)
      .populate("category", "name slug")
      .sort({ featured: -1, bestseller: -1, createdAt: -1 })
      .lean();

    return JSON.parse(JSON.stringify(docs)) as IProduct[];
  } catch (err) {
    console.error("Failed to fetch ready_fish products:", err);
    return [];
  }
}

export default async function ReadyFishPage() {
  const products = await getFishProducts();
  const subCategories = Array.from(
    new Set(
      products.map((p) => p.subCategory).filter((s): s is string => Boolean(s))
    )
  );

  return (
    <ReadyCategoryStorefront
      badgeText="🐟 রেডি টু কুক ফিশ • FishPoint কালেকশন"
      title="তাজা, কাটা ও ধোয়া মাছ — সরাসরি রান্নার জন্য প্রস্তুত"
      subtitle="আঁশ ছাড়ানো, পেট পরিষ্কার ও আপনার পছন্দমতো কাটিং সাইজে প্যাক করা। ন্যূনতম ৫০০ গ্রাম প্যাক থেকে শুরু, সেম-ডে টাইম স্লটে ডেলিভারি।"
      theme="fish"
      products={products}
      subCategories={subCategories}
      crossLink={{
        label: "🥬 সাথে নিন রেডি টু কুক শাক-সবজি",
        desc: "মাছের ঝোলের জন্য কাটা আলু-পটল ও পেঁয়াজ-মরিচ মিক্স দেখুন",
        href: "/super-shop/ready-veg",
      }}
    />
  );
}
