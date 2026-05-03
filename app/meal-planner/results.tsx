import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, View } from "react-native";

import { EmptyState } from "@/components/feedback/EmptyState";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { colors, radius, spacing } from "@/constants/theme";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useMealPlanStore } from "@/store/meal-plan-store";

export default function MealPlanResultsScreen() {
  const plan = useMealPlanStore((state) => state.currentPlan);
  const lists = useGroceryListStore((state) => state.lists);
  const addCustomItemToList = useGroceryListStore((state) => state.addCustomItemToList);
  const createListWithItems = useGroceryListStore((state) => state.createListWithItems);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const mealsByDay = useMemo(() => {
    const groups = new Map<number, typeof plan extends null ? never[] : NonNullable<typeof plan>["meals"]>();
    for (const meal of plan?.meals ?? []) {
      groups.set(meal.day, [...(groups.get(meal.day) ?? []), meal]);
    }
    return Array.from(groups.entries()).sort(([dayA], [dayB]) => dayA - dayB);
  }, [plan]);

  if (!plan) {
    return (
      <Screen>
        <EmptyState
          title="No meal plan yet"
          message="Generate a plan first, then review meals and grocery items here."
          actionLabel="Start planning"
          onAction={() => router.replace("/meal-planner")}
        />
      </Screen>
    );
  }

  const itemsForStore = plan.groceryItems.map((item) => ({
    name: item.name,
    quantity: item.quantity,
    unit: item.unit,
    calories: null,
    categoryLabel: "Meal plan"
  }));

  const addToList = (listId: string) => {
    for (const item of itemsForStore) {
      addCustomItemToList(item, listId);
    }
    setIsPickerOpen(false);
    Alert.alert("List updated", `${itemsForStore.length} ingredients were added.`);
    router.push({ pathname: "/lists/[id]", params: { id: listId } });
  };

  const createNewList = () => {
    const name = newListName.trim() || plan.title;
    const listId = createListWithItems(name, itemsForStore);
    setIsPickerOpen(false);
    setNewListName("");
    Alert.alert("Grocery list saved", `${name} was saved with ${itemsForStore.length} items.`);
    router.push({ pathname: "/lists/[id]", params: { id: listId } });
  };

  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        {plan.title}
      </AppText>
      <AppText tone="muted" style={styles.subtitle}>
        {formatPeriod(plan.period)} · {plan.meals.length} meals · {plan.groceryItems.length} grocery items
      </AppText>

      <View style={styles.section}>
        <AppText variant="h2" weight="semibold">Meals by day</AppText>
        {mealsByDay.map(([day, meals]) => (
          <View key={day} style={styles.dayGroup}>
            <AppText variant="small" weight="semibold" tone="muted">Day {day}</AppText>
            {meals.map((meal, index) => (
              <View key={`${meal.day}-${meal.mealType}-${index}`} style={styles.card}>
                <AppText weight="semibold">{meal.mealType}</AppText>
                <AppText variant="h2" weight="bold">{meal.name}</AppText>
                <AppText tone="muted">{meal.summary}</AppText>
                <AppText variant="small">
                  {meal.prepMinutes} min · {meal.servings} servings · ~{meal.caloriesEstimate} cal
                </AppText>
                <View style={styles.compactList}>
                  {meal.ingredients.map((ingredient) => (
                    <AppText key={`${meal.name}-${ingredient.name}`} variant="small" tone="muted">
                      {ingredient.quantity} {ingredient.unit} {ingredient.name}
                    </AppText>
                  ))}
                </View>
                <View style={styles.compactList}>
                  {meal.steps.map((step, stepIndex) => (
                    <AppText key={`${meal.name}-step-${stepIndex}`} variant="small">
                      {stepIndex + 1}. {step}
                    </AppText>
                  ))}
                </View>
              </View>
            ))}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <AppText variant="h2" weight="semibold">Merged grocery list</AppText>
        {plan.groceryItems.map((item) => (
          <View key={`${item.name}-${item.unit}`} style={styles.groceryRow}>
            <AppText weight="medium">{item.name}</AppText>
            <AppText tone="muted">{item.quantity} {item.unit}</AppText>
          </View>
        ))}
      </View>

      <Button onPress={() => setIsPickerOpen(true)}>Add groceries to list</Button>

      <Modal animationType="slide" transparent visible={isPickerOpen} onRequestClose={() => setIsPickerOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <AppText variant="h2" weight="bold">Choose a grocery list</AppText>
            <View style={styles.listChoices}>
              {lists.map((list) => (
                <Pressable key={list.id} style={styles.listChoice} onPress={() => addToList(list.id)}>
                  <AppText weight="semibold">{list.name}</AppText>
                  <AppText variant="small" tone="muted">{list.items.length} current items</AppText>
                </Pressable>
              ))}
            </View>
            <TextField
              label="Or create a new list"
              placeholder={plan.title}
              value={newListName}
              onChangeText={setNewListName}
            />
            <View style={styles.actionsRow}>
              <Button fullWidth={false} variant="secondary" onPress={() => setIsPickerOpen(false)}>
                Cancel
              </Button>
              <Button fullWidth={false} onPress={createNewList}>
                Create
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

function formatPeriod(period: string) {
  return period.replace("_", " ");
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.lg
  },
  subtitle: {
    marginBottom: spacing.lg
  },
  section: {
    gap: spacing.md,
    marginBottom: spacing.xl
  },
  dayGroup: {
    gap: spacing.sm
  },
  card: {
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    gap: spacing.sm
  },
  compactList: {
    gap: spacing.xs
  },
  groceryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(23, 32, 26, 0.34)"
  },
  modalCard: {
    gap: spacing.md,
    padding: spacing.lg,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    backgroundColor: colors.background
  },
  listChoices: {
    gap: spacing.sm
  },
  listChoice: {
    padding: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  actionsRow: {
    flexDirection: "row",
    gap: spacing.md
  }
});
