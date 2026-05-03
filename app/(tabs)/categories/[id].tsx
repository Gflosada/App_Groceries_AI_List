import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/features/products/components/ProductCard";
import { useCategories, useProducts } from "@/hooks/use-products";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useProductActions } from "@/hooks/use-product-actions";
import { spacing } from "@/constants/theme";

export default function CategoryProductsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [limit, setLimit] = useState(40);
  const categories = useCategories();
  const products = useProducts({ categoryId: id, limit });
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const groceryLists = useGroceryListStore((state) => state.lists);
  const { addToList, toggleSaved } = useProductActions();
  const isProductInList = (productId: string) =>
    groceryLists.some((list) => list.items.some((item) => item.productId === productId));
  const categoryName = categories.data?.find((category) => category.id === id)?.name ?? "Products";

  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        {categoryName}
      </AppText>
      {products.isLoading ? (
        <View style={styles.grid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} style={styles.productSkeleton} />
          ))}
        </View>
      ) : products.isError ? (
        <EmptyState title="Products are unavailable" message="Please try again." actionLabel="Retry" onAction={products.refetch} />
      ) : products.data?.length === 0 ? (
        <EmptyState title="No groceries found" message="This category does not have any items yet." />
      ) : (
        <>
          <View style={styles.grid}>
            {(products.data ?? []).map((product) => (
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
          {(products.data?.length ?? 0) >= limit ? (
            <Button
              variant="secondary"
              style={styles.loadMore}
              onPress={() => setLimit((value) => value + 40)}
            >
              Load more
            </Button>
          ) : null}
        </>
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
  },
  loadMore: {
    marginTop: spacing.lg
  }
});
