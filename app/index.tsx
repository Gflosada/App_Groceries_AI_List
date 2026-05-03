import { Redirect } from "expo-router";

import { useGuestPreferencesStore } from "@/store/guest-preferences-store";

export default function IndexRoute() {
  const hasHydrated = useGuestPreferencesStore((state) => state.hasHydrated);
  const onboardingCompleted = useGuestPreferencesStore((state) => state.onboardingCompleted);

  if (!hasHydrated) return null;
  if (!onboardingCompleted) return <Redirect href="/(auth)/welcome" />;

  return <Redirect href="/(tabs)" />;
}
