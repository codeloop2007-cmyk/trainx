import React from "react";
import { View, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/hooks/use_theme";

export interface DividerProps {
  direction?: "horizontal" | "vertical";
  variant?: "solid" | "gradient";
  thickness?: number;
  length?: number | string;
  color?: string;
  gradientColors?: string[];
  style?: StyleProp<ViewStyle>;
}

export function Divider({
  direction = "horizontal",
  variant = "solid",
  thickness = 1,
  length,
  color,
  gradientColors,
  style,
}: DividerProps) {
  const { theme } = useTheme();

  const dividerColor = color || theme.colors.border.variant; // Default: #444933
  const colorsList: [string, string, ...string[]] = (gradientColors as [string, string, ...string[]]) || [
    theme.colors.primary.fixedDim, // #abd600
    theme.colors.secondary.container, // #ff5e07
  ];

  const isHorizontal = direction === "horizontal";

  if (variant === "gradient") {
    return (
      <LinearGradient
        colors={colorsList}
        start={isHorizontal ? { x: 0, y: 0 } : { x: 0, y: 0 }}
        end={isHorizontal ? { x: 1, y: 0 } : { x: 0, y: 1 }}
        style={[
          isHorizontal
            ? ({ height: thickness, width: length || "100%" } as any)
            : ({ width: thickness, height: length || "100%" } as any),
          style,
        ]}
      />
    );
  }

  return (
    <View
      style={[
        isHorizontal
          ? ({ height: thickness, width: length || "100%", backgroundColor: dividerColor } as any)
          : ({ width: thickness, height: length || "100%", backgroundColor: dividerColor } as any),
        style,
      ]}
    />
  );
}
