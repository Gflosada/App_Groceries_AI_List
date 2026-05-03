import { z } from "zod";

export const mealPlannerSchema = z.object({
  goal: z.enum(["weight_loss", "muscle_gain", "family_meals", "budget_meals", "healthy_eating"]),
  period: z.enum(["1_day", "1_week", "2_weeks", "1_month"]),
  householdSize: z.number().int().min(1, "Enter at least 1 person.").max(12, "Use 12 or fewer people."),
  dietaryPreferences: z.string().optional(),
  allergies: z.string().optional(),
  budgetDollars: z.number().min(0, "Budget cannot be negative.").optional()
});

export type MealPlannerForm = z.infer<typeof mealPlannerSchema>;
