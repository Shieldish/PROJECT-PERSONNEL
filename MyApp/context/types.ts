import { Colors } from "../constants/theme";

export interface AuthSession {
  userId: string;
  token: string;
  email: string;
}

export interface AuthContextValue {
  session: AuthSession | null;
  isLoading: boolean;
  signIn: (session: AuthSession) => Promise<void>;
  signOut: () => Promise<void>;
}

export interface ThemeContextValue {
  colorScheme: "light" | "dark";
  setColorScheme: (scheme: "light" | "dark") => Promise<void>;
  colors: typeof Colors.light;
}
