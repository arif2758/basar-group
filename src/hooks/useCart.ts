import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { addToCart, updateQty, removeFromCart } from "@/actions/cart";
import { toast } from "sonner";
import { ICart, ICartItem, IPopulatedCartItem } from "@/types/cart";
import type { IPrepSelection } from "@/types/product";
import { buildOptionHash } from "@/lib/readyToCookUtils";

export interface AddToCartInput {
  productId: string;
  quantity: number;
  color?: string;
  size?: string;
  packLabel?: string;
  prepSelections?: IPrepSelection[];
}

export interface UpdateCartQtyInput {
  productId: string;
  quantity: number;
  color?: string;
  size?: string;
  optionHash?: string;
}

export interface RemoveCartItemInput {
  productId: string;
  color?: string;
  size?: string;
  optionHash?: string;
}

function matchesItem(
  item: ICartItem | IPopulatedCartItem,
  productId: string,
  opts: { color?: string; size?: string; optionHash?: string }
): boolean {
  const id =
    typeof item.product === "object" && item.product !== null
      ? String(item.product._id)
      : String(item.product);
  if (id !== productId) return false;
  if (opts.optionHash !== undefined || item.optionHash !== undefined) {
    return (item.optionHash || "") === (opts.optionHash || "");
  }
  return (
    (item.color || "") === (opts.color || "") &&
    (item.size || "") === (opts.size || "")
  );
}

