import { create } from "zustand";

import type { MealPlan } from "@/types/domain";

type MealPlanState = {
  currentPlan: MealPlan | null;
  setCurrentPlan: (plan: MealPlan) => void;
  clearCurrentPlan: () => void;
};

export const useMealPlanStore = create<MealPlanState>((set) => ({
  currentPlan: null,
  setCurrentPlan: (plan) => set({ currentPlan: plan }),
  clearCurrentPlan: () => set({ currentPlan: null })
}));
