import { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Apple, Heart, ListChecks, Sparkles } from "lucide-react-native";

import { Screen } from "@/components/layout/Screen";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors, radius, spacing } from "@/constants/theme";
import { useGuestPreferencesStore } from "@/store/guest-preferences-store";

const slides = [
  {
    title: "Create smart grocery lists",
    copy: "Build weekly lists, check items off in the aisle, and keep calories visible without checkout clutter.",
    icon: ListChecks,
    color: colors.primary
  },
  {
    title: "Browse nutrition-aware products",
    copy: "Search grocery staples, review serving sizes, and see calories or a clear unavailable state.",
    icon: Apple,
    color: colors.accent
  },
  {
    title: "Save your regulars",
    copy: "Favorite products you buy often so list building starts with the foods you already trust.",
    icon: Heart,
    color: colors.danger
  },
  {
    title: "Turn meal plans into lists",
    copy: "Generate a practical meal plan, merge ingredients, and add groceries to any local list.",
    icon: Sparkles,
    color: colors.primaryDark
  }
] as const;

export default function WelcomeScreen() {
  const [index, setIndex] = useState(0);
  const completeOnboarding = useGuestPreferencesStore((state) => state.completeOnboarding);
  const slide = slides[index] ?? slides[0];
  const Icon = slide.icon;
  const isLastSlide = index === slides.length - 1;

  const dots = useMemo(
    () =>
      slides.map((item, itemIndex) => (
        <View
          key={item.title}
          style={[styles.dot, itemIndex === index && styles.dotActive]}
        />
      )),
    [index]
  );

  const finish = () => {
    completeOnboarding();
    router.replace("/(tabs)");
  };

  return (
    <Screen>
      <View style={styles.root}>
        <View style={styles.content}>
          <View style={styles.hero}>
            <View style={[styles.iconWrap, { backgroundColor: slide.color }]}>
              <Icon color={colors.surface} size={44} strokeWidth={2.4} />
            </View>
            <View style={styles.orbitOne} />
            <View style={styles.orbitTwo} />
          </View>

          <View style={styles.copy}>
            <AppText variant="title" weight="bold" style={styles.center}>
              {slide.title}
            </AppText>
            <AppText tone="muted" style={styles.center}>
              {slide.copy}
            </AppText>
          </View>

          <View style={styles.dots}>{dots}</View>
        </View>

        <View style={styles.actions}>
          <Button onPress={isLastSlide ? finish : () => setIndex((value) => value + 1)}>
            {isLastSlide ? "Get Started" : "Next"}
          </Button>
          {!isLastSlide ? (
            <Button variant="ghost" onPress={finish}>
              Skip
            </Button>
          ) : null}
        </View>

        <View style={styles.slideButtons}>
          {slides.map((item, itemIndex) => (
            <Pressable
              key={item.title}
              accessibilityRole="button"
              accessibilityLabel={`Show onboarding step ${itemIndex + 1}`}
              onPress={() => setIndex(itemIndex)}
              style={styles.slideHitArea}
            />
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "space-between",
    gap: spacing.lg,
    paddingTop: spacing.lg
  },
  content: {
    flex: 1,
    justifyContent: "center",
    gap: spacing.xxl
  },
  hero: {
    height: 210,
    alignItems: "center",
    justifyContent: "center"
  },
  iconWrap: {
    zIndex: 2,
    width: 116,
    height: 116,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center"
  },
  orbitOne: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    transform: [{ rotate: "8deg" }]
  },
  orbitTwo: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    transform: [{ rotate: "-12deg" }]
  },
  copy: {
    gap: spacing.md
  },
  center: {
    textAlign: "center"
  },
  dots: {
    flexDirection: "row",
    alignSelf: "center",
    gap: spacing.sm
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.line
  },
  dotActive: {
    width: 28,
    backgroundColor: colors.primary
  },
  actions: {
    gap: spacing.md,
    paddingBottom: spacing.sm
  },
  slideButtons: {
    position: "absolute",
    bottom: 0,
    height: 1,
    width: 1,
    overflow: "hidden"
  },
  slideHitArea: {
    width: 1,
    height: 1
  }
});
