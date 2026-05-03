import { StyleSheet, View } from "react-native";
import { PackageSearch } from "lucide-react-native";

import { colors, spacing } from "@/constants/theme";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";

type EmptyStateProps = {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.root}>
      <View style={styles.iconWrap}>
        <PackageSearch color={colors.primary} size={30} />
      </View>
      <AppText variant="h2" weight="semibold" style={styles.center}>
        {title}
      </AppText>
      <AppText tone="muted" style={styles.center}>
        {message}
      </AppText>
      {actionLabel && onAction ? (
        <Button onPress={onAction} style={styles.action}>
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxl,
    gap: spacing.md
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceMuted
  },
  center: {
    textAlign: "center"
  },
  action: {
    marginTop: spacing.sm
  }
});
