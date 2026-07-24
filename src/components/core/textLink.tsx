import { GestureResponderEvent, Text, TextStyle } from "react-native";
import React from "react";
import { Pressable } from "react-native";

import { createUseStyles } from "@/hooks/use_create_style";

type TextLinkSize = "sm";

interface TextLinkProps {
  label: string;

  onPress?: (event: GestureResponderEvent) => void;

  size?: TextLinkSize;

  disabled?: boolean;

  color?: TextStyle["color"];
}

export function TextLink({
  label,
  onPress,
  size = "sm",
  disabled = false,
  color,
}: TextLinkProps) {
  const styles = useTextLinkStyles();

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {({ hovered }) => (
        <Text
          style={[styles.label, hovered && styles.hover, color && { color }]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const useTextLinkStyles = createUseStyles((theme) => ({
  container: {
    alignSelf: "flex-start",
  },

  pressed: {
    opacity: theme.opacity.medium,
  },

  disabled: {
    opacity: theme.opacity.disabled,
  },

  label: {
    ...theme.typography.labelMicro,
    color: theme.colors.text.onSurfaceVariant,
  },

  hover: {
    color: theme.colors.primary.container,
  },
}));
