import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { scheduleDailyLunchReminder } from "@/services/notifications";

export default function DailyReminderScreen() {
  const router = useRouter();
  const [scheduledId, setScheduledId] = useState<string | null>(null);
  const [scheduledCount, setScheduledCount] = useState<number>(0);

  async function refreshScheduledCount() {
    const all = await Notifications.getAllScheduledNotificationsAsync();
    setScheduledCount(all.length);
  }

  async function handleScheduleDaily() {
    try {
      const id = await scheduleDailyLunchReminder();
      setScheduledId(id);
      await refreshScheduledCount();
      Alert.alert(
        "Pengingat Harian Aktif",
        `Alarm harian pukul 12:00 berhasil dijadwalkan.\nID: ${id}`
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal menjadwalkan pengingat harian.";
      Alert.alert("Error", message);
    }
  }

  async function handleCancelDaily() {
    if (!scheduledId) {
      Alert.alert("Info", "Belum ada pengingat harian yang dijadwalkan dari layar ini.");
      return;
    }

    await Notifications.cancelScheduledNotificationAsync(scheduledId);
    setScheduledId(null);
    await refreshScheduledCount();
    Alert.alert("Dibatalkan", "Pengingat harian berhasil dibatalkan.");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>PENGINGAT HARIAN</Text>
      <Text style={styles.subtitle}>
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Konfigurasi Trigger</Text>
        <Text style={styles.cardText}>• Jam : 12</Text>
        <Text style={styles.cardText}>• Menit : 0</Text>
        <Text style={styles.idText}>
          Scheduled ID: {scheduledId ?? "Belum dijadwalkan"}
        </Text>
        <Text style={styles.idText}>
          Total Notifikasi Terjadwal: {scheduledCount}
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleScheduleDaily}>
        <Text style={styles.buttonText}>Aktifkan Pengingat Harian 12:00</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={refreshScheduledCount}
      >
        <Text style={styles.buttonText}>Cek Jumlah Jadwal Aktif</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.dangerButton]}
        onPress={handleCancelDaily}
      >
        <Text style={styles.buttonText}>Batalkan Pengingat Harian</Text>
      </TouchableOpacity>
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
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 8,
  },
  cardText: {
    fontSize: 13,
    color: "#334155",
    marginBottom: 4,
  },
  idText: {
    fontSize: 12,
    color: "#475569",
    marginTop: 8,
    fontFamily: "monospace",
  },
  button: {
    backgroundColor: "#172554",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  secondaryButton: {
    backgroundColor: "#334155",
  },
  dangerButton: {
    backgroundColor: "#991b1b",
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
});
