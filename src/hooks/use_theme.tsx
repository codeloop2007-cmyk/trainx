// theme/ThemeProvider.tsx

import React, { createContext, ReactNode, useContext, useState } from "react";
import { darkTheme } from "@/core/theme/themes/dark_theme";

type ThemeMode = "dark" | "light";

interface ThemeContextType {
  theme: typeof darkTheme;
  mode: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
  initialMode?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = "dark",
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialMode);

  const toggleTheme = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const theme = mode === "dark" ? darkTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
