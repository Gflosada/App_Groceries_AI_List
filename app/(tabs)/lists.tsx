import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { ChevronRight, Plus } from "lucide-react-native";
import { formatDistanceToNowStrict } from "date-fns";

import { EmptyState } from "@/components/feedback/EmptyState";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors, spacing } from "@/constants/theme";
import { useGroceryListStore } from "@/store/grocery-list-store";

export default function ListsScreen() {
  const lists = useGroceryListStore((state) => state.lists);

  return (
    <Screen scroll>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <AppText variant="h1" weight="bold">
            Grocery lists
          </AppText>
          <AppText tone="muted">Plan every shop with calories, progress, and custom items.</AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create grocery list"
          onPress={() => router.push("/lists/create")}
          style={styles.iconButton}
        >
          <Plus color={colors.surface} size={20} />
        </Pressable>
      </View>

      {lists.length === 0 ? (
        <EmptyState
          title="No lists yet"
          message="Create a list or generate one from the meal planner."
          actionLabel="Create list"
          onAction={() => router.push("/lists/create")}
        />
      ) : (
        <View style={styles.list}>
          {lists.map((list) => {
            const totalCalories = list.items.reduce(
              (sum, item) => sum + (item.calories ?? 0) * item.quantity,
              0
            );
            const completedCount = list.items.filter((item) => item.checked).length;
            const updatedLabel = formatDistanceToNowStrict(new Date(list.updatedAt), {
              addSuffix: true
            });

            return (
              <Pressable
                key={list.id}
                style={styles.card}
                onPress={() => router.push({ pathname: "/lists/[id]", params: { id: list.id } })}
              >
                <View style={styles.cardTop}>
                  <View style={styles.cardCopy}>
                    <AppText variant="h2" weight="semibold">
                      {list.name}
                    </AppText>
                    <AppText variant="small" tone="muted">
                      Updated {updatedLabel}
                    </AppText>
                  </View>
                  <ChevronRight color={colors.muted} size={20} />
                </View>
                <View style={styles.stats}>
                  <Stat label="Items" value={String(list.items.length)} />
                  <Stat label="Done" value={`${completedCount}/${list.items.length}`} />
                  <Stat label="Calories" value={totalCalories > 0 ? String(totalCalories) : "N/A"} />
                </View>
              </Pressable>
            );
          })}
        </View>
      )}

      <Button variant="secondary" onPress={() => router.push("/meal-planner")}>
        Create list from meal plan
      </Button>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <AppText weight="bold">{value}</AppText>
      <AppText variant="caption" tone="muted">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.lg
  },
  headerCopy: {
    flex: 1,
    gap: spacing.xs
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary
  },
  list: {
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md
  },
  cardCopy: {
    flex: 1
  },
  stats: {
    flexDirection: "row",
    gap: spacing.sm
  },
  stat: {
    flex: 1,
    minHeight: 58,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceMuted
  }
});
