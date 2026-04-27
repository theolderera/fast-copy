import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  cart: any[];
  toggleCart: (product: any) => void;
  clearCart: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      toggleCart: (product) =>
        set((state) => {
          const exists = state.cart.find((p) => p.id === product.id);
          if (exists) {
            return {
              cart: state.cart.filter((p) => p.id !== product.id),
            };
          } else {
            return { cart: [...state.cart, { ...product, cartQuantity: 1 }] };
          }
        }),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-storage",
    },
  ),
);
