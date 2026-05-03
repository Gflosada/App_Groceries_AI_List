import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppNotificationProvider } from "@/components/feedback/AppNotification";
import { AuthProvider } from "@/features/auth/AuthProvider";
import { queryClient } from "@/lib/query-client";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <AppNotificationProvider>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="products/[id]" />
                <Stack.Screen name="lists/create" />
                <Stack.Screen name="lists/[id]" />
                <Stack.Screen name="meal-planner/index" />
                <Stack.Screen name="meal-planner/results" />
                <Stack.Screen name="addresses" />
                <Stack.Screen name="settings" />
              </Stack>
            </AppNotificationProvider>
          </AuthProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
