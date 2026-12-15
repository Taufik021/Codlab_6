import * as Notifications from "expo-notifications";
import { Stack, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";

// ==========================================
// PENGATURAN NOTIFIKASI SAAT APLIKASI AKTIF
// ==========================================

if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

type MissionScreen =
  | "/"
  | "/local"
  | "/push"
  | "/dailyReminder"
  | "/cancelReminder"
  | "/notificationNavigation";

const missionScreens: MissionScreen[] = [
  "/",
  "/local",
  "/push",
  "/dailyReminder",
  "/cancelReminder",
  "/notificationNavigation",
];

function isMissionScreen(screen: unknown): screen is MissionScreen {
  return (
    typeof screen === "string" &&
    missionScreens.some((missionScreen) => missionScreen === screen)
  );
}

export default function RootLayout() {
  const router = useRouter();

  const notificationListener = useRef<Notifications.Subscription | null>(null);

  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    if (Platform.OS === "web") return;

    function routeToMissionScreen(data: Record<string, unknown> | undefined) {
      const screen = data?.screen;

      if (isMissionScreen(screen)) {
        router.push(screen);
      } else {
        router.replace("/");
      }
    }

    // 1. Menangani notifikasi ketika aplikasi dibuka dari kondisi Cold Start
    Notifications.getLastNotificationResponseAsync()
      .then((response) => {
        if (response) {
          const data = response.notification.request.content.data;

          console.log("Cold start payload:", data);

          routeToMissionScreen(data);
          Notifications.clearLastNotificationResponse();
        }
      })
      .catch((error: unknown) => {
        console.error("Failed to read the last notification response:", error);
      });

    // 2. Mendeteksi notifikasi yang masuk saat aplikasi aktif
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Foreground notification:", notification.request.content);
      });

    // 3. Menangani ketika pengguna mengetuk notifikasi
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;

        console.log("Notification tapped with data payload:", data);

        routeToMissionScreen(data);
        Notifications.clearLastNotificationResponse();
      });

    // 4. Membersihkan listener ketika komponen dilepas
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, [router]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: "#09090b",
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
      <Stack.Screen name="dailyReminder" />
      <Stack.Screen name="cancelReminder" />
      <Stack.Screen name="notificationNavigation" />
    </Stack>
  );
}
