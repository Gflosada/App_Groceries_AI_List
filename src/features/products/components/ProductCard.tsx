import { Pressable, StyleSheet, View } from "react-native";
import { Check, Heart, ListPlus } from "lucide-react-native";

import { AppText } from "@/components/ui/AppText";
import { colors, radius, spacing } from "@/constants/theme";
import { ProductImage } from "@/features/products/components/ProductImage";
import type { Product } from "@/types/domain";

type ProductCardProps = {
  product: Product;
  isFavorite: boolean;
  isInList: boolean;
  onPress: () => void;
  onAddToList: () => void;
  onToggleFavorite: () => void;
};

export function ProductCard({
  product,
  isFavorite,
  isInList,
  onPress,
  onAddToList,
  onToggleFavorite
}: ProductCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View>
        <ProductImage imageUrl={product.imageUrl} label={product.name} style={styles.image} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? "Remove from favorites" : "Save to favorites"}
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavorite();
          }}
          style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}
        >
          <Heart
            color={isFavorite ? colors.danger : colors.ink}
            fill={isFavorite ? colors.danger : "transparent"}
            size={18}
          />
        </Pressable>
      </View>
      <View style={styles.body}>
        <AppText weight="semibold" numberOfLines={2}>
          {product.name}
        </AppText>
        <AppText variant="caption" tone="muted">
          {[product.brand, product.unit].filter(Boolean).join(" · ") || "Catalog item"}
        </AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>
          {product.categoryLabel ?? product.categoryId}
        </AppText>
        <View style={styles.footer}>
          <View>
            {product.calories !== null ? (
              <AppText weight="bold">{product.calories} cal</AppText>
            ) : (
              <AppText variant="caption" tone="muted">
                Calories unavailable
              </AppText>
            )}
            {product.servingSize ? (
              <AppText variant="caption" tone="muted">
                {product.servingSize}
              </AppText>
            ) : null}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isInList
                ? `Remove ${product.name} from grocery list`
                : `Add ${product.name} to grocery list`
            }
            onPress={(event) => {
              event.stopPropagation();
              onAddToList();
            }}
            style={[styles.addButton, isInList && styles.addButtonActive]}
          >
            {isInList ? (
              <Check color={colors.surface} size={18} strokeWidth={3} />
            ) : (
              <ListPlus color={colors.surface} size={18} />
            )}
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.line
  },
  pressed: {
    opacity: 0.88
  },
  image: {
    width: "100%",
    aspectRatio: 1.05,
    backgroundColor: colors.surfaceMuted
  },
  favoriteButton: {
    position: "absolute",
    right: spacing.sm,
    top: spacing.sm,
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center"
  },
  favoriteButtonActive: {
    backgroundColor: colors.surface
  },
  body: {
    padding: spacing.md,
    gap: spacing.xs
  },
  footer: {
    marginTop: spacing.xs,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  addButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary
  },
  addButtonActive: {
    backgroundColor: colors.accent
  }
});
