// src/components/core/quote_display.tsx

import { StyleProp, Text, TextStyle, View, ViewStyle } from "react-native";

import { createUseStyles } from "@/hooks/use_create_style";

export type QuoteDisplayTextSize = "mobileHeading" | "desktopDisplay";

interface QuoteDisplayProps {
  categoryLabel: string;
  quote: string;
  textSize?: QuoteDisplayTextSize;
  glow?: boolean;
  style?: StyleProp<ViewStyle>;
  quoteStyle?: StyleProp<TextStyle>;
}

export function QuoteDisplay({
  categoryLabel,
  quote,
  textSize = "mobileHeading",
  glow = false,
  style,
  quoteStyle,
}: QuoteDisplayProps) {
  const styles = useStyles();

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{categoryLabel.toUpperCase()}</Text>

      <Text
        style={[
          styles.quote,
          textSize === "mobileHeading"
            ? styles.mobileHeading
            : styles.desktopDisplay,
          quoteStyle,
        ]}
      >
        "{quote}"
      </Text>
    </View>
  );
}

const useStyles = createUseStyles((theme) => ({
  container: {
    alignItems: "center",
  },

  label: {
    ...theme.typography.labelCaps,
    color: theme.colors.primary.container, // Fixed: was theme.colors.textSecondary (doesn't exist); matches original lime accent #c3f400
    textAlign: "center",
    textTransform: "uppercase", // Added: labelCaps doesn't include transform; required for "CORE DISCIPLINE"
    marginBottom: theme.spacing.xs, // Fixed: was theme.spacing.md (16px); original splash uses space-y-sm (12px gap between label and quote)
  },

  quote: {
    color: theme.colors.primary.default, // Fixed: was theme.colors.text (doesn't exist); original uses white (#ffffff)
    textAlign: "center",
    textTransform: "uppercase",
  },

  mobileHeading: {
    ...theme.typography.headlineLgMobile, // 32px Anton
  },

  desktopDisplay: {
    ...theme.typography.display, // 72px Anton
  },
}));
