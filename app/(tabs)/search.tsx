import { router, useLocalSearchParams } from "expo-router";
import { useDeferredValue, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { Skeleton } from "@/components/feedback/Skeleton";
import { Screen } from "@/components/layout/Screen";
import { TextField } from "@/components/ui/TextField";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ProductCard } from "@/features/products/components/ProductCard";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useCategories, useProducts } from "@/hooks/use-products";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useProductActions } from "@/hooks/use-product-actions";
import { spacing } from "@/constants/theme";
import { CategoryChip } from "@/features/products/components/CategoryChip";

function normalizeParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function SearchScreen() {
  const params = useLocalSearchParams<{ categoryId?: string; categoryName?: string }>();
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    () => normalizeParam(params.categoryId) ?? ""
  );
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(40);
  const deferredQuery = useDeferredValue(query);
  const debouncedQuery = useDebouncedValue(deferredQuery.trim(), 450);
  const categories = useCategories();
  const products = useProducts({
    ...(selectedCategoryId ? { categoryId: selectedCategoryId } : {}),
    query: debouncedQuery,
    limit
  });
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const groceryLists = useGroceryListStore((state) => state.lists);
  const { addToList, toggleSaved } = useProductActions();
  const isProductInList = (productId: string) =>
    groceryLists.some((list) => list.items.some((item) => item.productId === productId));
  const selectedCategoryName =
    categories.data?.find((category) => category.id === selectedCategoryId)?.name ??
    normalizeParam(params.categoryName);

  useEffect(() => {
    setSelectedCategoryId(normalizeParam(params.categoryId) ?? "");
    setLimit(40);
  }, [params.categoryId]);

  useEffect(() => {
    setLimit(40);
  }, [debouncedQuery, selectedCategoryId]);

  return (
    <Screen scroll>
      <View style={styles.search}>
        <TextField
          label="Search groceries"
          placeholder="Try bananas, milk, salmon..."
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <CategoryChip label="All" selected={!selectedCategoryId} onPress={() => setSelectedCategoryId("")} />
        {(categories.data ?? []).map((category) => (
          <CategoryChip
            key={category.id}
            label={category.name}
            selected={category.id === selectedCategoryId}
            onPress={() => setSelectedCategoryId(category.id)}
          />
        ))}
      </ScrollView>
      {products.isLoading && !products.data ? (
        <View style={styles.grid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} style={styles.productSkeleton} />
          ))}
        </View>
      ) : products.isError ? (
        <EmptyState
          title="Search is unavailable"
          message="Please check your connection and try again."
          actionLabel="Retry"
          onAction={() => products.refetch()}
        />
      ) : products.data?.length === 0 ? (
        <EmptyState
          title="No matching groceries"
          message={
            selectedCategoryName
              ? `Try another search in ${selectedCategoryName}, or pick a different category.`
              : "Try a different product, brand, or category."
          }
        />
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
  search: {
    paddingTop: spacing.lg,
    marginBottom: spacing.md
  },
  chips: {
    gap: spacing.sm,
    paddingBottom: spacing.lg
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
