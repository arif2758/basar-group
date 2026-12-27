"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Zap,
  Check,
  Clock,
  ShieldCheck,
  Sparkles,
  Scale,
  Package,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import QuantitySelector from "@/components/super-shop/products/QuantitySelector";
import { WhatsAppOrderButton } from "@/components/super-shop/product/WhatsAppOrderButton";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/priceUtils";
import {
  buildOptionHash,
  getDefaultPackOption,
  getDefaultPrepSelections,
} from "@/lib/readyToCookUtils";
import { cn } from "@/lib/utils";
import type { IPrepGroup, IPrepSelection, IProduct } from "@/types/product";
import type { ICartItem, IPopulatedCartItem } from "@/types/cart";

interface PrepCustomizerProps {
  product: IProduct;
}

const ACCENT_STYLES = {
  ready_fish: {
    pillActive:
      "bg-sky-50 text-sky-700 border-sky-600 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-500",
    pillHover:
      "hover:border-sky-300 dark:hover:border-sky-700 hover:text-sky-700 dark:hover:text-sky-300",
    cta: "bg-sky-600 hover:bg-sky-700 text-white",
    softBox:
      "bg-sky-50/70 border-sky-200 text-sky-800 dark:bg-sky-950/30 dark:border-sky-900 dark:text-sky-300",
    priceText: "text-sky-700 dark:text-sky-400",
  },
  ready_veg: {
    pillActive:
      "bg-emerald-50 text-emerald-700 border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-500",
    pillHover:
      "hover:border-emerald-300 dark:hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-300",
    cta: "bg-emerald-600 hover:bg-emerald-700 text-white",
    softBox:
      "bg-emerald-50/70 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-300",
    priceText: "text-emerald-700 dark:text-emerald-400",
  },
  combo_package: {
    pillActive:
      "bg-amber-50 text-amber-800 border-amber-600 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-500",
    pillHover:
      "hover:border-amber-300 dark:hover:border-amber-700 hover:text-amber-700 dark:hover:text-amber-300",
    cta: "bg-amber-600 hover:bg-amber-700 text-white",
    softBox:
      "bg-amber-50/70 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-300",
    priceText: "text-amber-700 dark:text-amber-400",
  },
} as const;

