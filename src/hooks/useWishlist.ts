import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toggleWishlist } from "@/actions/wishlist";
import { buildLoginHref } from "@/lib/authRedirect";
import { toast } from "sonner";

export const PENDING_WISHLIST_KEY = "pending_wishlist_product";

export function useWishlist() {
  const queryClient = useQueryClient();
  const router = useRouter();

  // Fetch Wishlist Items
  const { data: wishlistIds = [], isLoading } = useQuery({
    queryKey: ["wishlist-items"],
    queryFn: async () => {
      const res = await fetch("/api/super-shop/user/wishlist", {
        cache: "no-store",
      });
      if (!res.ok) return [];
      return (await res.json()) as string[];
    },
  });

  // Toggle Mutation
  const toggleMutation = useMutation({
    mutationFn: async ({ productId }: { productId: string }) => {
      return toggleWishlist(productId);
    },
    onMutate: async ({ productId }) => {
      await queryClient.cancelQueries({ queryKey: ["wishlist-items"] });
      const previousWishlist =
        queryClient.getQueryData<string[]>(["wishlist-items"]) || [];

      const isCurrentlyWished = previousWishlist.includes(productId);
      queryClient.setQueryData<string[]>(["wishlist-items"], (old = []) =>
        isCurrentlyWished
          ? old.filter((id) => id !== productId)
          : [...old, productId]
      );

      return { previousWishlist };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(["wishlist-items"], context.previousWishlist);
      }
      toast.error("উইশলিস্ট আপডেট করা যায়নি");
    },
    onSuccess: (data, variables) => {
      if (data.error) {
        if (data.notLoggedIn) {
          const currentUrl =
            typeof window !== "undefined"
              ? `${window.location.pathname}${window.location.search}`
              : "/super-shop";
          try {
            sessionStorage.setItem(PENDING_WISHLIST_KEY, variables.productId);
          } catch {}

          toast.error("উইশলিস্টে যোগ করতে লগিন করুন", {
            duration: 4500,
            action: {
              label: "লগিন করুন",
              onClick: () => router.push(buildLoginHref(currentUrl)),
            },
          });
        } else {
          toast.error(data.error);
        }
        queryClient.invalidateQueries({ queryKey: ["wishlist-items"] });
      } else {
        toast.success(
          data.isAdded
            ? "উইশলিস্টে যোগ করা হয়েছে!"
            : "উইশলিস্ট থেকে সরানো হয়েছে!",
          { duration: 1500 }
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist-items"] });
    },
  });

  return {
    wishlistIds,
    isLoading,
    toggleWishlist: toggleMutation.mutate,
    isToggling: toggleMutation.isPending,
  };
}
