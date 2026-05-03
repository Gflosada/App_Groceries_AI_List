import type { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, View, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, spacing } from "@/constants/theme";

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  padded?: boolean;
  style?: ViewStyle;
}>;

export function Screen({ children, scroll = false, padded = true, style }: ScreenProps) {
  const contentStyle = [scroll ? styles.scrollContent : styles.content, padded && styles.padded, style];

  return (
    <SafeAreaView style={styles.root} edges={["top", "bottom", "left", "right"]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={contentStyle}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={contentStyle}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1
  },
  padded: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl
  }
});
