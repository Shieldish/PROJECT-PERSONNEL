import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { Colors } from "../constants/theme";
import type { ThemeContextValue } from "./types";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export type FontSizeScale = "small" | "medium" | "large";

export const FONT_SCALE: Record<FontSizeScale, number> = {
  small: 0.85,
  medium: 1,
  large: 1.2,
};

export async function syncThemeFromServer(
  token: string,
  setColorScheme: (scheme: "light" | "dark") => Promise<void>,
): Promise<void> {
  try {
    const response = await fetch(`${BASE_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) {
      const data = await response.json();
      if (data.theme === "light" || data.theme === "dark") {
        await setColorScheme(data.theme);
      }
    }
  } catch {
    // silently ignore
  }
}

interface ExtendedThemeContextValue extends ThemeContextValue {
  fontSizeScale: FontSizeScale;
  setFontSizeScale: (scale: FontSizeScale) => Promise<void>;
}

const ThemeContext = createContext<ExtendedThemeContextValue | undefined>(
  undefined,
);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorScheme, setColorSchemeState] = useState<"light" | "dark">(() =>
    Appearance.getColorScheme() === "dark" ? "dark" : "light",
  );
  const [fontSizeScale, setFontSizeScaleState] =
    useState<FontSizeScale>("medium");

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEYS.THEME).then((stored) => {
      if (stored === "light" || stored === "dark") setColorSchemeState(stored);
    });
    AsyncStorage.getItem(STORAGE_KEYS.FONT_SIZE).then((stored) => {
      if (stored === "small" || stored === "medium" || stored === "large") {
        setFontSizeScaleState(stored);
      }
    });
  }, []);

  const setColorScheme = async (scheme: "light" | "dark") => {
    setColorSchemeState(scheme);
    await AsyncStorage.setItem(STORAGE_KEYS.THEME, scheme);
  };

  const setFontSizeScale = async (scale: FontSizeScale) => {
    setFontSizeScaleState(scale);
    await AsyncStorage.setItem(STORAGE_KEYS.FONT_SIZE, scale);
  };

  return (
    <ThemeContext.Provider
      value={{
        colorScheme,
        colors: Colors[colorScheme],
        setColorScheme,
        fontSizeScale,
        setFontSizeScale,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ExtendedThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
