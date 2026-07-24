import { useMemo } from "react";
import { StyleSheet } from "react-native";

import { useTheme } from "./use_theme";
import { darkTheme } from "@/core/theme/themes/dark_theme";

export function createUseStyles<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: typeof darkTheme) => T,
) {
  return function useStyles() {
    const { theme } = useTheme();

    return useMemo(() => {
      return StyleSheet.create(factory(theme));
    }, [theme]);
  };
}
