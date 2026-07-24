// src/components/core/background_layer.tsx

import { createUseStyles } from "@/hooks/use_create_style";
import React from "react";
import {
  ImageBackground,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

interface BackgroundLayerProps {
  image: ImageSourcePropType;
  overlayOpacity?: number;
  vignette?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function BackgroundLayer({
  image,
  overlayOpacity = 0.5,
  vignette = false,
  children,
  style,
}: BackgroundLayerProps) {
  const styles = useStyles();

  return (
    <ImageBackground
      source={image}
      resizeMode="cover"
      style={[styles.container, style]}
    >
      <View
        style={[
          styles.overlay,
          {
            opacity: overlayOpacity,
          },
        ]}
      />

      {vignette && <View style={styles.vignette} />}

      <View style={styles.content}>{children}</View>
    </ImageBackground>
  );
}

const useStyles = createUseStyles((theme) => ({
  container: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.overlay.dark, // Fixed: was theme.colors.background (would be solid black, not overlay)
  },

  vignette: {
    ...StyleSheet.absoluteFill,
    // Fixed: backgroundImage instead of backgroundColor since vignette is a gradient
    backgroundImage: theme.colors.overlay.vignette, // Radial gradient overlay
  },

  content: {
    flex: 1,
    zIndex: theme.zIndex.content, // Added: ensure content sits above background/overlay layers
  },
}));
