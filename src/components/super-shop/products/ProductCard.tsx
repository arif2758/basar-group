"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star, Loader2, Heart, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice, calculateDiscount } from "@/lib/priceUtils";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "sonner";
import QuantitySelector from "@/components/super-shop/products/QuantitySelector";
import {
  buildOptionHash,
  getDefaultPackOption,
  getDefaultPrepSelections,
} from "@/lib/readyToCookUtils";
import type { IProduct } from "@/types/product";
import type { ICartItem, IPopulatedCartItem } from "@/types/cart";
import { ICategory } from "@/types/category";
import { useMemo, useState } from "react";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: IProduct;
  priority?: boolean;
}) {
  const {
    cart,
    addToCart,
    updateQty,
    removeItem,
    isAdding,
    isUpdating,
    isRemoving,
  } = useCart();

  const { wishlistIds, toggleWishlist } = useWishlist();

  const defaultPack = useMemo(() => getDefaultPackOption(product), [product]);
  const defaultPrepSelections = useMemo(
    () => getDefaultPrepSelections(product.prepGroups),
    [product.prepGroups]
  );

  const regularPrice = defaultPack
    ? defaultPack.regularPrice
    : product.regularPrice;
  const salePrice = defaultPack ? defaultPack.salePrice : product.salePrice;
  const availableStock = defaultPack
    ? defaultPack.stockQuantity
    : product.stockQuantity;

  const discountPercentage = calculateDiscount(regularPrice, salePrice);
  const displayPrice =
    salePrice && salePrice > 0 && salePrice < regularPrice
      ? salePrice
      : regularPrice;

  const optionHash = useMemo(
    () =>
      buildOptionHash({
        packLabel: defaultPack?.label,
        prepSelections: defaultPrepSelections,
      }),
    [defaultPack?.label, defaultPrepSelections]
  );

  const isFish = product.productType === "ready_fish";
  const isVeg = product.productType === "ready_veg";
  const isCombo = product.productType === "combo_package";
  const isReady = isFish || isVeg || isCombo;

  const getCategorySlug = (): string => {
    const cat = product.category;
    if (typeof cat === "object" && cat !== null && "slug" in cat) {
      return (cat as ICategory).slug;
    }
    if (isFish) return "ready-to-cook-fish";
    if (isVeg) return "ready-to-cook-veg";
    if (isCombo) return "ready-to-cook-combos";
    return "uncategorized";
  };

  const productHref = `/super-shop/products/${getCategorySlug()}/${product.slug}`;

  // Cart Matcher Logic (matches default optionHash for ready-to-cook items)
  const cartItem = cart?.items?.find((item: ICartItem | IPopulatedCartItem) => {
    const itemProductId =
      typeof item.product === "object" &&
      item.product !== null &&
      "_id" in item.product
        ? String(item.product._id)
        : String(item.product);
    if (itemProductId !== String(product._id)) return false;
    if (isReady) {
      return (item.optionHash || "") === optionHash;
    }
    return true;
  });

  const isInCart = !!cartItem;
  const currentQty = cartItem?.itemQuantity || 0;
  const isActionPending = isAdding || isUpdating || isRemoving;
  const [showSuccess, setShowSuccess] = useState(false);

  const accentBtnClass = isFish
    ? "bg-sky-600 hover:bg-sky-700 text-white"
    : isVeg
      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
      : isCombo
        ? "bg-amber-600 hover:bg-amber-700 text-white"
        : "bg-[#1677ff] hover:bg-[#4096ff] active:bg-[#0958d9] text-white dark:bg-[#1668dc] dark:hover:bg-[#3c89e8]";

  const prepBadgeClass = isFish
    ? "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800"
    : isVeg
      ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800"
      : "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (availableStock === 0) return toast.error("স্টক নেই!");

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 1800);

    addToCart(
      {
        productId: String(product._id),
        quantity: 1,
        packLabel: defaultPack?.label,
        prepSelections: defaultPrepSelections,
      },
      {
        onSuccess: (data: { success?: boolean }) => {
          if (data?.success) {
            toast.success(`${product.title} কার্টে যোগ করা হয়েছে!`, {
              icon: <ShoppingCart className="size-4" />,
              duration: 1500,
            });
          }
        },
      }
    );
  };

  const handleIncrease = (e?: React.MouseEvent) => {
    e?.preventDefault();
    if (currentQty < availableStock) {
      updateQty({
        productId: String(product._id),
        quantity: currentQty + 1,
        optionHash: isReady ? optionHash : undefined,
      });
    } else {
      toast.error(`সর্বোচ্চ স্টক লিমিট ${availableStock} টি`);
    }
  };

  const handleDecrease = (e?: React.MouseEvent) => {
    e?.preventDefault();
    if (currentQty > 1) {
      updateQty({
        productId: String(product._id),
        quantity: currentQty - 1,
        optionHash: isReady ? optionHash : undefined,
      });
    } else {
      removeItem(
        {
          productId: String(product._id),
          optionHash: isReady ? optionHash : undefined,
        },
        {
          onSuccess: () => toast.info("কার্ট থেকে রিমুভ করা হয়েছে"),
        }
      );
    }
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#1f1f1f] border border-slate-200 dark:border-[#303030] shadow-[0_1px_2px_0_rgba(0,0,0,0.03)] hover:border-slate-300 dark:hover:border-[#454545] hover:shadow-[0_6px_16px_0_rgba(0,0,0,0.07)] dark:hover:shadow-[0_6px_16px_0_rgba(0,0,0,0.4)] transition-all duration-200">
      {/* 1. Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-slate-50 dark:bg-[#141414]">
        <Link href={productHref} className="absolute inset-0 z-0 block">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute left-2.5 top-2.5 z-10 px-2 py-0.5 rounded-md bg-[#cf1322] text-white text-[10px] font-bold tracking-tight shadow-xs">
            -{discountPercentage}%
          </div>
        )}

        {/* Single Minimal Prep Micro-Badge */}
        {product.prepBadge && (
          <div
            className={cn(
              "absolute left-2.5 bottom-2.5 z-10 px-2 py-0.5 rounded-md border text-[10px] font-bold shadow-xs",
              prepBadgeClass
            )}
          >
            {product.prepBadge}
          </div>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist({ productId: String(product._id) });
          }}
          className={cn(
            "absolute right-2.5 top-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-white/95 dark:bg-[#1f1f1f]/95 border border-slate-200 dark:border-[#303030] transition-all duration-200 shadow-xs active:scale-90 hover:border-[#ff4d4f] cursor-pointer",
            wishlistIds.includes(String(product._id))
              ? "text-[#ff4d4f] border-[#ffccc7] dark:border-[#5b2123] bg-[#fff2f0] dark:bg-[#2c1618]"
              : "text-slate-600 dark:text-slate-300 hover:text-[#ff4d4f]"
          )}
          aria-label="Wishlist"
        >
          <Heart
            className={cn(
              "size-4 transition-all duration-200",
              wishlistIds.includes(String(product._id)) && "fill-[#ff4d4f]"
            )}
          />
        </button>

        {/* Out of Stock Overlay */}
        {availableStock === 0 && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/80 dark:bg-[#141414]/80">
            <span className="px-3 py-1 text-xs font-bold rounded bg-[#fff2f0] dark:bg-[#2c1618] text-[#cf1322] dark:text-[#ff7875] border border-[#ffccc7] dark:border-[#5b2123] shadow-sm">
              স্টক শেষ
            </span>
          </div>
        )}
      </div>

      {/* 2. Content Container */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="mb-3 flex flex-1 flex-col">
          <div className="mb-1 flex items-start justify-between gap-2">
            <Link href={productHref} className="flex-1 min-w-0">
              <h3 className="line-clamp-1 text-sm sm:text-[15px] font-bold leading-snug text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {product.title}
              </h3>
            </Link>

            {product.ratings?.average ? (
              <div className="mt-0.5 flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <Star className="size-3 fill-[#faad14] text-[#faad14]" />
                <span>{product.ratings.average}</span>
              </div>
            ) : null}
          </div>

          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 line-clamp-1">
            {defaultPack?.label || product.unitLabel || product.shortDesc}
          </p>
        </div>

        {/* Price & One-Click Add */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-[#2c2c2c]">
          <div className="flex flex-col">
            <span
              className={cn(
                "text-base sm:text-lg font-black leading-none tabular-nums",
                discountPercentage > 0
                  ? "text-[#cf1322] dark:text-[#ff7875]"
                  : "text-slate-900 dark:text-white"
              )}
            >
              {formatPrice(displayPrice)}
            </span>

            {discountPercentage > 0 && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500 line-through mt-0.5 tabular-nums">
                {formatPrice(regularPrice)}
              </span>
            )}
          </div>

          <div className="relative z-10 flex min-w-24 shrink-0 justify-end">
            {!isInCart ? (
              <button
                onClick={handleAddToCart}
                disabled={availableStock === 0 || isActionPending}
                className={cn(
                  "flex h-9 items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold transition-all active:scale-95 disabled:opacity-50 cursor-pointer shadow-xs",
                  showSuccess ? "bg-[#52c41a] text-white" : accentBtnClass
                )}
              >
                {showSuccess ? (
                  <Check className="size-3.5 shrink-0" />
                ) : isActionPending ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <ShoppingCart className="size-3.5 shrink-0" />
                )}
                <span>{showSuccess ? "যোগ হয়েছে" : "যোগ করুন"}</span>
              </button>
            ) : (
              <QuantitySelector
                quantity={currentQty}
                setQuantity={(val: number) => {
                  if (val > currentQty) handleIncrease();
                  else handleDecrease();
                }}
                min={1}
                max={availableStock}
                variant="compact"
                className="w-24"
              />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
