import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import SettingsBottomSheet from "../../components/SettingsBottomSheet";
import { useTheme } from "../../context/ThemeContext";

export default function WelcomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [settingsVisible, setSettingsVisible] = useState(false);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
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

      {/* Logo + tagline */}
      <View style={styles.hero}>
        <Text style={[styles.logo, { color: colors.primary }]}>LEGEDE</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>
          Connect. Share. Belong.
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <PrimaryButton
          title="Get Started"
          onPress={() => router.push("/(auth)/onboarding")}
        />
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.7}
        >
          <Text style={[styles.loginText, { color: colors.primary }]}>
            Log In
          </Text>
        </TouchableOpacity>
      </View>

      <SettingsBottomSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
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
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  logo: {
    fontSize: 52,
    fontWeight: "800",
    letterSpacing: 4,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 16,
    letterSpacing: 0.5,
  },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 12,
  },
  loginButton: {
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  loginText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
