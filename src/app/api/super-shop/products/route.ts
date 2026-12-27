import { dbConnect } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import type { IProduct } from "@/types/product";
import type { ICategory } from "@/types/category";
import { NextResponse } from "next/server";

type PopulatedProductDoc = Omit<IProduct, "category"> & {
  category: ICategory;
  _id: unknown;
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const productType = searchParams.get("productType");
    const subCategory = searchParams.get("subCategory");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sale = searchParams.get("sale");
    const sort = searchParams.get("sort");

    await dbConnect();

    const query: Record<string, unknown> = {
      status: "published",
      productType: { $in: ["ready_fish", "ready_veg", "combo_package"] },
    };

    if (category) {
      const cat = await Category.findOne({ slug: category }).lean<{
        _id: unknown;
      }>();
      if (cat) query.category = cat._id;
    }

    if (productType) {
      query.productType = productType;
    }

    if (subCategory && subCategory !== "all") {
      query.subCategory = subCategory;
    }

    if (sale === "true") {
      query.salePrice = { $gt: 0 };
      query.$expr = { $lt: ["$salePrice", "$regularPrice"] };
    }

    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query.$or = [
        { title: { $regex: safe, $options: "i" } },
        { shortDesc: { $regex: safe, $options: "i" } },
        { subCategory: { $regex: safe, $options: "i" } },
        { tags: { $in: [new RegExp(safe, "i")] } },
      ];
    }

    // Fix: filter against effective price (salePrice if set, otherwise regularPrice)
    if (minPrice || maxPrice) {
      const priceCond: Record<string, number> = {};
      if (minPrice) priceCond.$gte = parseFloat(minPrice);
      if (maxPrice) priceCond.$lte = parseFloat(maxPrice);
      query.$or = [
        { salePrice: priceCond },
        {
          $and: [
            {
              $or: [
                { salePrice: { $exists: false } },
                { salePrice: null },
                { salePrice: 0 },
              ],
            },
            { regularPrice: priceCond },
          ],
        },
      ];
    }

    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort === "price-asc") sortQuery = { salePrice: 1, regularPrice: 1 };
    if (sort === "price-desc") sortQuery = { salePrice: -1, regularPrice: -1 };
    if (sort === "newest") sortQuery = { createdAt: -1 };
    if (sort === "trending") sortQuery = { trending: -1, createdAt: -1 };
    if (sort === "bestseller") sortQuery = { bestseller: -1, createdAt: -1 };

    let mongoQuery = Product.find(query)
      .populate("category", "name slug")
      .sort(sortQuery);

    const limitParam = searchParams.get("limit");
    if (limitParam) {
      const limitVal = parseInt(limitParam, 10);
      if (!isNaN(limitVal) && limitVal > 0) {
        mongoQuery = mongoQuery.limit(limitVal);
      }
    }

    const productsDocs = await mongoQuery.lean();

    const products = (productsDocs as unknown as PopulatedProductDoc[]).map(
      (p) => ({
        ...p,
        _id: String(p._id),
        category: p.category
          ? {
              ...p.category,
              _id: String(p.category._id),
            }
          : null,
      })
    );

    return NextResponse.json(products);
  } catch (error) {
    console.error("API Products Error:", error);
    return NextResponse.json([], { status: 500 });
  }
}
