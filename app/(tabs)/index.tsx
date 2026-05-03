import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Sparkles } from "lucide-react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/feedback/Skeleton";
import { colors, spacing } from "@/constants/theme";
import { useCategories, useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/features/products/components/ProductCard";
import { CategoryChip } from "@/features/products/components/CategoryChip";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useProductActions } from "@/hooks/use-product-actions";

const HIDDEN_HOME_PRODUCT_IDS = new Set(["artisan-sourdough"]);
const HOME_PRODUCT_PAGE_SIZE = 24;

export default function HomeScreen() {
  const [limit, setLimit] = useState(HOME_PRODUCT_PAGE_SIZE);
  const categoriesQuery = useCategories();
  const productsQuery = useProducts({ limit });
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const groceryLists = useGroceryListStore((state) => state.lists);
  const { addToList, toggleSaved } = useProductActions();
  const isProductInList = (productId: string) =>
    groceryLists.some((list) => list.items.some((item) => item.productId === productId));
  const visibleProducts = (productsQuery.data ?? []).filter(
    (product) => !HIDDEN_HOME_PRODUCT_IDS.has(product.id)
  );

  return (
    <Screen scroll>
      <View style={styles.header}>
        <View>
          <AppText variant="h1" weight="bold">
            Fresh groceries
          </AppText>
          <AppText tone="muted">Delivered today, planned for the week.</AppText>
        </View>
      </View>

      <View style={styles.mealCard}>
        <View style={styles.mealIcon}>
          <Sparkles color={colors.surface} size={22} />
        </View>
        <View style={styles.mealCopy}>
          <AppText weight="semibold">AI Meal Planning</AppText>
          <AppText variant="small" tone="muted">
            Build a plan and turn ingredients into a grocery list.
          </AppText>
        </View>
        <Button fullWidth={false} size="md" onPress={() => router.push("/meal-planner")}>
          Plan
        </Button>
      </View>

      <View style={styles.sectionHeader}>
        <AppText variant="h2" weight="semibold">
          Categories
        </AppText>
        <Button variant="ghost" fullWidth={false} size="md" onPress={() => router.push("/(tabs)/categories/index")}>
          View all
        </Button>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {(categoriesQuery.data ?? []).map((category) => (
          <CategoryChip
            key={category.id}
            label={category.name}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/search",
                params: { categoryId: category.id, categoryName: category.name }
              })
            }
          />
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <AppText variant="h2" weight="semibold">
          Popular picks
        </AppText>
      </View>

      {productsQuery.isLoading ? (
        <View style={styles.grid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} style={styles.productSkeleton} />
          ))}
        </View>
      ) : productsQuery.isError ? (
        <EmptyState
          title="Could not load products"
          message="Check your connection and try again."
          actionLabel="Retry"
          onAction={() => productsQuery.refetch()}
        />
      ) : visibleProducts.length === 0 ? (
        <EmptyState
          title="No products available"
          message="Try again in a moment or review your catalog provider configuration."
          actionLabel="Refresh"
          onAction={() => productsQuery.refetch()}
        />
      ) : (
        <>
          <View style={styles.grid}>
            {visibleProducts.map((product) => (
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
          {visibleProducts.length >= limit ? (
            <Button
              variant="secondary"
              style={styles.loadMore}
              onPress={() => setLimit((value) => value + HOME_PRODUCT_PAGE_SIZE)}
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
  header: {
    paddingTop: spacing.md,
    marginBottom: spacing.lg
  },
  mealCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.xl
  },
  mealIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary
  },
  mealCopy: {
    flex: 1
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
