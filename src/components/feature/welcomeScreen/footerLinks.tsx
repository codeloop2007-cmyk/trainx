import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/use_theme";
import { TextLink } from "../../core/textLink";
import { Icon } from "../../core/icon";

export interface FooterLinksProps {
  onTermsPress: () => void;
  onPrivacyPress: () => void;
}

export function FooterLinks({ onTermsPress, onPrivacyPress }: FooterLinksProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      alignItems: "center",
      width: "100%",
      gap: theme.spacing.lg, // 24px gap between legal links and tagline (space.gutter in spec = 24px)
    },
    legalLinkRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm, // 12px gap between link -> dot -> link (giving 24px spacing total separating links)
    },
    dot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: theme.colors.border.variant, // #444933
    },
    taglineRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.sm, // 12px gap between tagline text and flanking icons
      opacity: 0.2, // 20% opacity on tagline row
    },
    taglineText: {
      ...theme.typography.labelCaps,
      color: theme.colors.text.onSurface, // #e5e2e1
      textAlign: "center",
    },
  });

  return (
    <View style={styles.container}>
      {/* Legal Links Row */}
      <View style={styles.legalLinkRow}>
        <TextLink label="Terms of Service" onPress={onTermsPress} />
        <View style={styles.dot} />
        <TextLink label="Privacy Policy" onPress={onPrivacyPress} />
      </View>

      {/* Tagline Row */}
      <View style={styles.taglineRow}>
        <Icon
          name="fitness_center"
          size="sm"
          color={theme.colors.text.onSurface}
        />
        <Text style={styles.taglineText}>BUILT FOR PERFORMANCE</Text>
        <Icon
          name="timer"
          size="sm"
          color={theme.colors.text.onSurface}
        />
      </View>
    </View>
  );
}
