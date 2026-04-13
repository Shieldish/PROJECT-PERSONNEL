import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import AuthInput from "../../components/AuthInput";
import ErrorBanner from "../../components/ErrorBanner";
import PrimaryButton from "../../components/PrimaryButton";
import SettingsBottomSheet from "../../components/SettingsBottomSheet";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { login } from "../../services/authService";

interface FormErrors {
  email?: string;
  password?: string;
  network?: string;
}

export default function LoginScreen() {
  const { colors } = useTheme();
  const { signIn } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  function validate(): boolean {
    const next: FormErrors = {};
    if (!email.trim()) next.email = "Email is required";
    if (!password) next.password = "Password is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const session = await login(email.trim(), password);
      await signIn(session);
      router.replace("/(tabs)");
    } catch (err) {
      const msg = err instanceof Error ? err.message : null;
      setErrors({ network: msg || "Something went wrong. Please try again." });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      {/* Settings icon */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => setSettingsVisible(true)}
          style={styles.settingsButton}
          accessibilityLabel="Open settings"
        >
          <Text style={[styles.settingsIcon, { color: colors.icon }]}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Network error banner */}
      <ErrorBanner
        message={errors.network}
        onDismiss={() => setErrors((e) => ({ ...e, network: undefined }))}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>
            Welcome back
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Log in to your LEGEDE account
          </Text>

          <View style={styles.form}>
            <AuthInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="you@example.com"
            />

            <AuthInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              secureTextEntry
              placeholder="••••••••"
            />

            <View style={styles.buttonWrapper}>
              <PrimaryButton
                title="Log In"
                onPress={handleSubmit}
                isLoading={isLoading}
                disabled={isLoading}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/(auth)/register")}
            style={styles.registerLink}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.registerText, { color: colors.textSecondary }]}
            >
              Don't have an account?{" "}
              <Text style={{ color: colors.primary, fontWeight: "600" }}>
                Register
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <SettingsBottomSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    alignItems: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  settingsButton: {
    padding: 8,
  },
  settingsIcon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 32,
  },
  form: {
    gap: 12,
  },
  buttonWrapper: {
    marginTop: 8,
  },
  registerLink: {
    marginTop: 24,
    alignItems: "center",
  },
  registerText: {
    fontSize: 14,
  },
});
