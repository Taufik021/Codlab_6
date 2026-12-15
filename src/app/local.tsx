import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { requestNotificationPermissionsAsync } from "@/services/notifications";

export default function LocalScreen() {
  const [notificationId, setNotificationId] = useState<string | null>(null);
  const [status, setStatus] = useState("Belum ada notifikasi");

  const checkDevice = () => {
    if (Platform.OS === "web") {
      setStatus("Tidak didukung di Web. Gunakan HP Android atau iOS.");
      Alert.alert(
        "Platform tidak didukung",
        "Buka aplikasi melalui Expo Go di HP untuk menguji notifikasi.",
      );
      return false;
    }
    return true;
  };

  const requestPermission = async () => {
    const granted = await requestNotificationPermissionsAsync();
    if (!granted) {
      setStatus("Izin notifikasi ditolak.");
      Alert.alert("Izin ditolak", "Aktifkan izin notifikasi di pengaturan HP.");
      return false;
    }

    return true;
  };

  // Notifikasi langsung
  const sendImmediate = async () => {
    if (!checkDevice()) return;

    try {
      if (!(await requestPermission())) return;

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Notifikasi Langsung",
          body: "Notifikasi lokal berhasil dikirim!",
        },
        trigger: null,
      });

      setNotificationId(id);
      setStatus("Notifikasi langsung berhasil dikirim.");
      Alert.alert("Berhasil", `Notifikasi langsung dikirim.\nID: ${id}`);
    } catch (error) {
      console.error(error);
      setStatus("Gagal mengirim notifikasi.");
      Alert.alert("Error", String(error));
    }
  };

  // Notifikasi setelah 5 detik
  const sendDelayed = async () => {
    if (!checkDevice()) return;

    try {
      if (!(await requestPermission())) return;

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Notifikasi Tertunda",
          body: "Lima detik telah berlalu!",
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 5,
          repeats: false,
        },
      });

      setNotificationId(id);
      setStatus("Notifikasi dijadwalkan untuk 5 detik lagi.");
      Alert.alert("Berhasil", `Notifikasi dijadwalkan 5 detik lagi.\nID: ${id}`);
    } catch (error) {
      console.error(error);
      setStatus("Gagal menjadwalkan notifikasi.");
      Alert.alert("Error", String(error));
    }
  };

  // Notifikasi harian pukul 12.00
  const sendDaily = async () => {
    if (!checkDevice()) return;

    try {
      if (!(await requestPermission())) return;

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Pengingat Harian",
          body: "Jangan lupa menjalankan aktivitas harianmu!",
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 11,
          minute: 39,
        },
      });

      setNotificationId(id);
      setStatus("Notifikasi harian pukul 11.39 berhasil dijadwalkan.");
      Alert.alert(
        "Berhasil",
        `Notifikasi harian pukul 11.39 dijadwalkan.\nID: ${id}`
      );
    } catch (error) {
      console.error(error);
      setStatus("Gagal menjadwalkan notifikasi harian.");
      Alert.alert("Error", String(error));
    }
  };

  // Membatalkan notifikasi
  const cancelNotification = async () => {
    if (!checkDevice()) return;

    try {
      if (!notificationId) {
        Alert.alert("Informasi", "Belum ada notifikasi yang dapat dibatalkan.");
        return;
      }

      await Notifications.cancelScheduledNotificationAsync(notificationId);

      setNotificationId(null);
      setStatus("Notifikasi berhasil dibatalkan.");
      Alert.alert("Berhasil", "Notifikasi terjadwal berhasil dibatalkan.");
    } catch (error) {
      console.error(error);
      setStatus("Gagal membatalkan notifikasi.");
      Alert.alert("Error", String(error));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>Kembali</Text>
      </Pressable>

      <Text style={styles.title}>Notifikasi Lokal</Text>
      <Text style={styles.description}>
        Pengujian notifikasi lokal menggunakan Expo Notifications.
      </Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>ID Notifikasi:</Text>
        <Text style={styles.value}>{notificationId ?? "Belum ada"}</Text>

        <Text style={styles.label}>Status:</Text>
        <Text style={styles.value}>{status}</Text>
      </View>

      <Pressable style={styles.button} onPress={sendImmediate}>
        <Text style={styles.buttonText}>Kirim Notifikasi Langsung</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={sendDelayed}>
        <Text style={styles.buttonText}>Notifikasi Setelah 5 Detik</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={sendDaily}>
        <Text style={styles.buttonText}>Jadwalkan Notifikasi Harian</Text>
      </Pressable>

      <Pressable style={styles.cancelButton} onPress={cancelNotification}>
        <Text style={styles.buttonText}>Batalkan Notifikasi</Text>
      </Pressable>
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
    marginBottom: 5,
  },
  value: {
    color: "#334155",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  cancelButton: {
    backgroundColor: "#DC2626",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
