import { useLocalSearchParams, router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { ArrowLeft, Heart } from "lucide-react-native";

import { EmptyState } from "@/components/feedback/EmptyState";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors, spacing } from "@/constants/theme";
import { ProductImage } from "@/features/products/components/ProductImage";
import { useProduct } from "@/hooks/use-products";
import { useProductActions } from "@/hooks/use-product-actions";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const productQuery = useProduct(id ?? "");
  const favoriteIds = useFavoritesStore((state) => state.productIds);
  const groceryLists = useGroceryListStore((state) => state.lists);
  const { addToList, toggleSaved } = useProductActions();
  const product = productQuery.data;

  if (productQuery.isError) {
    return (
      <Screen>
        <EmptyState
          title="Product unavailable"
          message="This grocery item could not be loaded."
          actionLabel="Go back"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  if (!product) {
    return (
      <Screen>
        <AppText tone="muted" style={styles.loading}>
          Loading product...
        </AppText>
      </Screen>
    );
  }

  const inAnyList = groceryLists.some((list) =>
    list.items.some((item) => item.productId === product.id)
  );

  return (
    <Screen scroll padded={false}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <ArrowLeft color={colors.ink} size={22} />
      </Pressable>
      <ProductImage imageUrl={product.imageUrl} label={product.name} style={styles.hero} />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleCopy}>
            <AppText variant="h1" weight="bold">
              {product.name}
            </AppText>
            <AppText tone="muted">
              {[product.categoryLabel, product.brand, product.unit].filter(Boolean).join(" · ") ||
                "Catalog item"}
            </AppText>
          </View>
          <Button variant="secondary" fullWidth={false} size="md" onPress={() => toggleSaved(product)}>
            {favoriteIds.includes(product.id) ? "Saved" : "Save"}
          </Button>
        </View>

        <View style={styles.nutritionCard}>
          <Metric
            value={product.calories !== null ? String(product.calories) : "N/A"}
            label={product.calories !== null ? "calories" : "Calories unavailable"}
          />
          <Metric
            value={product.proteinGrams !== null && product.proteinGrams !== undefined ? `${product.proteinGrams}g` : "N/A"}
            label={product.proteinGrams !== null && product.proteinGrams !== undefined ? "protein" : "Protein unavailable"}
          />
          <Metric
            value={product.servingSize ?? "N/A"}
            label={product.servingSize ? "serving" : "Serving unavailable"}
          />
        </View>

        {product.description ? <AppText>{product.description}</AppText> : null}

        {product.tags.length > 0 ? (
          <View style={styles.tags}>
            {product.tags.slice(0, 10).map((tag) => (
              <View key={tag} style={styles.tag}>
                <AppText variant="caption" weight="semibold">
                  {tag}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {product.nutrition && Object.keys(product.nutrition).length > 0 ? (
          <View style={styles.metadataCard}>
            <AppText weight="semibold">Nutrition details</AppText>
            {Object.entries(product.nutrition).slice(0, 8).map(([key, value]) => (
              <View key={key} style={styles.metadataRow}>
                <AppText variant="small" tone="muted">
                  {formatNutritionKey(key)}
                </AppText>
                <AppText variant="small" weight="medium">
                  {String(value)}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.favoriteHint}>
          <Heart color={colors.primary} size={18} />
          <AppText variant="small" tone="muted">
            Save staple items so weekly list building takes fewer taps.
          </AppText>
        </View>

        <Button onPress={() => addToList(product)}>
          {inAnyList ? "Remove from grocery list" : "Add to grocery list"}
        </Button>
        <Button variant="secondary" onPress={() => router.push("/lists/create")}>
          Create new list
        </Button>
      </View>
    </Screen>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.metric}>
      <AppText variant="h2" weight="bold" numberOfLines={1}>
        {value}
      </AppText>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
    </View>
  );
}

function formatNutritionKey(key: string) {
  return key.replace(/([A-Z])/g, " $1").replace(/[_-]+/g, " ").trim();
}

const styles = StyleSheet.create({
  loading: {
    marginTop: spacing.xxl,
    textAlign: "center"
  },
  backButton: {
    position: "absolute",
    zIndex: 3,
    left: spacing.lg,
    top: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface
  },
  hero: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: colors.surfaceMuted
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md
  },
  titleCopy: {
    flex: 1
  },
  nutritionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  metric: {
    flex: 1
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  tag: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.surfaceMuted
  },
  metadataCard: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  metadataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  favoriteHint: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    padding: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.surface
  }
});
