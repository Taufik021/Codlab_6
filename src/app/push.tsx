import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { registerForPushNotificationsAsync } from "@/services/notifications";

export default function PushNotificationScreen() {
  const router = useRouter();
  const [expoPushToken, setExpoPushToken] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleRegisterPush() {
    setLoading(true);
    setErrorMessage(null);

    try {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal mendapatkan ExponentPushToken.";
      setErrorMessage(message);
      Alert.alert("Registrasi Push Gagal", message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyToken() {
    if (!expoPushToken) {
      Alert.alert("Info", "Ambil token terlebih dahulu sebelum menyalin.");
      return;
    }

    await Clipboard.setStringAsync(expoPushToken);
    Alert.alert("Tersalin!", "ExponentPushToken berhasil disalin ke clipboard.");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>PUSH NOTIFICATION</Text>
      <Text style={styles.subtitle}>Pengujian Expo Push Tool</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>ExponentPushToken</Text>
        <Text style={styles.tokenText} selectable>
          {expoPushToken || "Belum diambil. Tekan tombol di bawah untuk mengambil token."}
        </Text>
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegisterPush}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <>
            <Text style={styles.buttonText}>Ambil ExponentPushToken</Text>
            <Text style={styles.subtext}>
              Memvalidasi perangkat fisik, channel Android, izin, dan token
            </Text>
          </>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          styles.copyButton,
          !expoPushToken && styles.disabledButton,
        ]}
        onPress={handleCopyToken}
        disabled={!expoPushToken}
      >
        <Text style={styles.buttonText}>Salin Token</Text>
        <Text style={styles.subtext}>Salin token ke clipboard (expo-clipboard)</Text>
      </TouchableOpacity>

      <View style={styles.guideCard}>
        <Text style={styles.guideTitle}>Panduan Pengujian Expo Push Tool</Text>
        <Text style={styles.guideText}>
          1. Salin ExponentPushToken[...] di atas.
        </Text>
        <Text style={styles.guideText}>
          2. Buka https://expo.dev/notifications di browser.
        </Text>
        <Text style={styles.guideText}>
          3. Isi Judul: Diskon Spesial 99%!
        </Text>
        <Text style={styles.guideText}>
          4. Isi Pesan: Halo! Ini adalah notifikasi jarak jauh pertama yang berhasil dikirim dari cloud.
        </Text>
        <Text style={styles.guideText}>
          5. Data (JSON): {`{"orderId": "ORD-771", "discount": 99}`}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 56,
    backgroundColor: "#f1f5f9",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  backText: {
    color: "#172554",
    fontWeight: "600",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#172554",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 8,
  },
  tokenText: {
    fontSize: 13,
    color: "#1e293b",
    fontFamily: "monospace",
  },
  errorText: {
    fontSize: 12,
    color: "#b91c1c",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#172554",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  copyButton: {
    backgroundColor: "#0f766e",
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  subtext: {
    color: "#cbd5e1",
    marginTop: 4,
    fontSize: 12,
  },
  guideCard: {
    backgroundColor: "#e2e8f0",
    padding: 16,
    borderRadius: 12,
    marginTop: 6,
  },
  guideTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 8,
  },
  guideText: {
    fontSize: 12,
    color: "#334155",
    marginBottom: 4,
  },
});
