import React from "react";
import { Platform, StyleProp, ViewStyle } from "react-native";
import { SymbolView, SymbolWeight } from "expo-symbols";

export type IconSize = "sm" | "md" | "lg" | "xl" | number;

export interface IconProps {
  name: string;
  size?: IconSize;
  color?: string;
  filled?: boolean;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}

// Maps abstract symbol names to platform-specific symbol names.
// SF Symbols for iOS, Material Symbols for Android & Web.
const SYMBOL_MAP: Record<string, { ios: string; android: string; web: string }> = {
  bolt: {
    ios: "bolt.fill",
    android: "bolt",
    web: "bolt",
  },
  person_add: {
    ios: "person.badge.plus",
    android: "person_add",
    web: "person_add",
  },
  login: {
    ios: "rectangle.portrait.and.arrow.right",
    android: "login",
    web: "login",
  },
  fitness_center: {
    ios: "dumbbell.fill",
    android: "fitness_center",
    web: "fitness_center",
  },
  timer: {
    ios: "timer",
    android: "timer",
    web: "timer",
  },
};

const SIZE_MAP: Record<string, number> = {
  sm: 16,
  md: 24,
  lg: 36,
  xl: 48,
};

export function Icon({
  name,
  size = "md",
  color,
  filled = false,
  style,
  weight,
}: IconProps) {
  // Map abstract size to numeric pixel value
  const numericSize = typeof size === "number" ? size : SIZE_MAP[size] || 24;

  // Retrieve platform name mapping or fallback to name directly
  const platformNames = SYMBOL_MAP[name];
  const symbolName = platformNames
    ? Platform.select({
        ios: filled && platformNames.ios.indexOf(".fill") === -1 ? `${platformNames.ios}.fill` : platformNames.ios,
        android: platformNames.android,
        default: platformNames.web,
      })
    : name;

  return (
    <SymbolView
      name={symbolName as any}
      tintColor={color}
      size={numericSize}
      weight={weight}
      style={style}
    />
  );
}
