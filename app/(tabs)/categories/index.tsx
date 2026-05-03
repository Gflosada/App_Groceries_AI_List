import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { ChevronRight } from "lucide-react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { EmptyState } from "@/components/feedback/EmptyState";
import { colors, spacing } from "@/constants/theme";
import { useCategories } from "@/hooks/use-products";

export default function CategoriesScreen() {
  const { data = [], isLoading, isError, refetch } = useCategories();

  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        Categories
      </AppText>
      {isLoading ? (
        <AppText tone="muted">Loading categories...</AppText>
      ) : isError ? (
        <EmptyState title="Categories are unavailable" message="Please try again." actionLabel="Retry" onAction={refetch} />
      ) : (
        <View style={styles.list}>
          {data.map((category) => (
            <Pressable
              key={category.id}
              style={styles.row}
              onPress={() => router.push({ pathname: "/(tabs)/categories/[id]", params: { id: category.id } })}
            >
              <View>
                <AppText weight="semibold">{category.name}</AppText>
                <AppText variant="small" tone="muted">
                  Shop {category.name.toLowerCase()}
                </AppText>
              </View>
              <ChevronRight color={colors.muted} size={20} />
            </Pressable>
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
  list: {
    gap: spacing.md
  },
  row: {
    minHeight: 72,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  }
});
