"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { auth } from "@/auth";
import type { ICartItem } from "@/types/cart";
import type { IPrepSelection, IProduct } from "@/types/product";
import {
  buildOptionHash,
  getDefaultPackOption,
  getDefaultPrepSelections,
  resolveItemPricing,
} from "@/lib/readyToCookUtils";

const AddToCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  color: z.string().optional(),
  size: z.string().optional(),
  packLabel: z.string().optional(),
  prepSelectionsJson: z.string().optional(),
  itemQuantity: z.number().int().min(1).max(20),
});

const UpdateQtySchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  color: z.string().optional(),
  size: z.string().optional(),
  optionHash: z.string().optional(),
  itemQuantity: z.number().int().min(1).max(20),
});

const RemoveFromCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  color: z.string().optional(),
  size: z.string().optional(),
  optionHash: z.string().optional(),
});

function parsePrepSelections(raw?: string): IPrepSelection[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (x) =>
          x &&
          typeof x.groupKey === "string" &&
          typeof x.value === "string"
      )
      .map((x) => ({
        groupKey: x.groupKey,
        groupLabel: typeof x.groupLabel === "string" ? x.groupLabel : x.groupKey,
        value: x.value,
        extraPrice: typeof x.extraPrice === "number" ? x.extraPrice : 0,
      }));
  } catch {
    return [];
  }
}

function itemMatches(
  item: ICartItem,
  params: {
    productId: string;
    variantId?: string;
    color?: string;
    size?: string;
    optionHash?: string;
  }
): boolean {
  if (item.product.toString() !== params.productId) return false;
  if ((item.variant?.toString() || "") !== (params.variantId || "")) return false;
  if (params.optionHash !== undefined || item.optionHash !== undefined) {
    return (item.optionHash || "") === (params.optionHash || "");
  }
  return (
    (item.color || "") === (params.color || "") &&
    (item.size || "") === (params.size || "")
  );
}

async function getCart() {
  await dbConnect();
  const session = await auth();
  const { getOrCreateSessionId } = await import("@/lib/session");

  const validUserId =
    session?.user?.id && mongoose.Types.ObjectId.isValid(session.user.id)
      ? session.user.id
      : null;

  if (validUserId) {
    let cart = await Cart.findOne({ user: validUserId });
    if (!cart) {
      cart = new Cart({ user: validUserId, items: [] });
    }
    return cart;
  } else {
    const guestSessionId = await getOrCreateSessionId();
    let cart = await Cart.findOne({ sessionId: guestSessionId });
    if (!cart) {
      cart = new Cart({ sessionId: guestSessionId, items: [] });
    }
    return cart;
  }
}

export async function addToCart(formData: FormData) {
  const validated = AddToCartSchema.safeParse({
    productId: formData.get("productId"),
    variantId: formData.get("variantId") || undefined,
    color: formData.get("color") || undefined,
    size: formData.get("size") || undefined,
    packLabel: formData.get("packLabel") || undefined,
    prepSelectionsJson: formData.get("prepSelections") || undefined,
    itemQuantity: Number(formData.get("itemQuantity") || 1),
  });

  if (!validated.success) {
    return {
      success: false,
      error: "সঠিক তথ্য দিন",
      details: validated.error.flatten(),
    };
  }

  const {
    productId,
    variantId,
    color,
    size,
    packLabel,
    prepSelectionsJson,
    itemQuantity,
  } = validated.data;

  await dbConnect();
  const product = (await Product.findById(productId).lean()) as
    | (IProduct & { _id: unknown })
    | null;
  if (!product || product.status !== "published") {
    return { success: false, error: "পণ্যটি পাওয়া যায়নি বা উপলব্ধ নয়।" };
  }

  // Resolve pack + prep defaults and validate against authoritative DB data
  const defaultPack = getDefaultPackOption(product);
  const chosenPackLabel = packLabel || defaultPack?.label;
  const parsedPrep = parsePrepSelections(prepSelectionsJson);
  const finalPrepInput =
    parsedPrep.length > 0
      ? parsedPrep
      : getDefaultPrepSelections(product.prepGroups);

  const pricing = resolveItemPricing(product, chosenPackLabel, finalPrepInput);

  if (pricing.stockQuantity < itemQuantity) {
    return {
      success: false,
      error: "দুঃখিত! প্রোডাক্টটি এইমাত্র স্টক আউট হয়ে গেছে।",
    };
  }

  const resolvedPackLabel = pricing.pack?.label;
  const resolvedPackWeightGrams = pricing.pack?.weightGrams;
  const optionHash = buildOptionHash({
    color,
    size,
    packLabel: resolvedPackLabel,
    prepSelections: pricing.validatedPrepSelections,
  });

  const cart = await getCart();
  if (!cart) return { success: false, error: "কার্ট ম্যানেজ করা যায়নি।" };

  const existingItemIndex = cart.items.findIndex((item: ICartItem) =>
    itemMatches(item, { productId, variantId, color, size, optionHash })
  );

  if (existingItemIndex > -1) {
    const newQty = cart.items[existingItemIndex].itemQuantity + itemQuantity;
    if (pricing.stockQuantity < newQty) {
      return { success: false, error: "সর্বোচ্চ স্টক লিমিট পার হয়েছে!" };
    }
    cart.items[existingItemIndex].itemQuantity = newQty;
  } else {
    cart.items.push({
      product: productId,
      variant: variantId,
      color,
      size,
      optionHash,
      packLabel: resolvedPackLabel,
      packWeightGrams: resolvedPackWeightGrams,
      prepSelections: pricing.validatedPrepSelections,
      itemQuantity,
      addedAt: new Date(),
    });
  }

  await cart.save();
  return { success: true };
}

