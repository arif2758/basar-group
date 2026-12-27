"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Heart, ShoppingCart } from "lucide-react";
import { mergeGuestCartToUser } from "@/actions/cart";
import { toggleWishlist } from "@/actions/wishlist";
import { PENDING_WISHLIST_KEY } from "@/hooks/useWishlist";

/**
 * Client-side idempotent sync after login:
 * 1) Ensures guest cart is merged and refreshes React Query cart cache.
 * 2) Completes any pending wishlist click saved before redirecting to /login.
 */
export function CartMergeSync() {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();
  const lastMergedUserRef = useRef<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated") {
      if (status === "unauthenticated") {
        lastMergedUserRef.current = null;
      }
      return;
    }

    const userId = session?.user?.id;
    if (!userId || userId === "0" || lastMergedUserRef.current === userId) {
      return;
    }

    lastMergedUserRef.current = userId;

    let cancelled = false;
    (async () => {
      try {
        // 1. Merge guest cart if any
        const res = await mergeGuestCartToUser(userId);
        if (cancelled) return;

        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["cart-count"] }),
          queryClient.invalidateQueries({ queryKey: ["cart-details"] }),
          queryClient.invalidateQueries({ queryKey: ["wishlist-items"] }),
        ]);

        if (res?.success && res.mergedCount && res.mergedCount > 0) {
          toast.success(
            `আপনার আগের কার্টের ${res.mergedCount}টি পণ্য অ্যাকাউন্টে যোগ করা হয়েছে!`,
            {
              icon: <ShoppingCart className="size-4" />,
              duration: 3000,
            }
          );
        }

        // 2. Auto-complete pending wishlist item saved before login redirect
        let pendingProductId: string | null = null;
        try {
          pendingProductId = sessionStorage.getItem(PENDING_WISHLIST_KEY);
          if (pendingProductId) {
            sessionStorage.removeItem(PENDING_WISHLIST_KEY);
          }
        } catch {}

        if (pendingProductId) {
          const wishRes = await toggleWishlist(pendingProductId);
          if (cancelled) return;
          await queryClient.invalidateQueries({ queryKey: ["wishlist-items"] });
          if (!wishRes.error && wishRes.isAdded) {
            toast.success("পণ্যটি আপনার উইশলিস্টে যোগ করা হয়েছে!", {
              icon: <Heart className="size-4 fill-[#ff4d4f] text-[#ff4d4f]" />,
              duration: 2500,
            });
          }
        }
      } catch (err) {
        console.error("CartMergeSync failed:", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [status, session?.user?.id, queryClient]);

  return null;
}
