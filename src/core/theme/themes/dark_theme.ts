// Design Tokens extracted from the TAINX Splash Screen and extended for complete application coverage

// ============================================================
// TYPOGRAPHY
// ============================================================
const typography = {
  labelCapsSm: {
    fontFamily: "JetBrains Mono",
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 12,
    letterSpacing: 0.2,
  },
  displayResponsive: {
    fontFamily: "Anton",
    fontSize: 64, // Mobile default
    fontWeight: "400",
    lineHeight: 64,
    letterSpacing: 0.02,
    desktopSize: 72,
    desktopLineHeight: 72,
  },
  display: {
    fontFamily: "Anton",
    fontSize: 72,
    fontWeight: "400",
    lineHeight: 72,
    letterSpacing: 0.02,
  },
  headlineLg: {
    fontFamily: "Anton",
    fontSize: 48,
    fontWeight: "400",
    lineHeight: 52,
    letterSpacing: 0.02,
  },
  headlineLgMobile: {
    fontFamily: "Anton",
    fontSize: 32,
    fontWeight: "400",
    lineHeight: 36,
    letterSpacing: 0.02,
  },
  headlineMd: {
    fontFamily: "Anton",
    fontSize: 24,
    fontWeight: "400",
    lineHeight: 28,
    letterSpacing: 0.04,
  },
  headlineSm: {
    fontFamily: "Anton",
    fontSize: 20,
    fontWeight: "400",
    lineHeight: 24,
    letterSpacing: 0.04,
  },
  bodyLg: {
    fontFamily: "Be Vietnam Pro",
    fontSize: 18,
    fontWeight: "500",
    lineHeight: 28,
  },
  bodyMd: {
    fontFamily: "Be Vietnam Pro",
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
  },
  bodySm: {
    fontFamily: "Be Vietnam Pro",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  bodyXs: {
    fontFamily: "Be Vietnam Pro",
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 16,
  },
  labelCaps: {
    fontFamily: "JetBrains Mono",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  labelCapsLg: {
    fontFamily: "JetBrains Mono",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMicro: {
    fontFamily: "JetBrains Mono",
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 12,
    letterSpacing: 0.2,
  },
} as const;

// ============================================================
// COLORS
// ============================================================
const colors = {
  background: {
    primary: "#131313",
    secondary: "#0e0e0e",
    dim: "#131313",
    bright: "#3a3939",
  },
  surface: {
    default: "#131313",
    container: "#201f1f",
    containerLow: "#1c1b1b",
    containerLowest: "#0e0e0e",
    containerHigh: "#2a2a2a",
    containerHighest: "#353534",
    variant: "#353534",
    bright: "#3a3939",
    dim: "#131313",
  },
  primary: {
    default: "#ffffff",
    container: "#c3f400",
    fixed: "#c3f400",
    fixedDim: "#abd600",
    onPrimary: "#283500",
    onPrimaryContainer: "#556d00",
    onPrimaryFixed: "#161e00",
    onPrimaryFixedVariant: "#3c4d00",
  },
  secondary: {
    default: "#ffb59a",
    container: "#ff5e07",
    fixed: "#ffdbce",
    fixedDim: "#ffb59a",
    onSecondary: "#5a1b00",
    onSecondaryContainer: "#531900",
    onSecondaryFixed: "#370e00",
    onSecondaryFixedVariant: "#802a00",
  },
  tertiary: {
    default: "#ffffff",
    container: "#e5e2e1",
    fixed: "#e5e2e1",
    fixedDim: "#c8c6c5",
    onTertiary: "#313030",
    onTertiaryContainer: "#656464",
    onTertiaryFixed: "#1c1b1b",
    onTertiaryFixedVariant: "#474746",
  },
  text: {
    primary: "#e5e2e1",
    onBackground: "#e5e2e1",
    onSurface: "#e5e2e1",
    onSurfaceVariant: "#c4c9ac",
    inverse: "#313030",
    inverseOnSurface: "#313030",
    accent: "#c3f400",
    muted: "rgba(228, 226, 225, 0.6)",
  },
  border: {
    default: "#8e9379",
    variant: "#444933",
    subtle: "rgba(228, 226, 225, 0.12)",
  },
  state: {
    error: "#ffb4ab",
    errorContainer: "#93000a",
    onError: "#690005",
    onErrorContainer: "#ffdad6",
    success: "#abd600",
    warning: "#ffb59a",
    disabled: "rgba(228, 226, 225, 0.38)",
  },
  overlay: {
    dark: "rgba(0, 0, 0, 0.6)",
    darker: "rgba(0, 0, 0, 0.8)",
    vignette:
      "radial-gradient(circle, transparent 20%, rgba(10, 10, 10, 0.8) 100%)",
    shimmer: "rgba(255, 255, 255, 0.4)",
  },
  inverse: {
    surface: "#e5e2e1",
    primary: "#506600",
    onSurface: "#313030",
  },
} as const;

// ============================================================
// SPACING
// ============================================================
const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  huge: 80,
  marginMobile: 16,
  marginDesktop: 64,
  gutter: 24,
} as const;

// ============================================================
// RADIUS
// ============================================================
const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  default: 16,
  lg: 32,
  xl: 48,
  full: 9999,
} as const;

// ============================================================
// SHADOW / ELEVATION
// ============================================================
const shadow = {
  glow: {
    primary: "0px 8px 16px rgba(195, 244, 0, 0.2)", // Button hover
    secondary: "0px 0px 80px rgba(255, 94, 7, 0.1)", // Decorative blur
    textSubtle: "0 0 20px rgba(195, 244, 0, 0.3)",
    textStrong: "0 0 30px rgba(195, 244, 0, 0.5)",
  },

  // ADD: Decorative blur effects
  blur: {
    decorative: "0px 0px 80px rgba(195, 244, 0, 0.2)", // Top-right glow
    secondary: "0px 0px 80px rgba(255, 94, 7, 0.1)", // Bottom-left glow
  },
  none: "none",
  xs: "0px 1px 2px rgba(0, 0, 0, 0.3)",
  sm: "0px 2px 4px rgba(0, 0, 0, 0.4)",
  md: "0px 4px 8px rgba(0, 0, 0, 0.5)",
  lg: "0px 8px 16px rgba(0, 0, 0, 0.6)",
  xl: "0px 12px 24px rgba(0, 0, 0, 0.7)",
  xxl: "0px 16px 32px rgba(0, 0, 0, 0.8)",
  textGlow: "0 0 20px rgba(195, 244, 0, 0.3)",
  textGlowStrong: "0 0 30px rgba(195, 244, 0, 0.5)",
  drop: "0px 25px 25px rgba(0, 0, 0, 0.15)",
  dropStrong: "0px 35px 35px rgba(0, 0, 0, 0.35)",
  inner: "inset 0px 2px 4px rgba(0, 0, 0, 0.3)",
} as const;

// ============================================================
// DURATION / TIMING
// ============================================================
const duration = {
  instant: 0,
  fast: 100,
  faster: 150,
  normal: 300,
  moderate: 400,
  slow: 500,
  slower: 700,
  slowest: 1000,
  loadingSimulation: 2500,
} as const;

// ============================================================
// EASING
// ============================================================
const easing = {
  linear: "linear",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  decelerate: "cubic-bezier(0.0, 0.0, 0.2, 1)",
  accelerate: "cubic-bezier(0.4, 0.0, 1, 1)",
  standard: "cubic-bezier(0.4, 0.0, 0.2, 1)",
  shimmer: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

// ============================================================
// Z-INDEX
// ============================================================
const zIndex = {
  base: 0,
  background: 0,
  content: 10,
  header: 20,
  overlay: 30,
  modal: 40,
  tooltip: 50,
  toast: 60,
  loader: 70,
} as const;

// ============================================================
// OPACITY
// ============================================================
const opacity = {
  transparent: 0,
  subtle: 0.1,
  light: 0.2,
  muted: 0.4,
  medium: 0.6,
  heavy: 0.8,
  solid: 1,
  disabled: 0.38,
  hover: 0.08,
  focus: 0.12,
  pressed: 0.16,
  dragged: 0.24,
} as const;

// ============================================================
// BORDER WIDTH
// ============================================================
const borderWidth = {
  none: 0,
  thin: 1,
  medium: 2,
  thick: 4,
  heavy: 8,
} as const;

// ============================================================
// COMPLETE DARK THEME
// ============================================================
export const darkTheme = {
  colors,
  typography,
  spacing,
  radius,
  shadow,
  duration,
  easing,
  zIndex,
  opacity,
  borderWidth,
} as const;

// Type exports for TypeScript consumers
export type ThemeColors = typeof colors;
export type ThemeTypography = typeof typography;
export type ThemeSpacing = typeof spacing;
export type ThemeRadius = typeof radius;
export type ThemeShadow = typeof shadow;
export type ThemeDuration = typeof duration;
export type ThemeEasing = typeof easing;
export type ThemeZIndex = typeof zIndex;
export type ThemeOpacity = typeof opacity;
export type ThemeBorderWidth = typeof borderWidth;
export type Theme = typeof darkTheme;
