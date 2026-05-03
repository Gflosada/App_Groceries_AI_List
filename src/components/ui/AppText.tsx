import type { PropsWithChildren } from "react";
import { StyleSheet, Text, type TextProps } from "react-native";

import { colors, typography } from "@/constants/theme";

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: "title" | "h1" | "h2" | "body" | "small" | "caption";
    tone?: "default" | "muted" | "danger" | "primary" | "inverse";
    weight?: "regular" | "medium" | "semibold" | "bold";
  }
>;

export function AppText({
  children,
  variant = "body",
  tone = "default",
  weight = "regular",
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[styles.base, styles[variant], styles[tone], styles[weight], style]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.ink,
    letterSpacing: 0
  },
  title: {
    fontSize: typography.title,
    lineHeight: 36
  },
  h1: {
    fontSize: typography.h1,
    lineHeight: 32
  },
  h2: {
    fontSize: typography.h2,
    lineHeight: 27
  },
  body: {
    fontSize: typography.body,
    lineHeight: 22
  },
  small: {
    fontSize: typography.small,
    lineHeight: 20
  },
  caption: {
    fontSize: typography.caption,
    lineHeight: 16
  },
  default: {
    color: colors.ink
  },
  muted: {
    color: colors.muted
  },
  danger: {
    color: colors.danger
  },
  primary: {
    color: colors.primary
  },
  inverse: {
    color: colors.surface
  },
  regular: {
    fontWeight: "400"
  },
  medium: {
    fontWeight: "500"
  },
  semibold: {
    fontWeight: "600"
  },
  bold: {
    fontWeight: "700"
  }
});
