/**
 * LEGEDE App Theme
 * Green (Trust + Growth) color scheme for social/chat app
 */

import { Platform } from "react-native";

export const Colors = {
  light: {
    primary: "#0FA958",
    primaryLight: "#2ECC71",
    primaryDark: "#0B8A45",
    secondary: "#F4C430",
    secondaryLight: "#FFD966",
    tertiary: "#1E1E2F",
    background: "#F5F7FA",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    card: "#FFFFFF",
    text: "#1E1E2F",
    textSecondary: "#6B7280",
    textMuted: "#9CA3AF",
    border: "#E5E7EB",
    borderLight: "#F3F4F6",
    tint: "#0FA958",
    icon: "#6B7280",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: "#0FA958",
    inputBackground: "#F3F4F6",
    danger: "#EF4444",
    online: "#22C55E",
    shadow: "rgba(0,0,0,0.08)",
  },
  dark: {
    primary: "#0FA958",
    primaryLight: "#2ECC71",
    primaryDark: "#0B8A45",
    secondary: "#F4C430",
    secondaryLight: "#FFD966",
    tertiary: "#1E1E2F",
    background: "#000000",
    surface: "#1A1A2E",
    surfaceElevated: "#222240",
    card: "#1E1E35",
    text: "#F0F0F5",
    textSecondary: "#A0A0B8",
    textMuted: "#6B6B85",
    border: "#2A2A45",
    borderLight: "#222240",
    tint: "#0FA958",
    icon: "#8888A5",
    tabIconDefault: "#6B6B85",
    tabIconSelected: "#0FA958",
    inputBackground: "#222240",
    danger: "#EF4444",
    online: "#22C55E",
    shadow: "rgba(0,0,0,0.3)",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  hero: 40,
};

export const Fonts = Platform.select({
  ios: {
    sans: "System",
    sansBold: "System",
    serif: "Georgia",
    mono: "Menlo",
  },
  default: {
    sans: "normal",
    sansBold: "normal",
    serif: "serif",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    sansBold:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
