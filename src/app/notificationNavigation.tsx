import { useRouter } from "expo-router";
import * as Notifications from "expo-notifications";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { requestNotificationPermissionsAsync } from "@/services/notifications";

const PAYLOAD_TARGETS = [
  {
    label: "Arahkan ke Local Notification (/local)",
    screen: "/local",
    description: 'Payload: { screen: "/local" }',
  },
  {
    label: "Arahkan ke Push Notification (/push)",
    screen: "/push",
    description: 'Payload: { screen: "/push" }',
  },
  {
    label: "Arahkan ke Pengingat Harian (/dailyReminder)",
    screen: "/dailyReminder",
    description: 'Payload: { screen: "/dailyReminder" }',
  },
  {
    label: "Arahkan ke Pengingat Sesi Belajar (/cancelReminder)",
    screen: "/cancelReminder",
    description: 'Payload: { screen: "/cancelReminder" }',
  },
  {
    label: "Tanpa Tujuan (Fallback ke Beranda /)",
    screen: undefined,
    description: "Payload: {} → routeToMissionScreen kembali ke /",
  },
] as const;

export default function NotificationNavigationScreen() {
  const router = useRouter();
  const [lastScheduled, setLastScheduled] = useState<string>(
    "Pilih salah satu target di bawah, lalu ketuk banner notifikasi yang muncul."
  );

  async function sendRoutedNotification(targetScreen?: string) {
    try {
      const granted = await requestNotificationPermissionsAsync();
      if (!granted) {
        Alert.alert("Izin Ditolak", "Aktifkan izin notifikasi terlebih dahulu.");
        return;
      }

      const data = targetScreen ? { screen: targetScreen } : {};

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Perintah Misi Taktis",
          body: targetScreen
            ? `Ketuk notifikasi ini untuk membuka ${targetScreen}`
            : "Ketuk notifikasi ini (tanpa tujuan → kembali ke beranda /)",
          sound: true,
          data,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 2,
          repeats: false,
        },
      });

      setLastScheduled(
        targetScreen
          ? `Notifikasi dijadwalkan (2 detik) dengan payload screen: "${targetScreen}".`
          : "Notifikasi dijadwalkan (2 detik) tanpa payload screen (fallback ke /)."
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal mengirim notifikasi.";
      Alert.alert("Error", message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.title}>NAVIGASI NOTIFIKASI</Text>
      <Text style={styles.subtitle}>
        CODELAB 3: Dispatcher Taktis (routeToMissionScreen)
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status Pengujian</Text>
        <Text style={styles.cardText}>{lastScheduled}</Text>
        <Text style={styles.hintText}>
          Berlaku untuk Foreground, Background, maupun Cold-Start melalui
          listener di src/app/_layout.tsx.
        </Text>
      </View>

      {PAYLOAD_TARGETS.map((target) => (
        <TouchableOpacity
          key={target.label}
          style={styles.button}
          onPress={() => sendRoutedNotification(target.screen)}
        >
          <Text style={styles.buttonText}>{target.label}</Text>
          <Text style={styles.subtext}>{target.description}</Text>
        </TouchableOpacity>
      ))}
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
    marginBottom: 6,
  },
  cardText: {
    fontSize: 13,
    color: "#334155",
  },
  hintText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 8,
  },
  button: {
    backgroundColor: "#172554",
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "bold",
  },
  subtext: {
    color: "#cbd5e1",
    marginTop: 4,
    fontSize: 12,
  },
});
