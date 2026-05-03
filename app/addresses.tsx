import { StyleSheet, View } from "react-native";
import { MapPin } from "lucide-react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors, spacing } from "@/constants/theme";

export default function AddressesScreen() {
  return (
    <Screen scroll>
      <AppText variant="h1" weight="bold" style={styles.title}>
        Household
      </AppText>
      <View style={styles.card}>
        <MapPin color={colors.primary} size={22} />
        <View style={styles.copy}>
          <AppText weight="semibold">Home planning profile</AppText>
          <AppText tone="muted">2 adults, weekly list planning, calorie-aware grocery lists</AppText>
          <AppText variant="caption" tone="primary" weight="semibold">
            Default household profile
          </AppText>
        </View>
      </View>
      <Button variant="secondary">Add household profile</Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginVertical: spacing.lg
  },
  card: {
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: spacing.lg
  },
  copy: {
    flex: 1,
    gap: spacing.xs
  }
});
