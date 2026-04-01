import { create } from "zustand";

export type CartState = {
  cartCount: number;
  setCartCount: (count: number) => void;
  incrementCart: () => void;
  decrementCart: () => void;
  resetCart: () => void;
};

export const useCartStore = create<CartState>()((set) => ({
  cartCount: 0,
  setCartCount: (count) => set({ cartCount: Math.max(0, count) }),
  incrementCart: () => set((state) => ({ cartCount: state.cartCount + 1 })),
  decrementCart: () =>
    set((state) => ({ cartCount: Math.max(0, state.cartCount - 1) })),
  resetCart: () => set({ cartCount: 0 }),
}));
