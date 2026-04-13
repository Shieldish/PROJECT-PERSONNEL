import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { STORAGE_KEYS } from "../constants/storageKeys";

export interface NotificationSettings {
  enabled: boolean;
  messages: boolean;
  likes: boolean;
  comments: boolean;
  follows: boolean;
  sound: boolean;
  vibration: boolean;
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: true,
  messages: true,
  likes: true,
  comments: true,
  follows: true,
  sound: true,
  vibration: true,
};

export async function loadNotificationSettings(): Promise<NotificationSettings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (raw) return { ...DEFAULT_NOTIFICATION_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_NOTIFICATION_SETTINGS;
}

export async function saveNotificationSettings(
  settings: NotificationSettings,
): Promise<void> {
  await AsyncStorage.setItem(
    STORAGE_KEYS.NOTIFICATIONS,
    JSON.stringify(settings),
  );
}

export async function requestPermissions(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  try {
    // Dynamically import so Expo Go doesn't crash if native module is missing
    const Notifications = await import("expo-notifications");
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === "granted") return true;
    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
  } catch {
    return false;
  }
}

export async function scheduleLocalNotification(
  title: string,
  body: string,
  data?: Record<string, unknown>,
): Promise<void> {
  const settings = await loadNotificationSettings();
  if (!settings.enabled) return;
  try {
    const Notifications = await import("expo-notifications");
    await Notifications.scheduleNotificationAsync({
      content: { title, body, data, sound: settings.sound },
      trigger: null,
    });
  } catch {
    // silently ignore if native module unavailable
  }
}
