import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "@/hooks/use_theme";
import { Button } from "../../core/button";
import { Icon } from "../../core/icon";

export interface ActionButtonGroupProps {
  onSignUp: () => void;
  onSignIn: () => void;
  isSignUpLoading?: boolean;
  isSignInLoading?: boolean;
}

export function ActionButtonGroup({
  onSignUp,
  onSignIn,
  isSignUpLoading = false,
  isSignInLoading = false,
}: ActionButtonGroupProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      width: "100%",
      gap: theme.spacing.lg, // 24px vertical gap (space.md in the spec = 24px)
    },
  });

  return (
    <View style={styles.container}>
      {/* Primary Action: Sign Up */}
      <Button
        label="SIGN UP"
        variant="primary"
        loading={isSignUpLoading}
        onPress={onSignUp}
        iconLeft={
          <Icon
            name="person_add"
            size="md"
            color={theme.colors.primary.onPrimaryContainer} // #556d00
          />
        }
      />

      {/* Secondary Action: Sign In */}
      <Button
        label="SIGN IN"
        variant="outline"
        loading={isSignInLoading}
        onPress={onSignIn}
        iconLeft={
          <Icon
            name="login"
            size="md"
            color={theme.colors.text.onSurface} // #e5e2e1
          />
        }
      />
    </View>
  );
}
