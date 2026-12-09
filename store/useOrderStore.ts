"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem } from "./useCartStore";

export type Fulfillment = "Delivery" | "Pickup" | "Dine-in";
export type PaymentMethod = "Card" | "Bank transfer" | "Pay on delivery";

export interface OrderDetails {
  reference: string;
  placedAt: string;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  fulfillment: Fulfillment;
  address: { street: string; landmark: string; area: string; city: string; instructions: string };
  payment: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

interface OrderStore {
  order: OrderDetails | null;
  setOrder: (order: OrderDetails) => void;
  clearOrder: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      order: null,
      setOrder: (order) => set({ order }),
      clearOrder: () => set({ order: null }),
    }),
    {
      name: "pepper-crumb-order",
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
    },
  ),
);
