// src/components/core/logo.tsx

import { images } from "@/assets/images/image";
import { Image, ImageStyle, StyleProp } from "react-native";

export type LogoVariant = "default" | "compact";
export type LogoSize = "mobile" | "desktop";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  alt?: string;
  style?: StyleProp<ImageStyle>;
}

const LOGO_HEIGHT: Record<LogoSize, number> = {
  mobile: 120,
  desktop: 140,
};

export function Logo({
  variant = "default",
  size = "mobile",
  alt = "TRAINX Logo",
  style,
}: LogoProps) {
  return (
    <Image
      source={images.trainXLogo}
      accessibilityRole="image"
      accessibilityLabel={alt}
      resizeMode="contain"
      style={[
        {
          height: LOGO_HEIGHT[size],
          width: undefined,
          aspectRatio: 1,
        },
        style,
      ]}
    />
  );
}
