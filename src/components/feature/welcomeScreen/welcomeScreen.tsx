import React from "react";
import { View, useWindowDimensions, Platform } from "react-native";
import Animated, { FadeInUp, Easing } from "react-native-reanimated";
import { useTheme } from "@/hooks/use_theme";
import { createUseStyles } from "@/hooks/use_create_style";
import { Divider } from "../../core/divider";
import { BrandHero } from "./brandHero";
import { ActionButtonGroup } from "./actionButtonGroup";
import { FooterLinks } from "./footerLinks";

export interface WelcomeScreenProps {
  onSignUp: () => void;
  onSignIn: () => void;
  onTerms: () => void;
  onPrivacy: () => void;
  isSignUpLoading?: boolean;
  isSignInLoading?: boolean;
}

export function WelcomeScreen({
  onSignUp,
  onSignIn,
  onTerms,
  onPrivacy,
  isSignUpLoading = false,
  isSignInLoading = false,
}: WelcomeScreenProps) {
  const { theme } = useTheme();
  const { width } = useWindowDimensions();

  const isDesktop = width >= 768;
  const styles = useStyles();

  // Easing function: cubic-bezier(0.16, 1, 0.3, 1)
  const customEntering = (delay: number) => {
    return FadeInUp.duration(800)
      .delay(delay)
      .easing(Easing.bezier(0.16, 1, 0.3, 1));
  };

  const canvasStyle = [
    styles.canvas,
    {
      paddingHorizontal: isDesktop
        ? theme.spacing.marginDesktop
        : theme.spacing.marginMobile,
    },
  ];

  return (
    <View style={styles.viewport}>
      {/* 1. Background Container Decoratives */}

      {/* Top Edge Gradient Bar (1px thickness) */}
      <Divider
        direction="horizontal"
        variant="gradient"
        thickness={1}
        style={styles.topGradientBar}
      />

      {/* Decorative Vertical Accent Lines (Hidden on Mobile) */}
      {isDesktop && (
        <>
          <Divider
            direction="vertical"
            variant="solid"
            thickness={1}
            color="rgba(68, 73, 51, 0.1)" // outline.variant with 10% opacity
            style={styles.verticalLineLeft}
          />
          <Divider
            direction="vertical"
            variant="solid"
            thickness={1}
            color="rgba(68, 73, 51, 0.1)" // outline.variant with 10% opacity
            style={styles.verticalLineRight}
          />
        </>
      )}

      {/* 2. Main Content Canvas */}
      <View style={canvasStyle}>
        {/* Brand Hero Section (Entrance animation delay: 0ms) */}
        <Animated.View entering={customEntering(0)} style={styles.sectionHero}>
          <BrandHero />
        </Animated.View>

        {/* Action Button Group Section (Entrance animation delay: 200ms) */}
        <Animated.View
          entering={customEntering(200)}
          style={styles.sectionActions}
        >
          <ActionButtonGroup
            onSignUp={onSignUp}
            onSignIn={onSignIn}
            isSignUpLoading={isSignUpLoading}
            isSignInLoading={isSignInLoading}
          />
        </Animated.View>

        {/* Footer Section (Entrance animation delay: 400ms) */}
        <Animated.View
          entering={customEntering(400)}
          style={styles.sectionFooter}
        >
          <FooterLinks onTermsPress={onTerms} onPrivacyPress={onPrivacy} />
        </Animated.View>
      </View>
    </View>
  );
}

const useStyles = createUseStyles((theme) => ({
  viewport: {
    flex: 1,
    width: "100%",
    minHeight: 884,
    backgroundColor: theme.colors.background.primary, // #131313
    overflow: "hidden",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      web: {
        height: "100vh" as any,
      },
    }),
  },
  topGradientBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: theme.zIndex.header,
  },
  verticalLineLeft: {
    position: "absolute",
    top: theme.spacing.lg, // 24px (space.md in the spec)
    bottom: theme.spacing.lg, // 24px (space.md in the spec)
    left: theme.spacing.xxxl, // 64px from the left edge
  },
  verticalLineRight: {
    position: "absolute",
    top: theme.spacing.lg,
    bottom: theme.spacing.lg,
    right: theme.spacing.xxxl, // 64px from the right edge
  },
  canvas: {
    width: "100%",
    maxWidth: 512, // max-width lg (~512px)
    alignItems: "center",
    justifyContent: "center",
    zIndex: theme.zIndex.content,
  },
  sectionHero: {
    width: "100%",
    marginBottom: theme.spacing.huge, // 80px vertical gap (space.xl in the spec)
  },
  sectionActions: {
    width: "100%",
    marginBottom: theme.spacing.huge, // 80px vertical gap (space.xl in the spec)
  },
  sectionFooter: {
    width: "100%",
  },
}));
