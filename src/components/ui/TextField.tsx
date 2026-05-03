import { forwardRef } from "react";
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputProps
} from "react-native";

import { colors, radius, spacing } from "@/constants/theme";
import { AppText } from "./AppText";

type TextFieldProps = TextInputProps & {
  label?: string | undefined;
  error?: string | undefined;
};

export const TextField = forwardRef<TextInput, TextFieldProps>(
  ({ label, error, style, ...props }, ref) => {
    return (
      <View style={styles.wrapper}>
        {label ? (
          <AppText variant="small" weight="medium" style={styles.label}>
            {label}
          </AppText>
        ) : null}
        <TextInput
          ref={ref}
          placeholderTextColor={colors.muted}
          style={[styles.input, error && styles.inputError, style]}
          {...props}
        />
        {error ? (
          <AppText variant="caption" tone="danger" style={styles.error}>
            {error}
          </AppText>
        ) : null}
      </View>
    );
  }
);

TextField.displayName = "TextField";

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs
  },
  label: {
    marginLeft: 2
  },
  input: {
    minHeight: 52,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
    color: colors.ink,
    fontSize: 16
  },
  inputError: {
    borderColor: colors.danger
  },
  error: {
    marginLeft: 2
  }
});
