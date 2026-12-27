import { dbConnect } from "@/lib/db";
import Product from "@/models/Product";
import { formatPrice } from "@/lib/priceUtils";
import { notFound } from "next/navigation";
import { ProductImageGallery } from "@/components/super-shop/product/ProductImageGallery";
import { ProductActions } from "@/components/super-shop/product/ProductActions";
import { PrepCustomizer } from "@/components/super-shop/products/PrepCustomizer";
import {
  Star,
  Info,
  ListChecks,
  ScrollText,
  Truck,
  RefreshCcw,
  ThermometerSnowflake,
  ChefHat,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/super-shop/products/ProductCard";
import { cn } from "@/lib/utils";
import { isPerishableType } from "@/lib/readyToCookUtils";

import type { IProduct, IProductSpecification } from "@/types/product";
import type { ICategory } from "@/types/category";
import { Metadata } from "next";
import { Types } from "mongoose";

export const revalidate = 3600;
export const dynamicParams = true;

type ProductWithCategorySlug = {
  slug: string;
  category: {
    _id: Types.ObjectId;
    slug: string;
  };
};

export async function generateStaticParams() {
  try {
    await dbConnect();
    const products = await Product.find({ status: "published" })
      .select("slug category")
      .populate("category", "slug")
      .lean<ProductWithCategorySlug[]>();

    return products
      .filter((p) => p.category?.slug && p.slug)
      .map((p) => ({
        category: p.category.slug,
        slug: p.slug,
      }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await dbConnect();
  const product = await Product.findOne({ slug }).lean<IProduct>();
  if (!product) return { title: "পণ্য পাওয়া যায়নি | বাসার সুপার শপ" };

  return {
    title: `${product.seoTitle || product.title} | বাসার সুপার শপ`,
    description: product.seoDesc || product.shortDesc,
    openGraph: {
      title: product.seoTitle || product.title,
      description: product.seoDesc || product.shortDesc,
      images: [
        {
          url: product.thumbnail,
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
      type: "website",
    },
  };
}

async function getProductData(slug: string) {
  await dbConnect();

  const productDoc = await Product.findOne({ slug, status: "published" })
    .populate("category", "name slug")
    .lean();

  if (!productDoc) return null;

  const categoryId =
    typeof productDoc.category === "object" &&
    productDoc.category !== null &&
    "_id" in productDoc.category
      ? (productDoc.category as { _id: unknown })._id
      : productDoc.category;

  const pType = productDoc.productType;
  const oppositeType =
    pType === "ready_fish"
      ? "ready_veg"
      : pType === "ready_veg"
        ? "ready_fish"
        : undefined;

  const [relatedProductsDocs, pairedBySlugDocs] = await Promise.all([
    Product.find({
      category: categoryId,
      _id: { $ne: productDoc._id },
      status: "published",
    })
      .populate("category", "name slug")
      .limit(4)
      .lean(),
    productDoc.pairedSlugs && productDoc.pairedSlugs.length > 0
      ? Product.find({
          slug: { $in: productDoc.pairedSlugs },
          status: "published",
        })
          .populate("category", "name slug")
          .limit(4)
          .lean()
      : Promise.resolve([]),
  ]);

  let pairedDocs = pairedBySlugDocs;
  if (pairedDocs.length < 2 && oppositeType) {
    pairedDocs = await Product.find({
      productType: oppositeType,
      status: "published",
    })
      .populate("category", "name slug")
      .sort({ featured: -1, bestseller: -1 })
      .limit(4)
      .lean();
  }

  return {
    product: JSON.parse(JSON.stringify(productDoc)) as IProduct,
    relatedProducts: JSON.parse(
      JSON.stringify(relatedProductsDocs)
    ) as IProduct[],
    pairedProducts: JSON.parse(JSON.stringify(pairedDocs)) as IProduct[],
  };
}

export default async function ProductDetailPage({
  params: paramsPromise,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const params = await paramsPromise;
  const data = await getProductData(params.slug);

  if (!data) notFound();

  const { product, relatedProducts, pairedProducts } = data;
  const isReady = isPerishableType(product.productType);
  const displayPrice = product.salePrice || product.regularPrice;
  const hasFeatures = product.features && product.features.length > 0;
  const hasSpecs = product.specifications && product.specifications.length > 0;
  const fm = product.freshnessMeta;
  const categoryObj =
    typeof product.category === "object" &&
    product.category !== null &&
    "slug" in product.category
      ? (product.category as ICategory)
      : null;

  const badgeText =
    product.productType === "ready_fish"
      ? "🐟 রেডি টু কুক ফিশ"
      : product.productType === "ready_veg"
        ? "🥬 রেডি টু কুক শাক-সবজি"
        : product.productType === "combo_package"
          ? "📦 কম্বো প্যাক"
          : "অরিজিনাল পণ্য";

  const badgeClass =
    product.productType === "ready_fish"
      ? "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800"
      : product.productType === "ready_veg"
        ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800"
        : product.productType === "combo_package"
          ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800"
          : "bg-[#e6f4ff] text-[#1677ff] border-[#91caff] dark:bg-[#111a2c] dark:text-[#3c89e8] dark:border-[#15325b]";

  const backCategoryHref =
    product.productType === "ready_fish"
      ? "/super-shop/ready-fish"
      : product.productType === "ready_veg"
        ? "/super-shop/ready-veg"
        : product.productType === "combo_package"
          ? "/super-shop/combos"
          : categoryObj
            ? `/super-shop/products/${categoryObj.slug}`
            : "/super-shop/products";

  return (
    <div className="w-full overflow-x-hidden">
      <div
        className={cn(
          "container mx-auto px-4 py-6 space-y-6",
          isReady && "pb-28 md:pb-12"
        )}
      >
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground overflow-x-auto whitespace-nowrap py-1">
          <Link href="/super-shop" className="hover:text-primary shrink-0">
            হোম
          </Link>
          <span>/</span>
          {categoryObj && (
            <>
              <Link
                href={backCategoryHref}
                className="hover:text-primary shrink-0"
              >
                {categoryObj.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-foreground font-bold truncate">
            {product.title}
          </span>
        </nav>

        {/* Main Section */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12 md:items-start">
          {/* Gallery + Trust / Freshness Info */}
          <div className="min-w-0 space-y-4">
            <ProductImageGallery
              images={
                product.images && product.images.length > 0
                  ? product.images
                  : [{ url: product.thumbnail, alt: product.title }]
              }
            />

            {!isReady && (
              <div className="hidden md:flex gap-3">
                <div className="flex flex-1 items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-[#303030] bg-[#fafafa] dark:bg-[#1a1a1a]">
                  <Truck className="size-4 text-[#1677ff] dark:text-[#3c89e8] shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      ডেলিভারি
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      ২৪–৪৮ ঘণ্টা
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 dark:border-[#303030] bg-[#fafafa] dark:bg-[#1a1a1a]">
                  <RefreshCcw className="size-4 text-[#1677ff] dark:text-[#3c89e8] shrink-0" />
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      রিটার্ন
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      ৭ দিন
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Freshness & Cooking Meta (FishPoint Domain Info) */}
            {isReady && fm && (
              <div className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] p-4 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  {fm.source && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">উৎস</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.source}
                      </span>
                    </div>
                  )}
                  {fm.packagingType && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">
                        প্যাকেজিং
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.packagingType}
                      </span>
                    </div>
                  )}
                  {fm.shelfLifeDays && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">
                        শেলফ লাইফ
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.shelfLifeDays} দিন
                      </span>
                    </div>
                  )}
                  {fm.cookDifficulty && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">
                        রান্নার সহজতা
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.cookDifficulty}
                      </span>
                    </div>
                  )}
                  {fm.texture && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">
                        টেক্সচার
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.texture}
                      </span>
                    </div>
                  )}
                  {fm.fatContent && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
                      <span className="text-[10px] text-slate-500 block">
                        চর্বি
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {fm.fatContent}
                      </span>
                    </div>
                  )}
                </div>

                {fm.suitableFor && fm.suitableFor.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 mr-1">
                      <ChefHat className="size-3.5" />
                      উপযুক্ত রান্না:
                    </span>
                    {fm.suitableFor.map((dish) => (
                      <span
                        key={dish}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-[#262626] text-slate-700 dark:text-slate-300"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                )}

                {fm.storageInstruction && (
                  <div className="flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-300">
                    <ThermometerSnowflake className="size-4 shrink-0 mt-0.5" />
                    <span>{fm.storageInstruction}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Info & Adaptive Action Area */}
          <div className="space-y-5 min-w-0">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={cn(
                    "px-2.5 py-0.5 border text-[11px] font-bold rounded-full",
                    badgeClass
                  )}
                >
                  {badgeText}
                </span>
                {product.subCategory && (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#262626] text-slate-600 dark:text-slate-300 text-[11px] font-semibold">
                    {product.subCategory}
                  </span>
                )}
                {product.ratings?.count ? (
                  <div className="flex items-center gap-1 text-xs ml-auto">
                    <Star className="size-3.5 fill-[#faad14] text-[#faad14]" />
                    <span className="font-bold text-slate-900 dark:text-white">
                      {product.ratings.average || 5}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      ({product.ratings.count})
                    </span>
                  </div>
                ) : null}
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black leading-tight break-words text-slate-900 dark:text-white">
                {product.title}
              </h1>

              {product.shortDesc && (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {product.shortDesc}
                </p>
              )}
            </div>

            {isReady ? (
              <div className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] p-4 sm:p-5 shadow-xs">
                <PrepCustomizer product={product} />
              </div>
            ) : (
              <>
                {/* Standard Pricing */}
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className={cn(
                      "text-2xl sm:text-3xl font-black",
                      product.salePrice && product.regularPrice > product.salePrice
                        ? "text-[#cf1322] dark:text-[#ff7875]"
                        : "text-slate-900 dark:text-white"
                    )}
                  >
                    {formatPrice(displayPrice)}
                  </span>

                  {product.salePrice && product.regularPrice > product.salePrice && (
                    <>
                      <span className="text-slate-400 dark:text-slate-500 text-sm line-through">
                        {formatPrice(product.regularPrice)}
                      </span>
                      <span className="text-xs font-bold text-[#389e0d] dark:text-[#49aa19] bg-[#f6ffed] dark:bg-[#162312] border border-[#b7eb8f] dark:border-[#274916] px-2 py-0.5 rounded">
                        বাঁচবে {formatPrice(product.regularPrice - product.salePrice)}
                      </span>
                    </>
                  )}
                </div>

                {/* Standard Actions */}
                <div className="pt-2 border-t border-slate-200 dark:border-[#303030]">
                  <ProductActions
                    productId={String(product._id)}
                    productTitle={product.title}
                    stock={product.stockQuantity}
                    product={product}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* High-Conversion Cross-Sell: Fish <-> Veg */}
        {pairedProducts.length > 0 && (
          <section className="pt-8 border-t border-slate-200 dark:border-[#303030] space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                {product.productType === "ready_fish"
                  ? "এই মাছের সাথে দারুণ মানাবে (রেডি সবজি)"
                  : "এর সাথে নিতে পারেন (রেডি মাছ)"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {pairedProducts.map((p: IProduct) => (
                <ProductCard key={String(p._id)} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Features & Description */}
        <div className="pt-8 border-t border-slate-200 dark:border-[#303030] space-y-8">
          {hasFeatures && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <ListChecks className="size-5 text-[#1677ff] dark:text-[#3c89e8]" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  মূল বৈশিষ্ট্যসমূহ
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features?.map((feature: string, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] text-sm text-slate-800 dark:text-slate-200"
                  >
                    <span className="size-5 rounded-full bg-[#f6ffed] text-[#389e0d] border border-[#b7eb8f] dark:bg-[#162312] dark:text-[#49aa19] dark:border-[#274916] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {product.description && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <ScrollText className="size-5 text-[#1677ff] dark:text-[#3c89e8]" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  বিস্তারিত বিবরণ
                </h2>
              </div>
              <div
                className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] p-6 prose prose-sm max-w-none text-slate-600 dark:text-slate-300 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </section>
          )}

          {hasSpecs && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Info className="size-5 text-[#1677ff] dark:text-[#3c89e8]" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  স্পেসিফিকেশন
                </h2>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-[#303030] bg-white dark:bg-[#1f1f1f] p-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                {product.specifications?.map(
                  (spec: IProductSpecification, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#fafafa] dark:bg-[#1a1a1a] border border-slate-200 dark:border-[#303030]"
                    >
                      <span className="text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400 block">
                        {spec.key}
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block mt-0.5">
                        {spec.value}
                      </span>
                    </div>
                  )
                )}
              </div>
            </section>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-4 pt-10 border-t border-border/40">
            <h2 className="text-xl font-black">সম্পর্কিত অন্যান্য পণ্য</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {relatedProducts.map((p: IProduct) => (
                <ProductCard key={String(p._id)} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
