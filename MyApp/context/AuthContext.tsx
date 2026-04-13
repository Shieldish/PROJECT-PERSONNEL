import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/storageKeys";
import { AuthContextValue, AuthSession } from "./types";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadSession() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
        if (raw) setSession(JSON.parse(raw) as AuthSession);
      } catch {
        // parsing failed — leave session null
      } finally {
        setIsLoading(false);
      }
    }
    loadSession();
  }, []);

  async function signIn(newSession: AuthSession): Promise<void> {
    await AsyncStorage.setItem(
      STORAGE_KEYS.AUTH_SESSION,
      JSON.stringify(newSession),
    );
    setSession(newSession);
  }

  async function signOut(): Promise<void> {
    // Clear every app key from storage
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.AUTH_SESSION,
      STORAGE_KEYS.NOTIFICATIONS,
    ]);
    setSession(null);
    router.replace("/(auth)/login");
  }

  return (
    <AuthContext.Provider value={{ session, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
