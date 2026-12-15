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

import {
  completeMissionAndCancelAlert,
  getActiveReminderId,
  startMissionWithReminder,
} from "@/services/notifications";

export default function CancelReminderScreen() {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string | null>(
    getActiveReminderId()
  );

  async function handleStartReminder() {
    try {
      const id = await startMissionWithReminder();
      setActiveId(id);
      Alert.alert(
        "Sesi Belajar Dimulai",
        `Pengingat 30 menit dijadwalkan.\nID: ${id}`
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal menjadwalkan sesi belajar.";
      Alert.alert("Error", message);
    }
  }

  async function handleCompleteEarly() {
    try {
      const canceled = await completeMissionAndCancelAlert();
      setActiveId(getActiveReminderId());

      if (canceled) {
        Alert.alert(
          "Misi Selesai!",
          "Pengingat yang dijadwalkan berhasil dibatalkan sebelum berbunyi."
        );
      } else {
        Alert.alert("Info", "Tidak ada pengingat aktif untuk dibatalkan.");
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal membatalkan pengingat.";
      Alert.alert("Error", message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>PENGINGAT SESI BELAJAR</Text>
      <Text style={styles.subtitle}>
        Misi Dibatalkan! (Membatalkan Peringatan Tertentu)
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status Pengingat</Text>
        <Text style={styles.cardText}>
          {activeId
            ? "Pengingat sesi belajar (30 menit / 1800 detik) sedang aktif."
            : "Belum ada pengingat sesi belajar yang aktif."}
        </Text>
        <Text style={styles.idText}>
          Active Notification ID: {activeId ?? "null"}
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleStartReminder}>
        <Text style={styles.buttonText}>Mulai Sesi Belajar (30 Menit)</Text>
        <Text style={styles.subtext}>
          startMissionWithReminder() → menyimpan notificationId
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={handleCompleteEarly}
      >
        <Text style={styles.buttonText}>
          Selesai Lebih Awal & Batalkan Pengingat
        </Text>
        <Text style={styles.subtext}>
          completeMissionAndCancelAlert() → cancelScheduledNotificationAsync(id)
        </Text>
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
    fontSize: 14,
    color: "#334155",
  },
  idText: {
    fontSize: 12,
    color: "#475569",
    marginTop: 10,
    fontFamily: "monospace",
  },
  button: {
    backgroundColor: "#172554",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  cancelButton: {
    backgroundColor: "#0f766e",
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
