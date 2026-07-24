// src/layouts/splash_screen.tsx

import {
  Animated,
  ImageSourcePropType,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";

import { BackgroundLayer } from "@/components/core/background";
import { LoadingBar } from "@/components/core/loadingBar";
import { Logo } from "@/components/core/logo";
import { QuoteDisplay } from "@/components/core/quote";
import { createUseStyles } from "@/hooks/use_create_style";

interface SplashScreenProps {
  background: ImageSourcePropType;

  categoryLabel: string;
  quote: string;

  loadingText: string;
  loadingPercent: Animated.Value;

  overlayOpacity?: number;
  vignette?: boolean;

  style?: StyleProp<ViewStyle>;
}

export function SplashScreen({
  background,
  categoryLabel,
  quote,
  loadingText,
  loadingPercent,
  overlayOpacity = 0.45,
  style,
}: SplashScreenProps) {
  const styles = useStyles();

  return (
    <BackgroundLayer
      image={background}
      overlayOpacity={overlayOpacity}
      style={style}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Logo />
        </View>

        <View style={styles.main}>
          <QuoteDisplay
            categoryLabel={categoryLabel}
            quote={quote}
            textSize="mobileHeading"
            glow
          />
        </View>

        <View style={styles.footer}>
          <LoadingBar statusText={loadingText} progress={loadingPercent} />
        </View>
      </View>
    </BackgroundLayer>
  );
}

const useStyles = createUseStyles((theme) => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },

  header: {
    alignItems: "center",
  },

  main: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",
  },

  footer: {
    justifyContent: "flex-end",
  },
}));
