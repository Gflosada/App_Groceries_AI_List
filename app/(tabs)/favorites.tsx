import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { ProductCard } from "@/features/products/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useProductActions } from "@/hooks/use-product-actions";
import { spacing } from "@/constants/theme";

export default function FavoritesScreen() {
  const products = useProducts();
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const groceryLists = useGroceryListStore((state) => state.lists);
  const { addToList, toggleSaved } = useProductActions();
  const isProductInList = (productId: string) =>
    groceryLists.some((list) => list.items.some((item) => item.productId === productId));
  const favorites = (products.data ?? []).filter((product) => favoriteIds.includes(product.id));

  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        Saved groceries
      </AppText>
      {products.isLoading ? (
        <View style={styles.grid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} style={styles.productSkeleton} />
          ))}
        </View>
      ) : products.isError ? (
        <EmptyState
          title="Saved groceries are unavailable"
          message="We could not refresh your catalog right now."
          actionLabel="Retry"
          onAction={() => products.refetch()}
        />
      ) : favorites.length === 0 ? (
        <EmptyState title="Nothing saved yet" message="Tap the heart on products you buy often." />
      ) : (
        <View style={styles.grid}>
          {favorites.map((product) => (
            <View key={product.id} style={styles.gridItem}>
              <ProductCard
                product={product}
                isFavorite={favoriteIds.includes(product.id)}
                isInList={isProductInList(product.id)}
                onPress={() => router.push({ pathname: "/products/[id]", params: { id: product.id } })}
                onAddToList={() => addToList(product)}
                onToggleFavorite={() => toggleSaved(product)}
              />
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginVertical: spacing.lg
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  gridItem: {
    width: "47.8%"
  },
  productSkeleton: {
    width: "47.8%",
    height: 230
  }
});
