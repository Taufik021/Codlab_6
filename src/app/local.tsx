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

import {
  completeMissionAndCancelAlert,
  getActiveReminderId,
  requestNotificationPermissionsAsync,
  scheduleDailyLunchReminder,
  startMissionWithReminder,
} from "@/services/notifications";

export default function LocalNotificationScreen() {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string | null>(
    getActiveReminderId()
  );
  const [statusMessage, setStatusMessage] = useState<string>(
    "Siap menguji notifikasi lokal & terjadwal."
  );

  async function handleInstantNotification() {
    try {
      const granted = await requestNotificationPermissionsAsync();
      if (!granted) {
        Alert.alert("Izin Ditolak", "Aktifkan izin notifikasi terlebih dahulu.");
        return;
      }

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Notifikasi Instan",
          body: "Ini adalah notifikasi lokal yang dipicu secara langsung (trigger: null).",
          sound: true,
          data: { screen: "/local" },
        },
        trigger: null,
      });

      setStatusMessage(`Notifikasi instan terkirim (ID: ${id}).`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal mengirim notifikasi.";
      Alert.alert("Error", message);
    }
  }

  async function handleFiveSecondNotification() {
    try {
      const granted = await requestNotificationPermissionsAsync();
      if (!granted) {
        Alert.alert("Izin Ditolak", "Aktifkan izin notifikasi terlebih dahulu.");
        return;
      }

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Timer 5 Detik Selesai!",
          body: "Notifikasi tertunda 5 detik berhasil muncul.",
          sound: true,
          data: { screen: "/local" },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 5,
          repeats: false,
        },
      });

      setStatusMessage(`Notifikasi 5 detik dijadwalkan (ID: ${id}).`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal menjadwalkan timer.";
      Alert.alert("Error", message);
    }
  }

  async function handleDailyAlarm() {
    try {
      const id = await scheduleDailyLunchReminder();
      setStatusMessage(
        `CODELAB 1: Alarm harian (12:00) dijadwalkan (ID: ${id}).`
      );
      Alert.alert(
        "Alarm Harian Aktif",
        "Pengingat makan siang harian dijadwalkan setiap pukul 12:00."
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal menjadwalkan alarm.";
      Alert.alert("Error", message);
    }
  }

  async function handleStartMission() {
    try {
      const id = await startMissionWithReminder();
      setActiveId(id);
      setStatusMessage(`CODELAB 2: Pengingat 30 menit aktif (ID: ${id}).`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal memulai misi.";
      Alert.alert("Error", message);
    }
  }

  async function handleCancelMission() {
    try {
      const canceled = await completeMissionAndCancelAlert();
      setActiveId(getActiveReminderId());
      if (canceled) {
        setStatusMessage(
          "CODELAB 2: Misi selesai! Pengingat terjadwal berhasil dibatalkan."
        );
        Alert.alert(
          "Mission Accomplished",
          "Pengingat yang dijadwalkan berhasil dibatalkan."
        );
      } else {
        setStatusMessage("Tidak ada pengingat aktif untuk dibatalkan.");
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal membatalkan pengingat.";
      Alert.alert("Error", message);
    }
  }

  async function handleClearAll() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.dismissAllNotificationsAsync();
    setActiveId(null);
    setStatusMessage("Semua notifikasi terjadwal dan di baki sistem dibersihkan.");
    Alert.alert("Tray Cleared", "Semua pengingat telah dibersihkan.");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>LOCAL NOTIFICATION</Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>Status:</Text>
        <Text style={styles.statusText}>{statusMessage}</Text>
        <Text style={styles.idText}>
          Active Reminder ID: {activeId ?? "Tidak ada"}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleInstantNotification}
      >
        <Text style={styles.buttonText}>Kirim Notifikasi Instan</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handleFiveSecondNotification}
      >
        <Text style={styles.buttonText}>Jadwalkan Timer 5 Detik</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleDailyAlarm}>
        <Text style={styles.buttonText}>Alarm Harian 12:00</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleStartMission}>
        <Text style={styles.buttonText}>
          Mulai Sesi Belajar 30 Menit
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={handleCancelMission}
      >
        <Text style={styles.buttonText}>
          Selesai Awal & Batalkan Alarm
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.dangerButton]}
        onPress={handleClearAll}
      >
        <Text style={styles.buttonText}>Bersihkan Semua Notifikasi</Text>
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
  statusCard: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#64748b",
    textTransform: "uppercase",
  },
  statusText: {
    fontSize: 14,
    color: "#0f172a",
    marginTop: 4,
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
  cancelButton: {
    backgroundColor: "#0f766e",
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
