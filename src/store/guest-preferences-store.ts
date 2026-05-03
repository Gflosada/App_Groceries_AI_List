import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { localStateStorage } from "@/lib/local-storage";

type GuestPreferencesState = {
  hasHydrated: boolean;
  onboardingCompleted: boolean;
  householdSize: number;
  dietaryStyle: string;
  allergies: string;
  calorieGoal: string;
  budget: string;
  setHasHydrated: (hasHydrated: boolean) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  updatePreference: (
    key: "householdSize" | "dietaryStyle" | "allergies" | "calorieGoal" | "budget",
    value: number | string
  ) => void;
  resetPreferences: () => void;
};

const defaultPreferences = {
  onboardingCompleted: false,
  householdSize: 2,
  dietaryStyle: "",
  allergies: "",
  calorieGoal: "",
  budget: ""
};

export const useGuestPreferencesStore = create<GuestPreferencesState>()(
  persist(
    (set) => ({
      hasHydrated: false,
      ...defaultPreferences,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
      resetOnboarding: () => set({ onboardingCompleted: false }),
      updatePreference: (key, value) => set({ [key]: value }),
      resetPreferences: () => set(defaultPreferences)
    }),
    {
      name: "guest-preferences",
      storage: createJSONStorage(() => localStateStorage),
      partialize: ({ hasHydrated: _hasHydrated, setHasHydrated: _setHasHydrated, completeOnboarding: _completeOnboarding, resetOnboarding: _resetOnboarding, updatePreference: _updatePreference, resetPreferences: _resetPreferences, ...state }) => state,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
