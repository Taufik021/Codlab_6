import {
  isAndroidExpoGo,
  registerForPushNotificationsAsync,
} from "@/services/notifications";
import * as Clipboard from "expo-clipboard";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function PushScreen() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("Belum mendapatkan token.");
  const [lastNotification, setLastNotification] =
    useState<Notifications.Notification | null>(null);

  useEffect(() => {
    if (Platform.OS === "web") return;

    const subscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        setLastNotification(notification);
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  const getPushToken = async () => {
    if (Platform.OS === "web") {
      const message =
        "Gunakan perangkat Android atau iOS untuk mendapatkan token.";
      setStatus(message);
      Alert.alert("Tidak didukung", message);
      return;
    }

    if (isAndroidExpoGo()) {
      const message =
        "Expo Go di Android tidak mendukung push jarak jauh. Buat dan jalankan development build dengan perintah `npx expo run:android`, lalu buka aplikasi hasil build (bukan Expo Go).";
      setStatus(message);
      Alert.alert("Development build diperlukan", message);
      return;
    }

    try {
      setStatus("Meminta izin dan mengambil Expo Push Token...");

      const expoPushToken = await registerForPushNotificationsAsync();
      setToken(expoPushToken);
      setStatus("Expo Push Token berhasil didapatkan.");
      Alert.alert("Berhasil", "Expo Push Token berhasil didapatkan.");
    } catch (error) {
      console.error("Gagal mendapatkan Expo Push Token:", error);
      const message = error instanceof Error ? error.message : String(error);
      setStatus(`Gagal mendapatkan token: ${message}`);
      Alert.alert("Gagal Mengambil Token", message);
    }
  };

  const copyToken = async () => {
    if (!token) {
      Alert.alert("Informasi", "Token belum tersedia.");
      return;
    }

    await Clipboard.setStringAsync(token);
    Alert.alert("Berhasil", "Token berhasil disalin.");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>Kembali</Text>
      </Pressable>

      <Text style={styles.title}>Push Notification</Text>
      <Text style={styles.description}>
        Dapatkan Expo Push Token untuk menguji notifikasi jarak jauh.
      </Text>

      <Text style={styles.description}>
        Expo Go di Android hanya mendukung notifikasi lokal. Push jarak jauh
        memerlukan development build yang dijalankan pada perangkat fisik.
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Status Registrasi:</Text>
        <Text style={styles.value}>{status}</Text>
      </View>

      <Pressable style={styles.button} onPress={getPushToken}>
        <Text style={styles.buttonText}>Dapatkan Expo Push Token</Text>
      </Pressable>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Expo Push Token:</Text>
        <Text selectable style={styles.token}>
          {token || "Token belum tersedia."}
        </Text>
      </View>

      <Pressable style={styles.copyButton} onPress={copyToken}>
        <Text style={styles.buttonText}>Salin Token</Text>
      </Pressable>

      <View style={[styles.infoBox, { marginTop: 15 }]}>
        <Text style={styles.label}>Notifikasi Masuk Terbaru:</Text>
        {lastNotification ? (
          <View style={styles.payloadBox}>
            <Text style={styles.value}>
              Judul: {lastNotification.request.content.title ?? "-"}
            </Text>
            <Text style={styles.value}>
              Isi: {lastNotification.request.content.body ?? "-"}
            </Text>
            <Text style={styles.token}>
              Data:{" "}
              {JSON.stringify(
                lastNotification.request.content.data ?? {},
                null,
                2,
              )}
            </Text>
          </View>
        ) : (
          <Text style={styles.token}>
            Belum ada notifikasi push yang diterima.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 55,
    backgroundColor: "#F5F7FA",
  },
  backButton: {
    alignSelf: "flex-start",
    padding: 10,
    marginBottom: 15,
  },
  backText: {
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "bold",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 10,
  },
  description: {
    color: "#64748B",
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  label: {
    fontWeight: "bold",
    color: "#475569",
    marginBottom: 8,
  },
  value: {
    color: "#334155",
  },
  token: {
    color: "#334155",
    fontSize: 12,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  copyButton: {
    backgroundColor: "#16A34A",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  payloadBox: {
    gap: 6,
  },
});
