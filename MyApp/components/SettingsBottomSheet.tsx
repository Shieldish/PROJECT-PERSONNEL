import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
    Modal,
    PanResponder,
    Platform,
    Pressable,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

interface SettingsBottomSheetProps {
  visible: boolean;
  onClose: () => void;
}

export default function SettingsBottomSheet({
  visible,
  onClose,
}: SettingsBottomSheetProps) {
  const { colorScheme, colors, setColorScheme } = useTheme();
  const router = useRouter();

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) => g.dy > 5,
      onPanResponderRelease: (_, g) => {
        if (g.dy > 50) onClose();
      },
    }),
  ).current;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose} />

      <View
        style={[styles.sheet, { backgroundColor: colors.card }]}
        {...panResponder.panHandlers}
      >
        <View style={[styles.handle, { backgroundColor: colors.border }]} />

        <Text style={[styles.title, { color: colors.text }]}>
          Quick Settings
        </Text>

        {/* Dark mode toggle */}
        <View style={[styles.row, { borderBottomColor: colors.borderLight }]}>
          <Ionicons name="moon-outline" size={20} color={colors.primary} />
          <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
          <Switch
            value={colorScheme === "dark"}
            onValueChange={(v) => setColorScheme(v ? "dark" : "light")}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={Platform.OS === "android" ? colors.surface : undefined}
          />
        </View>

        {/* Full settings link */}
        <TouchableOpacity
          style={styles.row}
          activeOpacity={0.7}
          onPress={() => {
            onClose();
            router.push("/settings");
          }}
        >
          <Ionicons name="settings-outline" size={20} color={colors.primary} />
          <Text style={[styles.label, { color: colors.text }]}>
            All Settings
          </Text>
          <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingBottom: 48,
    paddingTop: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 1,
  },
  label: {
    flex: 1,
    fontSize: 16,
  },
});
