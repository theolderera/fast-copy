import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  wishlist: any[];
  toggleWishlist: (product: any) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      wishlist: [],
      toggleWishlist: (product) =>
        set((state) => {
          const exists = state.wishlist.find((p) => p.id === product.id);
          if (exists) {
            return {
              wishlist: state.wishlist.filter((p) => p.id !== product.id),
            };
          } else {
            return { wishlist: [...state.wishlist, product] };
          }
        }),
    }),
    {
      name: "wishlist-storage",
    },
  ),
);
