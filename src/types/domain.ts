export type ID = string;

export type Category = {
  id: ID;
  name: string;
  slug: string;
  imageUrl?: string | null;
  sortOrder: number;
};

export type Product = {
  id: ID;
  categoryId: ID;
  name: string;
  slug: string;
  description?: string | null;
  unit: string;
  servingSize?: string | null;
  calories: number | null;
  proteinGrams?: number | null;
  brand?: string | null;
  categoryLabel?: string | null;
  imageUrl?: string | null;
  tags: string[];
  nutrition?: Record<string, string | number> | null;
  inStock: boolean;
  source: string;
};

export type Address = {
  id: ID;
  userId: ID;
  label: string;
  recipientName: string;
  phone?: string | null;
  line1: string;
  line2?: string | null;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

export type GroceryList = {
  id: ID;
  userId: ID;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
};

export type GroceryListItem = {
  id: ID;
  listId: ID;
  productId?: ID | null;
  name: string;
  quantity: number;
  unit?: string | null;
  categoryId?: ID | null;
  categoryLabel?: string | null;
  checked: boolean;
  calories?: number | null;
};

export type MealGoal =
  | "weight_loss"
  | "muscle_gain"
  | "family_meals"
  | "budget_meals"
  | "healthy_eating";

export type MealPlanPeriod = "1_day" | "1_week" | "2_weeks" | "1_month";

export type MealPlannerInput = {
  goal: MealGoal;
  period: MealPlanPeriod;
  householdSize: number;
  dietaryPreferences: string[];
  allergies: string[];
  budgetCents?: number;
};

export type MealPlanMeal = {
  day: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  summary: string;
  prepMinutes: number;
  servings: number;
  caloriesEstimate: number;
  proteinGramsEstimate?: number;
  ingredients: {
    name: string;
    quantity: number;
    unit: string;
    productQuery?: string;
  }[];
  steps: string[];
};

export type MealPlan = {
  id?: ID;
  title: string;
  goal: MealGoal;
  period: MealPlanPeriod;
  meals: MealPlanMeal[];
  groceryItems: {
    name: string;
    quantity: number;
    unit: string;
    productQuery?: string;
  }[];
};
