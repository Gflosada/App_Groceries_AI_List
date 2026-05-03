import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { Check, Minus, Plus, Trash2 } from "lucide-react-native";

import { ConfirmDialog } from "@/components/feedback/ConfirmDialog";
import { EmptyState } from "@/components/feedback/EmptyState";
import { useAppNotification } from "@/components/feedback/AppNotification";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { colors, radius, spacing } from "@/constants/theme";
import { useGroceryListStore } from "@/store/grocery-list-store";
import type { GroceryListItem } from "@/types/domain";

export default function ListDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { showNotification } = useAppNotification();
  const lists = useGroceryListStore((state) => state.lists);
  const renameList = useGroceryListStore((state) => state.renameList);
  const deleteList = useGroceryListStore((state) => state.deleteList);
  const addCustomItemToList = useGroceryListStore((state) => state.addCustomItemToList);
  const updateItemQuantity = useGroceryListStore((state) => state.updateItemQuantity);
  const toggleItem = useGroceryListStore((state) => state.toggleItem);
  const deleteItem = useGroceryListStore((state) => state.deleteItem);
  const list = lists.find((item) => item.id === id);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [draftName, setDraftName] = useState(list?.name ?? "");
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("1");
  const [itemCategory, setItemCategory] = useState("");
  const [itemCalories, setItemCalories] = useState("");

  const totalCalories = list?.items.reduce(
    (sum, item) => sum + (item.calories ?? 0) * item.quantity,
    0
  ) ?? 0;
  const completedCount = list?.items.filter((item) => item.checked).length ?? 0;
  const progress = list && list.items.length > 0 ? completedCount / list.items.length : 0;
  const groupedItems = useMemo(() => groupItemsByCategory(list?.items ?? []), [list?.items]);

  if (!list) {
    return (
      <Screen>
        <EmptyState
          title="List not found"
          message="This grocery list may have been removed."
          actionLabel="Back to lists"
          onAction={() => router.replace("/(tabs)/lists")}
        />
      </Screen>
    );
  }

  const saveName = () => {
    const nextName = draftName.trim();
    if (nextName.length >= 2 && nextName !== list.name) {
      renameList(list.id, nextName);
      showNotification({ kind: "list", title: "List renamed", message: nextName });
    }
  };

  const addItem = () => {
    const name = itemName.trim();
    if (name.length < 2) return;

    addCustomItemToList(
      {
        name,
        quantity: Number.parseFloat(itemQuantity) || 1,
        unit: "item",
        categoryLabel: itemCategory.trim() || "Custom",
        calories: itemCalories ? Number.parseInt(itemCalories, 10) || null : null
      },
      list.id
    );
    setItemName("");
    setItemQuantity("1");
    setItemCategory("");
    setItemCalories("");
    setIsItemModalOpen(false);
    showNotification({ kind: "list", title: "Added custom item", message: name });
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <TextField
          label="List name"
          value={draftName}
          onChangeText={setDraftName}
          onBlur={saveName}
          returnKeyType="done"
          onSubmitEditing={saveName}
        />
        <View style={styles.actionsRow}>
          <Button fullWidth={false} variant="secondary" onPress={() => setIsItemModalOpen(true)}>
            Add item
          </Button>
          <Button
            fullWidth={false}
            variant="danger"
            onPress={() => setIsDeleteDialogOpen(true)}
          >
            Delete
          </Button>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryTop}>
          <AppText weight="semibold">{completedCount} of {list.items.length} completed</AppText>
          <AppText tone="muted">{totalCalories > 0 ? `${totalCalories} cal` : "Calories unavailable"}</AppText>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
      </View>

      {list.items.length === 0 ? (
        <EmptyState
          title="This list is empty"
          message="Add groceries from Home, Search, Saved, the AI Meal Planner, or create a custom item."
          actionLabel="Add custom item"
          onAction={() => setIsItemModalOpen(true)}
        />
      ) : (
        <View style={styles.groups}>
          {groupedItems.map((group) => (
            <View key={group.category} style={styles.group}>
              <AppText variant="small" weight="semibold" tone="muted">
                {group.category}
              </AppText>
              {group.items.map((item) => (
                <View key={item.id} style={styles.row}>
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: item.checked }}
                    onPress={() => toggleItem(list.id, item.id)}
                    style={[styles.checkbox, item.checked && styles.checkboxChecked]}
                  >
                    {item.checked ? <Check color={colors.surface} size={15} strokeWidth={3} /> : null}
                  </Pressable>
                  <View style={styles.itemCopy}>
                    <AppText weight="medium" style={item.checked && styles.checkedText}>
                      {item.name}
                    </AppText>
                    <AppText variant="small" tone="muted">
                      {item.quantity} {item.unit ?? "item"} · {item.calories !== null && item.calories !== undefined ? `${item.calories * item.quantity} cal` : "Calories unavailable"}
                    </AppText>
                  </View>
                  <View style={styles.quantityControls}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Decrease ${item.name}`}
                      style={styles.iconButton}
                      onPress={() => updateItemQuantity(list.id, item.id, item.quantity - 1)}
                    >
                      <Minus color={colors.ink} size={16} />
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Increase ${item.name}`}
                      style={styles.iconButton}
                      onPress={() => updateItemQuantity(list.id, item.id, item.quantity + 1)}
                    >
                      <Plus color={colors.ink} size={16} />
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Delete ${item.name}`}
                      style={[styles.iconButton, styles.deleteButton]}
                      onPress={() => deleteItem(list.id, item.id)}
                    >
                      <Trash2 color={colors.danger} size={16} />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>
      )}

      <Button variant="secondary" onPress={() => router.push("/(tabs)/search")}>
        Add more groceries
      </Button>

      <Modal
        animationType="slide"
        transparent
        visible={isItemModalOpen}
        onRequestClose={() => setIsItemModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <AppText variant="h2" weight="bold">Custom item</AppText>
            <TextField label="Name" value={itemName} onChangeText={setItemName} placeholder="Oat milk" />
            <TextField label="Quantity" value={itemQuantity} onChangeText={setItemQuantity} keyboardType="decimal-pad" />
            <TextField label="Category optional" value={itemCategory} onChangeText={setItemCategory} placeholder="Dairy" />
            <TextField label="Calories optional" value={itemCalories} onChangeText={setItemCalories} keyboardType="number-pad" />
            <View style={styles.actionsRow}>
              <Button fullWidth={false} variant="secondary" onPress={() => setIsItemModalOpen(false)}>
                Cancel
              </Button>
              <Button fullWidth={false} onPress={addItem}>
                Add
              </Button>
            </View>
          </View>
        </View>
      </Modal>

      <ConfirmDialog
        visible={isDeleteDialogOpen}
        title="Delete this list?"
        message="This removes the list and its items from local guest storage."
        confirmLabel="Delete"
        destructive
        onCancel={() => setIsDeleteDialogOpen(false)}
        onConfirm={() => {
          deleteList(list.id);
          setIsDeleteDialogOpen(false);
          router.replace("/(tabs)/lists");
        }}
      />
    </Screen>
  );
}

function groupItemsByCategory(items: GroceryListItem[]) {
  const groups = new Map<string, GroceryListItem[]>();

  for (const item of items) {
    const category = item.categoryLabel ?? item.categoryId ?? "Other";
    groups.set(category, [...(groups.get(category) ?? []), item]);
  }

  return Array.from(groups.entries()).map(([category, groupItems]) => ({
    category,
    items: groupItems
  }));
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.md,
    paddingTop: spacing.lg,
    marginBottom: spacing.lg
  },
  actionsRow: {
    flexDirection: "row",
    gap: spacing.md
  },
  summaryCard: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.lg
  },
  summaryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surfaceMuted,
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary
  },
  groups: {
    gap: spacing.lg,
    marginBottom: spacing.xl
  },
  group: {
    gap: spacing.sm
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center"
  },
  checkboxChecked: {
    backgroundColor: colors.primary
  },
  itemCopy: {
    flex: 1
  },
  checkedText: {
    textDecorationLine: "line-through",
    color: colors.muted
  },
  quantityControls: {
    flexDirection: "row",
    gap: spacing.xs
  },
  iconButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceMuted
  },
  deleteButton: {
    backgroundColor: "#FCEEEE"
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
  }
});
