import { StyleSheet, View, type ViewStyle } from "react-native";

import { colors, radius } from "@/constants/theme";

export function Skeleton({ style }: { style?: ViewStyle }) {
  return <View style={[styles.base, style]} />;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    backgroundColor: colors.line
  }
});
