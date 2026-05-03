import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { localStateStorage } from "@/lib/local-storage";

type FavoritesState = {
  productIds: string[];
  toggleFavorite: (productId: string) => void;
  clearFavorites: () => void;
  isFavorite: (productId: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggleFavorite: (productId) =>
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId]
        })),
      clearFavorites: () => set({ productIds: [] }),
      isFavorite: (productId) => get().productIds.includes(productId)
    }),
    {
      name: "grocery-favorites",
      storage: createJSONStorage(() => localStateStorage),
      partialize: (state) => ({ productIds: state.productIds })
    }
  )
);
