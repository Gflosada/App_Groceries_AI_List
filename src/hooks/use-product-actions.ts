import { useCallback } from "react";

import { useAppNotification } from "@/components/feedback/AppNotification";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import type { Product } from "@/types/domain";

export function useProductActions() {
  const { showNotification } = useAppNotification();
  const addProductToList = useGroceryListStore((state) => state.addProductToList);
  const removeProductFromList = useGroceryListStore((state) => state.removeProductFromList);
  const isProductInList = useGroceryListStore((state) => state.isProductInList);
  const isFavorite = useFavoritesStore((state) => state.isFavorite);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const addToList = useCallback(
    (product: Product) => {
      const willAdd = !isProductInList(product.id);

      if (willAdd) {
        addProductToList(product);
      } else {
        removeProductFromList(product.id);
      }

      showNotification({
        kind: willAdd ? "list" : "removed",
        title: willAdd ? "Added to grocery list" : "Removed from grocery list",
        message: product.name
      });
    },
    [addProductToList, isProductInList, removeProductFromList, showNotification]
  );

  const toggleSaved = useCallback(
    (product: Product) => {
      const willSave = !isFavorite(product.id);
      toggleFavorite(product.id);
      showNotification({
        kind: willSave ? "saved" : "removed",
        title: willSave ? "Saved grocery" : "Removed from saved",
        message: product.name
      });
    },
    [isFavorite, showNotification, toggleFavorite]
  );

  return { addToList, toggleSaved };
}