export async function updateQty(formData: FormData) {
  const validated = UpdateQtySchema.safeParse({
    productId: formData.get("productId"),
    variantId: formData.get("variantId") || undefined,
    color: formData.get("color") || undefined,
    size: formData.get("size") || undefined,
    optionHash: formData.get("optionHash") || undefined,
    itemQuantity: Number(formData.get("itemQuantity")),
  });

  if (!validated.success) return { success: false, error: "সঠিক তথ্য দিন" };

  const cart = await getCart();
  if (!cart) return { success: false, error: "কার্ট পাওয়া যায়নি" };

  const { productId, variantId, color, size, optionHash, itemQuantity } =
    validated.data;
  const existingItemIndex = cart.items.findIndex((item: ICartItem) =>
    itemMatches(item, { productId, variantId, color, size, optionHash })
  );

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].itemQuantity = itemQuantity;
    await cart.save();
  }
  return { success: true };
}

export async function removeFromCart(formData: FormData) {
  const validated = RemoveFromCartSchema.safeParse({
    productId: formData.get("productId"),
    variantId: formData.get("variantId") || undefined,
    color: formData.get("color") || undefined,
    size: formData.get("size") || undefined,
    optionHash: formData.get("optionHash") || undefined,
  });

  if (!validated.success) return { success: false, error: "সঠিক তথ্য দিন" };

  const cart = await getCart();
  if (!cart) return { success: false, error: "কার্ট পাওয়া যায়নি" };

  const { productId, variantId, color, size, optionHash } = validated.data;
  cart.items = cart.items.filter(
    (item: ICartItem) =>
      !itemMatches(item, { productId, variantId, color, size, optionHash })
  );

  await cart.save();
  return { success: true };
}

export async function mergeGuestCartToUser(userId?: string): Promise<{
  success: boolean;
  mergedCount?: number;
  error?: string;
}> {
  let finalUserId = userId;
  if (!finalUserId) {
    const session = await auth();
    finalUserId = session?.user?.id;
  }

  if (!finalUserId || !mongoose.Types.ObjectId.isValid(finalUserId)) {
    return { success: false, error: "User ID missing or invalid" };
  }

  await dbConnect();
  const cookieStore = await cookies();
  const guestSessionId = cookieStore.get("cart_session_id")?.value;
  if (!guestSessionId) return { success: true, mergedCount: 0 };

  const [guestCart, userCart] = await Promise.all([
    Cart.findOne({ sessionId: guestSessionId }),
    Cart.findOne({ user: finalUserId }),
  ]);

  if (!guestCart || guestCart.items.length === 0) {
    try {
      cookieStore.delete("cart_session_id");
    } catch {}
    return { success: true, mergedCount: 0 };
  }

  const mergedCount = guestCart.items.length;

  if (!userCart) {
    guestCart.user = finalUserId;
    guestCart.sessionId = undefined;
    try {
      await guestCart.save();
    } catch (err) {
      console.error("Failed saving reassigned guest cart:", err);
      return { success: false, error: "Merge failed" };
    }
    try {
      cookieStore.delete("cart_session_id");
    } catch {}
    return { success: true, mergedCount };
  }

  for (const guestItem of guestCart.items) {
    const product = (await Product.findById(guestItem.product)
      .select("status stockQuantity packOptions")
      .lean()) as
      | {
          status?: string;
          stockQuantity?: number;
          packOptions?: Array<{ label: string; stockQuantity: number }>;
        }
      | null;

    if (!product || product.status !== "published") continue;

    const packStock = product.packOptions?.find(
      (p) => p.label === guestItem.packLabel
    )?.stockQuantity;
    const maxStock = Math.min(packStock ?? product.stockQuantity ?? 20, 20);
    if (maxStock <= 0) continue;

    const existingItemIndex = userCart.items.findIndex((item: ICartItem) =>
      itemMatches(item, {
        productId: guestItem.product.toString(),
        variantId: guestItem.variant?.toString(),
        color: guestItem.color,
        size: guestItem.size,
        optionHash: guestItem.optionHash,
      })
    );

    if (existingItemIndex > -1) {
      const newQty =
        userCart.items[existingItemIndex].itemQuantity + guestItem.itemQuantity;
      userCart.items[existingItemIndex].itemQuantity = Math.min(
        newQty,
        maxStock
      );
    } else {
      userCart.items.push({
        product: guestItem.product,
        variant: guestItem.variant,
        color: guestItem.color,
        size: guestItem.size,
        optionHash: guestItem.optionHash,
        packLabel: guestItem.packLabel,
        packWeightGrams: guestItem.packWeightGrams,
        prepSelections: guestItem.prepSelections,
        itemQuantity: Math.min(guestItem.itemQuantity, maxStock),
        addedAt: guestItem.addedAt || new Date(),
      });
    }
  }

  await userCart.save();
  await Cart.deleteOne({ _id: guestCart._id });
  try {
    cookieStore.delete("cart_session_id");
  } catch {}
  return { success: true, mergedCount };
}