export function useCart() {
  const queryClient = useQueryClient();

  const { data: session } = useSession();
  const userId = session?.user?.id || "guest";

  // 1. Fetch Cart Count
  const { data: cartCount = 0, isLoading: isLoadingCount } = useQuery({
    queryKey: ["cart-count", userId],
    queryFn: async () => {
      const res = await fetch("/api/super-shop/cart/count");
      const data = await res.json();
      return data.count as number;
    },
    staleTime: 30 * 1000,
  });

  // 2. Fetch Full Cart Details
  const {
    data: cartData = {
      items: [],
      total: 0,
      totalWeightGrams: 0,
      hasPerishableItems: false,
    },
    isLoading: isLoadingCart,
    isFetching: isFetchingCart,
  } = useQuery({
    queryKey: ["cart-details", userId],
    queryFn: async () => {
      const res = await fetch("/api/super-shop/cart");
      return await res.json();
    },
    staleTime: 30 * 1000,
  });

  // 3. Add to Cart Mutation
  const addToCartMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
      color,
      size,
      packLabel,
      prepSelections,
    }: AddToCartInput) => {
      const formData = new FormData();
      formData.append("productId", productId);
      formData.append("itemQuantity", quantity.toString());
      if (color) formData.append("color", color);
      if (size) formData.append("size", size);
      if (packLabel) formData.append("packLabel", packLabel);
      if (prepSelections && prepSelections.length > 0) {
        formData.append("prepSelections", JSON.stringify(prepSelections));
      }
      return addToCart(formData);
    },
    onMutate: async (newItem) => {
      await queryClient.cancelQueries({ queryKey: ["cart-count", userId] });
      await queryClient.cancelQueries({ queryKey: ["cart-details", userId] });

      const previousCount = queryClient.getQueryData(["cart-count", userId]);
      const previousDetails = queryClient.getQueryData([
        "cart-details",
        userId,
      ]);

      const optionHash = buildOptionHash({
        color: newItem.color,
        size: newItem.size,
        packLabel: newItem.packLabel,
        prepSelections: newItem.prepSelections,
      });

      queryClient.setQueryData(["cart-count", userId], (old: number = 0) => {
        const cart = previousDetails as
          | { items?: (ICartItem | IPopulatedCartItem)[] }
          | undefined;
        const alreadyInCart = cart?.items?.some((item) =>
          matchesItem(item, newItem.productId, {
            color: newItem.color,
            size: newItem.size,
            optionHash,
          })
        );
        return alreadyInCart ? old : old + 1;
      });

      return { previousCount, previousDetails };
    },
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error || "কার্টে যোগ করা যায়নি");
      }
    },
    onError: (_err, _newItem, context) => {
      if (context) {
        queryClient.setQueryData(["cart-count", userId], context.previousCount);
        queryClient.setQueryData(
          ["cart-details", userId],
          context.previousDetails
        );
      }
      toast.error("কিছু ভুল হয়েছে, আবার চেষ্টা করুন");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-count", userId] });
      queryClient.invalidateQueries({ queryKey: ["cart-details", userId] });
    },
  });

  // 4. Update Qty Mutation
  const updateQtyMutation = useMutation({
    mutationFn: async ({
      productId,
      quantity,
      color,
      size,
      optionHash,
    }: UpdateCartQtyInput) => {
      const formData = new FormData();
      formData.append("productId", productId);
      formData.append("itemQuantity", quantity.toString());
      if (color) formData.append("color", color);
      if (size) formData.append("size", size);
      if (optionHash !== undefined) formData.append("optionHash", optionHash);
      return updateQty(formData);
    },
    onMutate: async (updatedItem) => {
      await queryClient.cancelQueries({ queryKey: ["cart-count", userId] });
      await queryClient.cancelQueries({ queryKey: ["cart-details", userId] });

      const previousCount = queryClient.getQueryData<number>([
        "cart-count",
        userId,
      ]);
      const previousDetails = queryClient.getQueryData<
        ICart & { items: (ICartItem | IPopulatedCartItem)[] }
      >(["cart-details", userId]);

      if (previousDetails?.items) {
        queryClient.setQueryData(["cart-details", userId], {
          ...previousDetails,
          items: previousDetails.items.map((i) =>
            matchesItem(i, updatedItem.productId, updatedItem)
              ? { ...i, itemQuantity: updatedItem.quantity }
              : i
          ),
        });
      }

      return { previousCount, previousDetails };
    },
    onError: (_err, _newItem, context) => {
      if (context) {
        queryClient.setQueryData(["cart-count", userId], context.previousCount);
        queryClient.setQueryData(
          ["cart-details", userId],
          context.previousDetails
        );
      }
      toast.error("কোয়ান্টিটি আপডেট করা যায়নি");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-count", userId] });
      queryClient.invalidateQueries({ queryKey: ["cart-details", userId] });
    },
  });

  // 5. Remove Item Mutation
  const removeItemMutation = useMutation({
    mutationFn: async ({
      productId,
      color,
      size,
      optionHash,
    }: RemoveCartItemInput) => {
      const formData = new FormData();
      formData.append("productId", productId);
      if (color) formData.append("color", color);
      if (size) formData.append("size", size);
      if (optionHash !== undefined) formData.append("optionHash", optionHash);
      return removeFromCart(formData);
    },
    onMutate: async (params) => {
      await queryClient.cancelQueries({ queryKey: ["cart-count", userId] });
      await queryClient.cancelQueries({ queryKey: ["cart-details", userId] });

      const previousCount = queryClient.getQueryData<number>([
        "cart-count",
        userId,
      ]);
      const previousDetails = queryClient.getQueryData<
        ICart & { items: (ICartItem | IPopulatedCartItem)[] }
      >(["cart-details", userId]);

      if (previousDetails?.items) {
        const itemToRemove = previousDetails.items.find((i) =>
          matchesItem(i, params.productId, params)
        );
        if (itemToRemove) {
          queryClient.setQueryData(["cart-details", userId], {
            ...previousDetails,
            items: previousDetails.items.filter(
              (i) => !matchesItem(i, params.productId, params)
            ),
          });
          queryClient.setQueryData(["cart-count", userId], (old: number = 0) =>
            Math.max(0, old - 1)
          );
        }
      }

      return { previousCount, previousDetails };
    },
    onSuccess: (data) => {
      if (data.success) {
        toast.success("আইটেম রিমুভ করা হয়েছে");
      }
    },
    onError: (_err, _newItem, context) => {
      if (context) {
        queryClient.setQueryData(["cart-count", userId], context.previousCount);
        queryClient.setQueryData(
          ["cart-details", userId],
          context.previousDetails
        );
      }
      toast.error("রিমুভ করা সম্ভব হয়নি");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart-count", userId] });
      queryClient.invalidateQueries({ queryKey: ["cart-details", userId] });
    },
  });

  return {
    cartCount,
    cart: cartData,
    isLoadingCount,
    isLoadingCart,
    isFetchingCart,
    addToCart: addToCartMutation.mutate,
    isAdding: addToCartMutation.isPending,
    updateQty: updateQtyMutation.mutate,
    isUpdating: updateQtyMutation.isPending,
    removeItem: removeItemMutation.mutate,
    isRemoving: removeItemMutation.isPending,
  };
}
