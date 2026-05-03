import Constants from "expo-constants";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Switch, View } from "react-native";

import { ConfirmDialog } from "@/components/feedback/ConfirmDialog";
import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { TextField } from "@/components/ui/TextField";
import { colors, spacing } from "@/constants/theme";
import { useFavoritesStore } from "@/store/favorites-store";
import { useGroceryListStore } from "@/store/grocery-list-store";
import { useGuestPreferencesStore } from "@/store/guest-preferences-store";
import { useMealPlanStore } from "@/store/meal-plan-store";

export default function SettingsTabScreen() {
  const householdSize = useGuestPreferencesStore((state) => state.householdSize);
  const dietaryStyle = useGuestPreferencesStore((state) => state.dietaryStyle);
  const allergies = useGuestPreferencesStore((state) => state.allergies);
  const calorieGoal = useGuestPreferencesStore((state) => state.calorieGoal);
  const budget = useGuestPreferencesStore((state) => state.budget);
  const updatePreference = useGuestPreferencesStore((state) => state.updatePreference);
  const resetOnboarding = useGuestPreferencesStore((state) => state.resetOnboarding);
  const resetPreferences = useGuestPreferencesStore((state) => state.resetPreferences);
  const clearLists = useGroceryListStore((state) => state.clearLists);
  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);
  const clearCurrentPlan = useMealPlanStore((state) => state.clearCurrentPlan);
  const [showCalories, setShowCalories] = useState(true);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  const clearLocalData = () => {
    clearLists();
    clearFavorites();
    clearCurrentPlan();
    resetPreferences();
    setIsClearDialogOpen(false);
    router.replace("/(auth)/welcome");
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <AppText variant="h1" weight="bold">Settings</AppText>
        <AppText tone="muted">Guest preferences stay on this device until account sync is added.</AppText>
      </View>

      <View style={styles.card}>
        <AppText variant="h2" weight="semibold">Household preferences</AppText>
        <TextField
          label="Household size"
          keyboardType="number-pad"
          value={String(householdSize)}
          onChangeText={(value) => updatePreference("householdSize", Number.parseInt(value, 10) || 1)}
        />
        <TextField
          label="Preferred dietary style"
          placeholder="Mediterranean, vegetarian, high protein"
          value={dietaryStyle}
          onChangeText={(value) => updatePreference("dietaryStyle", value)}
        />
        <TextField
          label="Allergies"
          placeholder="Peanuts, shellfish"
          value={allergies}
          onChangeText={(value) => updatePreference("allergies", value)}
        />
        <TextField
          label="Calorie goal optional"
          keyboardType="number-pad"
          value={calorieGoal}
          onChangeText={(value) => updatePreference("calorieGoal", value)}
        />
        <TextField
          label="Budget optional"
          keyboardType="decimal-pad"
          value={budget}
          onChangeText={(value) => updatePreference("budget", value)}
        />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.copy}>
            <AppText weight="semibold">Show calories</AppText>
            <AppText variant="small" tone="muted">Keep calorie estimates visible in lists and meal plans.</AppText>
          </View>
          <Switch
            value={showCalories}
            onValueChange={setShowCalories}
            trackColor={{ true: colors.primary, false: colors.line }}
          />
        </View>
      </View>

      <View style={styles.card}>
        <AppText variant="h2" weight="semibold">Guest data</AppText>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.guestAction,
            styles.guestSecondaryAction,
            pressed && styles.guestActionPressed
          ]}
          onPress={() => {
            resetOnboarding();
            router.replace("/(auth)/welcome");
          }}
        >
          <AppText weight="semibold">Reset onboarding</AppText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.guestAction,
            styles.guestDangerAction,
            pressed && styles.guestActionPressed
          ]}
          onPress={() => setIsClearDialogOpen(true)}
        >
          <AppText weight="semibold" tone="inverse">Clear local app data</AppText>
        </Pressable>
      </View>

      <AppText variant="caption" tone="muted" style={styles.version}>
        Version {Constants.expoConfig?.version ?? "0.1.0"}
      </AppText>

      <ConfirmDialog
        visible={isClearDialogOpen}
        title="Clear local data?"
        message="This resets guest lists, favorites, preferences, onboarding, and the current meal plan on this device."
        confirmLabel="Clear data"
        destructive
        onCancel={() => setIsClearDialogOpen(false)}
        onConfirm={clearLocalData}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
    paddingVertical: spacing.lg
  },
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.lg
  },
  guestAction: {
    alignSelf: "stretch",
    minHeight: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg
  },
  guestSecondaryAction: {
    backgroundColor: colors.surfaceMuted
  },
  guestDangerAction: {
    backgroundColor: colors.danger
  },
  guestActionPressed: {
    opacity: 0.84,
    transform: [{ scale: 0.99 }]
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md
  },
  copy: {
    flex: 1,
    gap: spacing.xs
  },
  version: {
    textAlign: "center",
    marginBottom: spacing.lg
  }
});
