import type { PropsWithChildren } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type StyleProp,
  type PressableProps,
  type ViewStyle
} from "react-native";

import { colors, radius, spacing } from "@/constants/theme";
import { AppText } from "./AppText";

type ButtonProps = PropsWithChildren<
  PressableProps & {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "md" | "lg";
    loading?: boolean;
    fullWidth?: boolean;
    style?: StyleProp<ViewStyle>;
  }
>;

export function Button({
  children,
  variant = "primary",
  size = "lg",
  loading = false,
  disabled,
  fullWidth = true,
  style,
  ...props
}: ButtonProps) {
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={inactive}
      {...props}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        pressed && !inactive && styles.pressed,
        inactive && styles.disabled,
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? colors.surface : colors.primary} />
      ) : (
        <AppText
          weight="semibold"
          tone={variant === "primary" || variant === "danger" ? "inverse" : "default"}
        >
          {children}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.md,
    overflow: "hidden"
  },
  fullWidth: {
    alignSelf: "stretch",
    width: "100%"
  },
  md: {
    minHeight: 44,
    paddingHorizontal: spacing.lg
  },
  lg: {
    minHeight: 52,
    paddingHorizontal: spacing.xl
  },
  primary: {
    backgroundColor: colors.primary
  },
  secondary: {
    backgroundColor: colors.surfaceMuted
  },
  ghost: {
    backgroundColor: "transparent"
  },
  danger: {
    backgroundColor: colors.danger
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.99 }]
  },
  disabled: {
    opacity: 0.55
  }
});
