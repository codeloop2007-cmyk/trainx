import { createUseStyles } from "@/hooks/use_create_style";
import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  Text,
  View,
} from "react-native";
import { Pressable } from "react-native";

export type ButtonVariant = "primary" | "outline";
export type ButtonSize = "lg";

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
}

export function Button({
  label,
  variant = "primary",
  size = "lg",
  disabled = false,
  loading = false,
  iconLeft,
  onPress,
}: ButtonProps) {
  const styles = useButtonStyles();
  const isDisabled = disabled || loading;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed, hovered }) => [
        styles.button,
        variant === "primary" ? styles.primary : styles.outline,
        pressed && styles.pressed,
        hovered &&
          (variant === "primary" ? styles.primaryHover : styles.outlineHover),
        isDisabled && styles.disabled,
      ]}
    >
      {loading && (
        <ActivityIndicator
          style={styles.loader}
          color={
            variant === "primary"
              ? styles.labelPrimary.color
              : styles.labelOutline.color
          }
        />
      )}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          opacity: loading ? 0 : 1,
        }}
      >
        {iconLeft}

        <Text
          style={[
            styles.label,
            variant === "primary" ? styles.labelPrimary : styles.labelOutline,
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export const useButtonStyles = createUseStyles((theme) => ({
  button: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.xs, // 8px internal gap
    borderRadius: theme.radius.default, // 16px border-radius
    paddingVertical: theme.spacing.lg, // 24px vertical padding
    paddingHorizontal: theme.spacing.xxl, // 48px horizontal padding
  },

  primary: {
    backgroundColor: theme.colors.primary.container,
  },

  outline: {
    backgroundColor: "transparent",
    borderWidth: theme.borderWidth.medium, // 2px border width
    borderColor: theme.colors.text.onSurface, // #e5e2e1
  },

  disabled: {
    opacity: 0.5,
  },

  pressed: {
    transform: [{ scale: 0.95 }],
  },

  primaryHover: {
    shadowColor: theme.colors.primary.container,
    shadowOpacity: 0.20,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 4,
  },

  outlineHover: {
    backgroundColor: "rgba(229, 226, 225, 0.05)", // onSurface with 5% opacity
  },

  label: {
    ...theme.typography.labelCaps,
    flexShrink: 1,
  },

  labelPrimary: {
    color: theme.colors.primary.onPrimaryContainer, // #556d00
  },

  labelOutline: {
    color: theme.colors.text.onSurface, // #e5e2e1
  },

  loader: {
    position: "absolute",
  },
}));

