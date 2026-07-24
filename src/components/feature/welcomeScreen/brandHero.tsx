import React from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import { useTheme } from "@/hooks/use_theme";
import { Icon } from "../../core/icon";
import { Divider } from "../../core/divider";

export function BrandHero() {
  const { theme } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  // Responsive styles based on window width
  const headingFontSize = isDesktop ? 72 : 64;
  const headingLineHeight = isDesktop ? 72 : 64;

  const styles = StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    },
    iconBadge: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: theme.colors.primary.container, // #c3f400
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacing.lg, // 24px gap
    },
    headingContainer: {
      alignItems: "center",
    },
    headingLine1: {
      fontFamily: theme.typography.displayResponsive.fontFamily,
      fontSize: headingFontSize,
      lineHeight: headingLineHeight,
      fontWeight: theme.typography.displayResponsive.fontWeight as any,
      color: theme.colors.text.onSurface, // #e5e2e1
      textAlign: "center",
      textTransform: "uppercase",
    },
    headingLine2: {
      fontFamily: theme.typography.displayResponsive.fontFamily,
      fontSize: headingFontSize,
      lineHeight: headingLineHeight,
      fontWeight: theme.typography.displayResponsive.fontWeight as any,
      color: theme.colors.text.onSurface, // #e5e2e1
      textAlign: "center",
      textTransform: "uppercase",
    },
    highlightedText: {
      color: theme.colors.primary.container, // #c3f400
    },
    divider: {
      marginTop: theme.spacing.xxl, // 48px gap (space.lg in the spec = 48px)
    },
  });

  return (
    <View style={styles.container}>
      {/* Icon Badge */}
      <View style={styles.iconBadge} accessibilityRole="image" accessibilityLabel="TRAINX Icon Badge">
        <Icon
          name="bolt"
          size={36}
          color={theme.colors.primary.onPrimaryContainer} // #556d00
          filled={true}
        />
      </View>

      {/* Two-line Display Heading */}
      <View style={styles.headingContainer}>
        <Text style={styles.headingLine1}>WELCOME TO</Text>
        <Text style={styles.headingLine2}>
          TRAIN
          <Text style={styles.highlightedText}>X</Text>
        </Text>
      </View>

      {/* Intensity Divider */}
      <Divider
        direction="horizontal"
        variant="gradient"
        thickness={6}
        length={128}
        style={styles.divider}
      />
    </View>
  );
}
