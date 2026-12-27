import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { auth } from "@/auth";
import { dbConnect } from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { cookies } from "next/headers";
import type { ICart, IPopulatedCartItem } from "@/types/cart";
import type { IPrepSelection, IProduct } from "@/types/product";
import { isPerishableType, resolveItemPricing } from "@/lib/readyToCookUtils";

export const dynamic = "force-dynamic";

type PopulatedCart = Omit<ICart, "items"> & {
  items: Array<{
    product: Pick<
      IProduct,
      | "_id"
      | "title"
      | "slug"
      | "thumbnail"
      | "regularPrice"
      | "salePrice"
      | "stockQuantity"
      | "status"
      | "category"
      | "weight"
      | "productType"
      | "unitLabel"
      | "prepBadge"
      | "packOptions"
      | "prepGroups"
    >;
    itemQuantity: number;
    addedAt: Date;
    variant?: string;
    color?: string;
    size?: string;
    optionHash?: string;
    packLabel?: string;
    packWeightGrams?: number;
    prepSelections?: IPrepSelection[];
  }>;
};

export async function GET() {
  try {
    await dbConnect();
    const session = await auth();
    const cookieStore = await cookies();

    let query = {};

    if (session?.user?.id && mongoose.Types.ObjectId.isValid(session.user.id)) {
      query = { user: session.user.id };
    } else {
      const guestSessionId = cookieStore.get("cart_session_id")?.value;
      if (!guestSessionId) {
        return NextResponse.json({
          items: [],
          total: 0,
          hasPerishableItems: false,
          totalWeightGrams: 0,
        });
      }
      query = { sessionId: guestSessionId };
    }

    const cart = await Cart.findOne(query)
      .populate({
        path: "items.product",
        model: Product,
        select:
          "title slug thumbnail regularPrice salePrice stockQuantity status category weight productType unitLabel prepBadge packOptions prepGroups",
        populate: {
          path: "category",
          model: Category,
          select: "slug",
        },
      })
      .lean<PopulatedCart>();

    if (!cart || !cart.items) {
      return NextResponse.json({
        items: [],
        total: 0,
        hasPerishableItems: false,
        totalWeightGrams: 0,
      });
    }

    const items: IPopulatedCartItem[] = cart.items
      .filter((item) => item.product)
      .map((item) => {
        const product = item.product!;
        const pricing = resolveItemPricing(
          product,
          item.packLabel,
          item.prepSelections
        );

        return {
          product: {
            _id: product._id.toString(),
            title: product.title,
            slug: product.slug,
            thumbnail: product.thumbnail,
            regularPrice: pricing.regularPrice,
            salePrice: pricing.salePrice,
            stockQuantity: pricing.stockQuantity,
            status: product.status,
            weight: pricing.weightGrams,
            productType: product.productType,
            unitLabel: product.unitLabel,
            prepBadge: product.prepBadge,
            packOptions: product.packOptions,
            category: product.category as { slug: string },
          },
          itemQuantity: item.itemQuantity,
          addedAt: item.addedAt,
          variant: item.variant,
          color: item.color,
          size: item.size,
          optionHash: item.optionHash,
          packLabel: item.packLabel || pricing.pack?.label,
          packWeightGrams: item.packWeightGrams || pricing.weightGrams,
          prepSelections: pricing.validatedPrepSelections,
          unitPrice: pricing.unitPrice,
          weightGrams: pricing.weightGrams,
          subtotal: pricing.unitPrice * item.itemQuantity,
        };
      });

    const total = items.reduce((acc, item) => acc + item.subtotal, 0);
    const totalWeightGrams = items.reduce(
      (acc, item) => acc + (item.weightGrams || 500) * item.itemQuantity,
      0
    );
    const hasPerishableItems = items.some((item) =>
      isPerishableType(item.product.productType)
    );

    return NextResponse.json({
      items,
      total,
      totalWeightGrams,
      hasPerishableItems,
    });
  } catch (error) {
    console.error("Cart Fetch Error:", error);
    return NextResponse.json(
      { items: [], total: 0, hasPerishableItems: false, totalWeightGrams: 0 },
      { status: 500 }
    );
  }
}