export function PrepCustomizer({ product }: PrepCustomizerProps) {
  const router = useRouter();
  const {
    cart,
    addToCart,
    updateQty,
    removeItem,
    isAdding,
    isUpdating,
    isRemoving,
    isLoadingCart,
  } = useCart();

  const productType =
    product.productType === "ready_veg" ||
    product.productType === "combo_package"
      ? product.productType
      : "ready_fish";
  const accent = ACCENT_STYLES[productType];

  const defaultPack = useMemo(() => getDefaultPackOption(product), [product]);
  const [selectedPackLabel, setSelectedPackLabel] = useState<string>(
    defaultPack?.label || ""
  );

  const [prepSelections, setPrepSelections] = useState<IPrepSelection[]>(() =>
    getDefaultPrepSelections(product.prepGroups)
  );
  const [localQty, setLocalQty] = useState(1);

  const activePack = useMemo(() => {
    if (!product.packOptions || product.packOptions.length === 0) return null;
    return (
      product.packOptions.find((p) => p.label === selectedPackLabel) ||
      product.packOptions[0]
    );
  }, [product.packOptions, selectedPackLabel]);

  const stock = activePack ? activePack.stockQuantity : product.stockQuantity;
  const regularPrice = activePack
    ? activePack.regularPrice
    : product.regularPrice;
  const salePrice = activePack ? activePack.salePrice : product.salePrice;
  const baseUnitPrice =
    salePrice && salePrice > 0 && salePrice < regularPrice
      ? salePrice
      : regularPrice;

  const extraPrice = useMemo(
    () => prepSelections.reduce((sum, s) => sum + (s.extraPrice || 0), 0),
    [prepSelections]
  );
  const unitPrice = Math.round(baseUnitPrice + extraPrice);

  const optionHash = useMemo(
    () =>
      buildOptionHash({
        packLabel: activePack?.label,
        prepSelections,
      }),
    [activePack?.label, prepSelections]
  );

  const cartItem = useMemo(() => {
    return cart?.items?.find((item: ICartItem | IPopulatedCartItem) => {
      const id =
        typeof item.product === "object" && item.product !== null
          ? String(item.product._id)
          : String(item.product);
      return (
        id === String(product._id) &&
        (item.optionHash || "") === optionHash
      );
    });
  }, [cart?.items, product._id, optionHash]);

  const isInCart = !!cartItem;
  const displayQty = isInCart ? cartItem.itemQuantity : localQty;
  const totalPrice = unitPrice * displayQty;
  const isDisabled =
    isAdding || isUpdating || isRemoving || isLoadingCart || stock <= 0;

  const toggleOption = (
    group: IPrepGroup,
    optionLabel: string,
    optionExtra: number = 0
  ) => {
    setPrepSelections((prev) => {
      const alreadySelected = prev.some(
        (s) => s.groupKey === group.key && s.value === optionLabel
      );

      if (group.multiSelect) {
        if (alreadySelected) {
          return prev.filter(
            (s) => !(s.groupKey === group.key && s.value === optionLabel)
          );
        }
        return [
          ...prev,
          {
            groupKey: group.key,
            groupLabel: group.label,
            value: optionLabel,
            extraPrice: optionExtra,
          },
        ];
      }

      // Single select
      const withoutGroup = prev.filter((s) => s.groupKey !== group.key);
      if (alreadySelected && !group.required) {
        return withoutGroup;
      }
      return [
        ...withoutGroup,
        {
          groupKey: group.key,
          groupLabel: group.label,
          value: optionLabel,
          extraPrice: optionExtra,
        },
      ];
    });
  };

  const handleQtyChange = (newQty: number) => {
    if (isInCart) {
      if (newQty <= 0) {
        removeItem({ productId: String(product._id), optionHash });
      } else {
        updateQty({
          productId: String(product._id),
          quantity: newQty,
          optionHash,
        });
      }
    } else {
      setLocalQty(Math.max(1, newQty));
    }
  };

  const handleAddToCart = () => {
    if (isInCart) {
      toast.info("এই প্যাক ও কাটিং ইতিমধ্যে কার্টে আছে।", {
        action: {
          label: "কার্ট দেখুন",
          onClick: () => router.push("/super-shop/cart"),
        },
      });
      return;
    }

    addToCart(
      {
        productId: String(product._id),
        quantity: localQty,
        packLabel: activePack?.label,
        prepSelections,
      },
      {
        onSuccess: (data: { success?: boolean }) => {
          if (data?.success) {
            toast.success(`${product.title} কার্টে যোগ হয়েছে!`, {
              icon: <ShoppingCart className="size-4" />,
              duration: 1800,
              action: {
                label: "চেকআউট",
                onClick: () => router.push("/super-shop/checkout"),
              },
            });
          }
        },
      }
    );
  };

  const handleBuyNow = () => {
    if (isInCart) {
      router.push("/super-shop/checkout");
      return;
    }

    addToCart(
      {
        productId: String(product._id),
        quantity: localQty,
        packLabel: activePack?.label,
        prepSelections,
      },
      {
        onSuccess: (data: { success?: boolean }) => {
          if (data?.success) {
            router.push("/super-shop/checkout");
          }
        },
      }
    );
  };

  return (
    <div className="space-y-5">
      {/* Live Price Block */}
      <div className="flex flex-wrap items-baseline gap-2.5 pb-4 border-b border-slate-200 dark:border-[#303030]">
        <span className={cn("text-2xl sm:text-3xl font-black", accent.priceText)}>
          {formatPrice(unitPrice)}
        </span>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          / {activePack?.label || product.unitLabel || "প্যাক"}
        </span>
        {salePrice && regularPrice > salePrice && (
          <>
            <span className="text-sm text-slate-400 line-through">
              {formatPrice(regularPrice + extraPrice)}
            </span>
            <span className="text-[11px] font-bold text-[#389e0d] dark:text-[#49aa19] bg-[#f6ffed] dark:bg-[#162312] border border-[#b7eb8f] dark:border-[#274916] px-2 py-0.5 rounded-full">
              বাঁচবে {formatPrice(regularPrice - salePrice)}
            </span>
          </>
        )}
      </div>

      {/* Pack Selector (Min 500g) */}
      {product.packOptions && product.packOptions.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Scale className="size-3.5" />
              প্যাক সাইজ (ন্যূনতম ৫০০ গ্রাম)
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {product.packOptions.map((pack) => {
              const isSelected = activePack?.label === pack.label;
              const pPrice =
                pack.salePrice && pack.salePrice < pack.regularPrice
                  ? pack.salePrice
                  : pack.regularPrice;
              return (
                <button
                  key={pack.label}
                  type="button"
                  onClick={() => setSelectedPackLabel(pack.label)}
                  disabled={pack.stockQuantity <= 0}
                  className={cn(
                    "relative flex flex-col items-start p-3 rounded-xl border text-left transition-all cursor-pointer",
                    isSelected
                      ? cn("border-2 shadow-xs", accent.pillActive)
                      : cn(
                          "bg-white dark:bg-[#1f1f1f] border-slate-200 dark:border-[#303030] text-slate-800 dark:text-slate-200",
                          accent.pillHover
                        ),
                    pack.stockQuantity <= 0 && "opacity-45 cursor-not-allowed"
                  )}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 size-4 rounded-full bg-current/15 flex items-center justify-center">
                      <Check className="size-2.5 stroke-[3]" />
                    </span>
                  )}
                  <span className="text-xs font-bold leading-tight">
                    {pack.label}
                  </span>
                  <span className="text-xs font-black mt-1 opacity-90">
                    {formatPrice(pPrice)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Combo Contents Checklist */}
      {product.comboItems && product.comboItems.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-[#303030] bg-slate-50/70 dark:bg-[#181818] p-4 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
            <Package className="size-3.5" />
            এই কম্বো প্যাকে যা যা থাকছে
          </p>
          <ul className="space-y-1.5">
            {product.comboItems.map((ci, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between text-xs sm:text-sm text-slate-800 dark:text-slate-200"
              >
                <span className="flex items-center gap-2">
                  <span className="size-4 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="size-2.5 stroke-[3]" />
                  </span>
                  {ci.name}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {ci.defaultQty}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Prep / Cutting Groups (One-tap Pill Buttons) */}
      {product.prepGroups && product.prepGroups.length > 0 && (
        <div className="space-y-4">
          {product.prepGroups.map((group) => (
            <div key={group.key} className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {group.label}
                  {group.required && (
                    <span className="text-rose-500 ml-1">*</span>
                  )}
                </p>
                {group.multiSelect && (
                  <span className="text-[10px] text-slate-400">
                    একাধিক সিলেক্ট করা যাবে
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.options.map((opt) => {
                  const isSelected = prepSelections.some(
                    (s) => s.groupKey === group.key && s.value === opt.label
                  );
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        toggleOption(group, opt.label, opt.extraPrice || 0)
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer active:scale-95",
                        isSelected
                          ? cn("border shadow-xs", accent.pillActive)
                          : cn(
                              "bg-white dark:bg-[#1f1f1f] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#303030]",
                              accent.pillHover
                            )
                      )}
                    >
                      {isSelected && <Check className="size-3 stroke-[3]" />}
                      <span>{opt.label}</span>
                      {opt.extraPrice && opt.extraPrice > 0 ? (
                        <span className="text-[10px] font-bold opacity-80">
                          +{formatPrice(opt.extraPrice)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Net Weight Transparency Note */}
      {product.freshnessMeta?.netWeightNote && (
        <div
          className={cn(
            "flex items-start gap-2.5 p-3 rounded-xl border text-xs leading-relaxed",
            accent.softBox
          )}
        >
          <Sparkles className="size-4 shrink-0 mt-0.5" />
          <p>{product.freshnessMeta.netWeightNote}</p>
        </div>
      )}

      {/* Quantity & Stock */}
      <div className="flex items-center justify-between gap-4 pt-1">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            প্যাক সংখ্যা
          </p>
          <QuantitySelector
            quantity={displayQty}
            setQuantity={handleQtyChange}
            min={isInCart ? 0 : 1}
            max={Math.min(stock || 1, 20)}
            className="h-11"
          />
        </div>
        <div className="text-right">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            মোট মূল্য
          </p>
          <p className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
            {formatPrice(totalPrice)}
          </p>
          <p className="text-[10px] font-semibold mt-0.5">
            {stock > 0 ? (
              <span className="text-emerald-600 dark:text-emerald-400">
                ● স্টক আছে ({stock} প্যাক)
              </span>
            ) : (
              <span className="text-rose-500">● স্টক শেষ</span>
            )}
          </p>
        </div>
      </div>

      {/* Desktop Action Buttons */}
      <div className="hidden md:grid grid-cols-2 gap-3 pt-1">
        <Button
          onClick={handleAddToCart}
          disabled={isDisabled}
          className={cn(
            "h-12 rounded-xl text-sm font-bold gap-2 border cursor-pointer transition-all active:scale-[0.98]",
            isInCart
              ? "bg-slate-100 text-slate-500 border-slate-200 dark:bg-[#262626] dark:text-slate-400 dark:border-[#303030]"
              : "bg-white dark:bg-[#1f1f1f] text-slate-900 dark:text-white border-slate-300 dark:border-[#404040] hover:bg-slate-50 dark:hover:bg-[#262626]"
          )}
        >
          {isInCart ? (
            <>
              <Check className="size-4" />
              কার্টে যোগ আছে
            </>
          ) : (
            <>
              <ShoppingCart className="size-4" />
              কার্টে যোগ করুন
            </>
          )}
        </Button>

        <Button
          onClick={handleBuyNow}
          disabled={isDisabled}
          className={cn(
            "h-12 rounded-xl text-sm font-bold gap-2 cursor-pointer transition-all active:scale-[0.98] shadow-sm",
            accent.cta
          )}
        >
          <Zap className="size-4 fill-yellow-300 text-yellow-300" />
          {isInCart ? "চেকআউট করুন" : "এখনই অর্ডার করুন"}
        </Button>
      </div>

      {/* WhatsApp Quick Order */}
      <WhatsAppOrderButton
        product={product}
        quantity={displayQty}
        color={activePack?.label}
        size={prepSelections.map((p) => p.value).join(", ")}
      />

      {/* Same-Day Trust Micro Strip */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-[#303030]">
        <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
          <Clock className="size-4 text-sky-600 dark:text-sky-400 mb-1" />
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
            সেম-ডে স্লট
          </span>
          <span className="text-[10px] text-slate-500">সকাল/দুপুর/সন্ধ্যা</span>
        </div>
        <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
          <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400 mb-1" />
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
            ১০০% ফ্রেশ
          </span>
          <span className="text-[10px] text-slate-500">কেমিক্যাল মুক্ত</span>
        </div>
        <div className="flex flex-col items-center text-center p-2.5 rounded-xl bg-slate-50 dark:bg-[#181818] border border-slate-100 dark:border-[#2a2a2a]">
          <Truck className="size-4 text-amber-600 dark:text-amber-400 mb-1" />
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
            ফ্রি ডেলিভারি
          </span>
          <span className="text-[10px] text-slate-500">৳১০০০+ অর্ডারে</span>
        </div>
      </div>

      {/* Mobile Sticky Bottom Order Bar (Adopted from FishPoint UX) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 dark:bg-[#1f1f1f]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#303030] p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-2.5">
          <QuantitySelector
            quantity={displayQty}
            setQuantity={handleQtyChange}
            min={isInCart ? 0 : 1}
            max={Math.min(stock || 1, 20)}
            variant="compact"
            className="h-10 shrink-0"
          />
          <Button
            onClick={handleBuyNow}
            disabled={isDisabled}
            className={cn(
              "flex-1 h-11 rounded-xl font-bold text-sm gap-1.5 shadow-sm",
              accent.cta
            )}
          >
            <span>{isInCart ? "চেকআউট" : "অর্ডার করুন"}</span>
            <span className="opacity-50">•</span>
            <span className="font-black tabular-nums">
              {formatPrice(totalPrice)}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
