// src/components/core/loading_bar.tsx

import { createUseStyles } from "@/hooks/use_create_style";
import { Animated, StyleProp, Text, View, ViewStyle } from "react-native";

export type LoadingBarVariant = "determinate" | "indeterminate";
export type LoadingBarSize = "small";
export type LoadingBarState = "loading" | "complete" | "disabled";

interface LoadingBarProps {
  statusText?: string;
  progress: Animated.Value;
  variant?: LoadingBarVariant;
  size?: LoadingBarSize;
  state?: LoadingBarState;
  style?: StyleProp<ViewStyle>;
}

export function LoadingBar({
  statusText = "Loading",
  progress,
  variant = "determinate",
  size = "small",
  style,
}: LoadingBarProps) {
  const styles = useStyles();

  const width = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  return (
    <View style={style}>
      <View style={styles.header}>
        <Text style={styles.status}>{statusText}</Text>
      </View>

      <View style={[styles.track, size === "small" && styles.trackSmall]}>
        {variant === "determinate" && (
          <Animated.View
            style={[
              styles.fill,
              {
                width,
              },
            ]}
          />
        )}

        {/* TODO: Shimmer animation */}
      </View>
    </View>
  );
}

const useStyles = createUseStyles((theme) => ({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs, // ✅ Correct: spacing.xs = 8
  },

  status: {
    color: theme.colors.text.primary, // Fixed: was theme.colors.text (doesn't exist)
    ...theme.typography.bodyMd, // ✅ Correct
  },

  percent: {
    color: theme.colors.text.onSurfaceVariant, // Fixed: was theme.colors.textSecondary (doesn't exist)
    ...theme.typography.labelMicro, // ✅ Correct
  },

  track: {
    overflow: "hidden",
    backgroundColor: theme.colors.surface.containerHighest, // Fixed: was theme.colors.surfaceSecondary (doesn't exist)
    borderRadius: theme.radius.none, // Fixed: was theme.radius.circle (doesn't exist); splash screen uses sharp corners
  },

  trackSmall: {
    height: 5,
  },

  fill: {
    height: "100%",
    borderRadius: theme.radius.none, // Fixed: was theme.radius.circle; match track for seamless fill
    backgroundColor: theme.colors.primary.container, // Fixed: was theme.colors.primary (would be white, not #c3f400)
  },

  trackDisabled: {
    opacity: theme.opacity.muted, // Better: use opacity token instead of magic number
  },

  fillDisabled: {
    backgroundColor: theme.colors.state.disabled, // Fixed: was theme.colors.accent (doesn't exist)
  },
}));
