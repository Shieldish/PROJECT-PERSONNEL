import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BorderRadius, FontSize, Spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { FontSizeScale, useTheme } from "../context/ThemeContext";

// ─── Reusable section / row components ───────────────────────────────────────

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.primary }]}>
        {title.toUpperCase()}
      </Text>
      <View
        style={[
          styles.sectionCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

function Row({
  icon,
  label,
  sublabel,
  right,
  onPress,
  danger,
  last,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  sublabel?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.row,
        !last && {
          borderBottomWidth: 1,
          borderBottomColor: colors.borderLight,
        },
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.6 : 1}
      disabled={!onPress && !right}
    >
      <View
        style={[
          styles.rowIcon,
          {
            backgroundColor: danger
              ? colors.danger + "20"
              : colors.primary + "18",
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={18}
          color={danger ? colors.danger : colors.primary}
        />
      </View>
      <View style={styles.rowText}>
        <Text
          style={[
            styles.rowLabel,
            { color: danger ? colors.danger : colors.text },
          ]}
        >
          {label}
        </Text>
        {sublabel ? (
          <Text style={[styles.rowSublabel, { color: colors.textMuted }]}>
            {sublabel}
          </Text>
        ) : null}
      </View>
      {right ??
        (onPress ? (
          <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
        ) : null)}
    </TouchableOpacity>
  );
}

function ToggleRow({
  icon,
  label,
  sublabel,
  value,
  onChange,
  last,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  sublabel?: string;
  value: boolean;
  onChange: (v: boolean) => void;
  last?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Row
      icon={icon}
      label={label}
      sublabel={sublabel}
      last={last}
      right={
        <Switch
          value={value}
          onValueChange={onChange}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={Platform.OS === "android" ? colors.surface : undefined}
        />
      }
    />
  );
}

// ─── Font size picker ─────────────────────────────────────────────────────────

function FontSizePicker() {
  const { colors, fontSizeScale, setFontSizeScale } = useTheme();
  const options: { label: string; value: FontSizeScale }[] = [
    { label: "S", value: "small" },
    { label: "M", value: "medium" },
    { label: "L", value: "large" },
  ];
  return (
    <View style={styles.fontPicker}>
      {options.map((opt) => {
        const active = fontSizeScale === opt.value;
        return (
          <TouchableOpacity
            key={opt.value}
            style={[
              styles.fontOption,
              {
                backgroundColor: active
                  ? colors.primary
                  : colors.inputBackground,
                borderColor: active ? colors.primary : colors.border,
              },
            ]}
            onPress={() => setFontSizeScale(opt.value)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.fontOptionText,
                { color: active ? "#fff" : colors.textSecondary },
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── Main screen ─────────────────────────────────────────────────────────────

export default function SettingsScreen() {
  const { colors, colorScheme, setColorScheme } = useTheme();
  const { settings, permissionGranted, updateSettings, requestPermission } =
    useNotifications();
  const { signOut } = useAuth();
  const router = useRouter();

  async function handleEnableNotifications(value: boolean) {
    if (value && !permissionGranted) {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert(
          "Permission required",
          "Enable notifications in your device settings to receive alerts.",
        );
        return;
      }
    }
    await updateSettings({ enabled: value });
  }

  async function handleLogout() {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: signOut,
      },
    ]);
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Settings
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Appearance ── */}
        <Section title="Appearance">
          <ToggleRow
            icon="moon-outline"
            label="Dark Mode"
            sublabel={colorScheme === "dark" ? "On" : "Off"}
            value={colorScheme === "dark"}
            onChange={(v) => setColorScheme(v ? "dark" : "light")}
          />
          <Row
            icon="text-outline"
            label="Font Size"
            sublabel={`Current: ${useTheme().fontSizeScale}`}
            last
            right={<FontSizePicker />}
          />
        </Section>

        {/* ── Notifications ── */}
        <Section title="Notifications">
          <ToggleRow
            icon="notifications-outline"
            label="Enable Notifications"
            sublabel={!permissionGranted ? "Permission not granted" : undefined}
            value={settings.enabled}
            onChange={handleEnableNotifications}
          />
          <ToggleRow
            icon="chatbubble-outline"
            label="Messages"
            value={settings.messages}
            onChange={(v) => updateSettings({ messages: v })}
          />
          <ToggleRow
            icon="heart-outline"
            label="Likes"
            value={settings.likes}
            onChange={(v) => updateSettings({ likes: v })}
          />
          <ToggleRow
            icon="chatbubbles-outline"
            label="Comments"
            value={settings.comments}
            onChange={(v) => updateSettings({ comments: v })}
          />
          <ToggleRow
            icon="person-add-outline"
            label="New Followers"
            value={settings.follows}
            onChange={(v) => updateSettings({ follows: v })}
          />
          <ToggleRow
            icon="volume-high-outline"
            label="Sound"
            value={settings.sound}
            onChange={(v) => updateSettings({ sound: v })}
          />
          <ToggleRow
            icon="phone-portrait-outline"
            label="Vibration"
            value={settings.vibration}
            onChange={(v) => updateSettings({ vibration: v })}
            last
          />
        </Section>

        {/* ── Privacy ── */}
        <Section title="Privacy & Security">
          <Row
            icon="lock-closed-outline"
            label="Change Password"
            onPress={() => Alert.alert("Coming soon")}
          />
          <Row
            icon="eye-off-outline"
            label="Private Account"
            onPress={() => Alert.alert("Coming soon")}
          />
          <Row
            icon="shield-checkmark-outline"
            label="Blocked Users"
            onPress={() => Alert.alert("Coming soon")}
            last
          />
        </Section>

        {/* ── Account ── */}
        <Section title="Account">
          <Row
            icon="help-circle-outline"
            label="Help & Support"
            onPress={() => Alert.alert("Coming soon")}
          />
          <Row
            icon="information-circle-outline"
            label="About LEGEDE"
            onPress={() => Alert.alert("Coming soon")}
          />
          <Row
            icon="log-out-outline"
            label="Log Out"
            danger
            onPress={handleLogout}
            last
          />
        </Section>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  backBtn: { width: 40, alignItems: "flex-start" },
  headerTitle: { fontSize: FontSize.lg, fontWeight: "700" },
  scroll: { paddingTop: Spacing.md },
  section: { marginBottom: Spacing.lg, paddingHorizontal: Spacing.lg },
  sectionTitle: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
    marginLeft: 4,
  },
  sectionCard: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    gap: Spacing.md,
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  rowText: { flex: 1 },
  rowLabel: { fontSize: FontSize.md, fontWeight: "500" },
  rowSublabel: { fontSize: FontSize.xs, marginTop: 2 },
  fontPicker: { flexDirection: "row", gap: 6 },
  fontOption: {
    width: 34,
    height: 34,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fontOptionText: { fontSize: 13, fontWeight: "700" },
});
