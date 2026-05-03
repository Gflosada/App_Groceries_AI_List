import type { MealPlan, MealPlannerInput } from "@/types/domain";
import { isSupabaseConfigured } from "@/lib/env";
import { getSupabase } from "@/lib/supabase";

function normalizeIngredientKey(name: string, unit: string) {
  return `${name.trim().toLowerCase()}::${unit.trim().toLowerCase()}`;
}

export function mergeMealPlanIngredients(meals: MealPlan["meals"]): MealPlan["groceryItems"] {
  const merged = new Map<string, MealPlan["groceryItems"][number]>();

  for (const meal of meals) {
    for (const ingredient of meal.ingredients) {
      const key = normalizeIngredientKey(ingredient.name, ingredient.unit);
      const existing = merged.get(key);

      if (existing) {
        existing.quantity += ingredient.quantity;
      } else {
        merged.set(key, { ...ingredient });
      }
    }
  }

  return Array.from(merged.values()).sort((a, b) => a.name.localeCompare(b.name));
}

function createDemoMealPlan(input: MealPlannerInput): MealPlan {
  const meals: MealPlan["meals"] = [
    {
      day: 1,
      mealType: "dinner",
      name: "Lemon Salmon Bowls",
      summary: "A balanced bowl with salmon, brown rice, broccoli, and yogurt sauce.",
      prepMinutes: 30,
      servings: input.householdSize,
      caloriesEstimate: 620,
      proteinGramsEstimate: 38,
      ingredients: [
        { name: "Fresh salmon fillet", quantity: input.householdSize, unit: "servings", productQuery: "salmon" },
        { name: "Brown rice", quantity: input.householdSize, unit: "cups", productQuery: "rice" },
        { name: "Organic broccoli", quantity: input.householdSize, unit: "heads", productQuery: "broccoli" },
        { name: "Greek yogurt", quantity: 1, unit: "container", productQuery: "greek yogurt" }
      ],
      steps: ["Cook rice.", "Roast broccoli.", "Sear salmon.", "Serve with yogurt sauce."]
    },
    {
      day: 2,
      mealType: "lunch",
      name: "Chickpea Garden Wraps",
      summary: "A no-fuss lunch with chickpeas, crunchy vegetables, and lemon dressing.",
      prepMinutes: 18,
      servings: input.householdSize,
      caloriesEstimate: 430,
      proteinGramsEstimate: 18,
      ingredients: [
        { name: "Whole wheat tortillas", quantity: input.householdSize, unit: "wraps", productQuery: "tortillas" },
        { name: "Canned chickpeas", quantity: 2, unit: "cans", productQuery: "chickpeas" },
        { name: "Romaine lettuce", quantity: 1, unit: "head", productQuery: "lettuce" },
        { name: "Cherry tomatoes", quantity: 1, unit: "pint", productQuery: "tomatoes" }
      ],
      steps: ["Rinse chickpeas.", "Slice vegetables.", "Toss with dressing.", "Fill wraps and serve."]
    }
  ];

  return {
    title: "Demo Smart Meal Plan",
    goal: input.goal,
    period: input.period,
    meals,
    groceryItems: mergeMealPlanIngredients(meals)
  };
}

export async function generateMealPlan(input: MealPlannerInput): Promise<MealPlan> {
  if (!isSupabaseConfigured) {
    return createDemoMealPlan(input);
  }

  const { data, error } = await getSupabase().functions.invoke<MealPlan | { error?: string }>("generate-meal-plan", {
    body: input
  });

  if (error) {
    throw new Error(error.message || "Meal plan generation failed. Check the Supabase Edge Function logs.");
  }

  if (!data) {
    throw new Error("Meal plan generation returned no data.");
  }

  if ("error" in data && data.error) {
    throw new Error(data.error);
  }

  const plan = data as MealPlan;
  return {
    ...plan,
    groceryItems: mergeMealPlanIngredients(plan.meals)
  };
}
