import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import {
    DEFAULT_NOTIFICATION_SETTINGS,
    NotificationSettings,
    loadNotificationSettings,
    requestPermissions,
    saveNotificationSettings,
} from "../services/notificationService";

interface NotificationContextValue {
  settings: NotificationSettings;
  permissionGranted: boolean;
  updateSettings: (patch: Partial<NotificationSettings>) => Promise<void>;
  requestPermission: () => Promise<boolean>;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined,
);

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<NotificationSettings>(
    DEFAULT_NOTIFICATION_SETTINGS,
  );
  const [permissionGranted, setPermissionGranted] = useState(false);
  // Keep a ref to the subscription so we can clean it up
  const listenerRef = useRef<{ remove: () => void } | null>(null);

  useEffect(() => {
    loadNotificationSettings().then(setSettings);

    // Check permission status without crashing on Expo Go
    (async () => {
      try {
        const Notifications = await import("expo-notifications");
        Notifications.setNotificationHandler({
          handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowBanner: true,
            shouldShowList: true,
          }),
        });
        const { status } = await Notifications.getPermissionsAsync();
        setPermissionGranted(status === "granted");
        listenerRef.current = Notifications.addNotificationReceivedListener(
          () => {},
        );
      } catch {
        // expo-notifications native module not available (Expo Go)
      }
    })();

    return () => {
      listenerRef.current?.remove();
    };
  }, []);

  async function updateSettings(
    patch: Partial<NotificationSettings>,
  ): Promise<void> {
    const next = { ...settings, ...patch };
    setSettings(next);
    await saveNotificationSettings(next);
  }

  async function requestPermission(): Promise<boolean> {
    const granted = await requestPermissions();
    setPermissionGranted(granted);
    return granted;
  }

  return (
    <NotificationContext.Provider
      value={{ settings, permissionGranted, updateSettings, requestPermission }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx)
    throw new Error(
      "useNotifications must be used within NotificationProvider",
    );
  return ctx;
}
