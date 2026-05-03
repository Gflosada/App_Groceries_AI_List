import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren
} from "react";
import { Animated, StyleSheet, View } from "react-native";
import { CheckCircle2, Heart, ListChecks } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppText } from "@/components/ui/AppText";
import { colors, radius, spacing } from "@/constants/theme";

type NotificationKind = "list" | "saved" | "removed";

type NotificationPayload = {
  title: string;
  message?: string;
  kind?: NotificationKind;
};

type NotificationContextValue = {
  showNotification: (notification: NotificationPayload) => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function AppNotificationProvider({ children }: PropsWithChildren) {
  const [notification, setNotification] = useState<NotificationPayload | null>(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const insets = useSafeAreaInsets();

  const showNotification = useCallback(
    (nextNotification: NotificationPayload) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setNotification(nextNotification);
      opacity.stopAnimation();
      translateY.stopAnimation();
      opacity.setValue(0);
      translateY.setValue(18);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true
        })
      ]).start();

      timeoutRef.current = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 180,
            useNativeDriver: true
          }),
          Animated.timing(translateY, {
            toValue: 12,
            duration: 180,
            useNativeDriver: true
          })
        ]).start(({ finished }) => {
          if (finished) {
            setNotification(null);
          }
        });
      }, 2200);
    },
    [opacity, translateY]
  );

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  const value = useMemo(() => ({ showNotification }), [showNotification]);
  const icon = notification?.kind === "saved" ? "saved" : notification?.kind === "removed" ? "removed" : "list";

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {notification ? (
          <Animated.View
            style={[
              styles.toast,
              {
                bottom: Math.max(insets.bottom, spacing.md) + 84,
                opacity,
                transform: [{ translateY }]
              }
            ]}
          >
            <View style={styles.icon}>
              {icon === "saved" ? (
                <Heart color={colors.surface} fill={colors.surface} size={18} />
              ) : icon === "removed" ? (
                <CheckCircle2 color={colors.surface} size={18} />
              ) : (
                <ListChecks color={colors.surface} size={18} />
              )}
            </View>
            <View style={styles.copy}>
              <AppText variant="small" weight="semibold" tone="inverse" numberOfLines={1}>
                {notification.title}
              </AppText>
              {notification.message ? (
                <AppText variant="caption" tone="inverse" numberOfLines={1} style={styles.message}>
                  {notification.message}
                </AppText>
              ) : null}
            </View>
          </Animated.View>
        ) : null}
      </View>
    </NotificationContext.Provider>
  );
}

export function useAppNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useAppNotification must be used inside AppNotificationProvider.");
  }

  return context;
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    minHeight: 58,
    borderRadius: radius.md,
    backgroundColor: colors.primaryDark,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    shadowColor: colors.ink,
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary
  },
  copy: {
    flex: 1
  },
  message: {
    opacity: 0.82
  }
});
