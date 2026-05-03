import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet, View } from "react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { colors, spacing } from "@/constants/theme";
import { isSupabaseConfigured } from "@/lib/env";
import { mealPlannerSchema, type MealPlannerForm } from "@/features/meal-planner/meal-planner-schema";
import { generateMealPlan } from "@/services/meal-planner-service";
import { useMealPlanStore } from "@/store/meal-plan-store";
import type { MealGoal, MealPlanPeriod } from "@/types/domain";

const goals: { id: MealGoal; label: string; copy: string }[] = [
  { id: "weight_loss", label: "Weight loss", copy: "High-satiety meals with lighter calories." },
  { id: "muscle_gain", label: "Muscle gain", copy: "Protein-forward meals for training days." },
  { id: "family_meals", label: "Family meals", copy: "Flexible dinners that scale for everyone." },
  { id: "budget_meals", label: "Budget meals", copy: "Affordable staples with low waste." },
  { id: "healthy_eating", label: "Healthy eating", copy: "Balanced meals with everyday ingredients." }
];

const periods: { id: MealPlanPeriod; label: string }[] = [
  { id: "1_day", label: "1 day" },
  { id: "1_week", label: "1 week" },
  { id: "2_weeks", label: "2 weeks" },
  { id: "1_month", label: "1 month" }
];

export default function MealPlannerScreen() {
  const setCurrentPlan = useMealPlanStore((state) => state.setCurrentPlan);
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<MealPlannerForm>({
    resolver: zodResolver(mealPlannerSchema),
    defaultValues: {
      goal: "healthy_eating",
      period: "1_week",
      householdSize: 2,
      dietaryPreferences: "",
      allergies: "",
      budgetDollars: undefined
    }
  });

  const selectedGoal = watch("goal");
  const selectedPeriod = watch("period");

  const parseOptionalMoney = (text: string) => {
    if (!text.trim()) return undefined;

    const value = Number.parseFloat(text.replace(/[$,]/g, ""));
    return Number.isFinite(value) ? value : Number.NaN;
  };

  const onSubmit = handleSubmit(async (values) => {
    try {
      const input = {
        goal: values.goal,
        period: values.period,
        householdSize: values.householdSize,
        dietaryPreferences: values.dietaryPreferences?.split(",").map((item) => item.trim()).filter(Boolean) ?? [],
        allergies: values.allergies?.split(",").map((item) => item.trim()).filter(Boolean) ?? []
      };
      const plan = await generateMealPlan(
        values.budgetDollars
          ? { ...input, budgetCents: Math.round(values.budgetDollars * 100) }
          : input
      );
      setCurrentPlan(plan);
      router.push("/meal-planner/results");
    } catch (error) {
      Alert.alert("Meal plan failed", error instanceof Error ? error.message : "Please try again.");
    }
  }, () => {
    Alert.alert("Check meal planner details", "Fix the highlighted fields, then try again.");
  });

  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        AI Meal Planner
      </AppText>
      <AppText tone="muted" style={styles.intro}>
        Choose a goal, add household details, and get meals plus a merged grocery list.
      </AppText>
      {!isSupabaseConfigured ? (
        <View style={styles.demoNotice}>
          <AppText weight="semibold">Demo meal plan mode</AppText>
          <AppText variant="small" tone="muted">
            Supabase is not configured, so this device will generate a local demo plan. Configure the Edge Function later for live AI plans.
          </AppText>
        </View>
      ) : null}

      <AppText variant="h2" weight="semibold" style={styles.sectionTitle}>
        Goal
      </AppText>
      <View style={styles.cards}>
        {goals.map((goal) => (
          <Pressable
            key={goal.id}
            style={[styles.choice, selectedGoal === goal.id && styles.choiceSelected]}
            onPress={() => setValue("goal", goal.id)}
          >
            <AppText weight="semibold" tone={selectedGoal === goal.id ? "inverse" : "default"}>
              {goal.label}
            </AppText>
            <AppText variant="small" tone={selectedGoal === goal.id ? "inverse" : "muted"}>
              {goal.copy}
            </AppText>
          </Pressable>
        ))}
      </View>

      <AppText variant="h2" weight="semibold" style={styles.sectionTitle}>
        Time period
      </AppText>
      <View style={styles.periods}>
        {periods.map((period) => (
          <Pressable
            key={period.id}
            style={[styles.period, selectedPeriod === period.id && styles.periodSelected]}
            onPress={() => setValue("period", period.id)}
          >
            <AppText weight="semibold" tone={selectedPeriod === period.id ? "inverse" : "default"}>
              {period.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      <View style={styles.form}>
        <Controller
          control={control}
          name="householdSize"
          render={({ field }) => (
            <TextField
              label="Household size"
              keyboardType="number-pad"
              value={String(field.value)}
              onChangeText={(text) => field.onChange(Number.parseInt(text, 10) || 0)}
              error={errors.householdSize?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="dietaryPreferences"
          render={({ field }) => (
            <TextField label="Dietary preferences" placeholder="vegetarian, low sodium" value={field.value} onChangeText={field.onChange} />
          )}
        />
        <Controller
          control={control}
          name="allergies"
          render={({ field }) => (
            <TextField label="Allergies" placeholder="peanuts, shellfish" value={field.value} onChangeText={field.onChange} />
          )}
        />
        <Controller
          control={control}
          name="budgetDollars"
          render={({ field }) => (
            <TextField
              label="Budget"
              keyboardType="decimal-pad"
              placeholder="120"
              value={field.value ? String(field.value) : ""}
              onChangeText={(text) => field.onChange(parseOptionalMoney(text))}
              error={errors.budgetDollars?.message}
            />
          )}
        />
      </View>
      <Button loading={isSubmitting} onPress={onSubmit}>
        {isSupabaseConfigured ? "Generate meal plan" : "Generate demo meal plan"}
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.lg
  },
  intro: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg
  },
  sectionTitle: {
    marginBottom: spacing.md
  },
  cards: {
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  choice: {
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    gap: spacing.xs
  },
  choiceSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  periods: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.lg
  },
  period: {
    flexGrow: 1,
    minWidth: "22%",
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line
  },
  periodSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  form: {
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  demoNotice: {
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.lg
  }
});
