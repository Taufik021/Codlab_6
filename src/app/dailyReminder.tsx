
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { scheduleDailyLunchReminder as scheduleDailyReminder } from '@/services/notifications';

export default function DailyReminderScreen() {
  const [status, setStatus] = useState('Belum diaktifkan');
  const [notificationId, setNotificationId] = useState<string | null>(null);

  async function scheduleDailyLunchReminder() {
    try {
      const id = await scheduleDailyReminder();
      setNotificationId(id);
      setStatus('Pengingat harian berhasil diaktifkan!');
      Alert.alert('Berhasil', 'Pengingat harian pukul 12.00 telah dijadwalkan.');
    } catch (error) {
      console.error('Gagal menjadwalkan pengingat harian:', error);
      Alert.alert('Error', String(error));
    }
  }

  async function cancelDailyReminder() {
    try {
      const notifications =
        await Notifications.getAllScheduledNotificationsAsync();

      const dailyReminder = notifications.filter(
        (item) => item.content.data?.promoCode === 'TACTICAL99'
      );

      for (const item of dailyReminder) {
        await Notifications.cancelScheduledNotificationAsync(item.identifier);
      }

      setNotificationId(null);
      setStatus('Pengingat harian dibatalkan.');
      Alert.alert(
        'Berhasil',
        dailyReminder.length > 0
          ? 'Pengingat harian telah dibatalkan.'
          : 'Tidak ada pengingat harian yang aktif.'
      );
    } catch (error) {
      console.error('Gagal membatalkan pengingat harian:', error);
      Alert.alert('Error', String(error));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pengingat Harian</Text>

      <Text style={styles.description}>
        Jadwalkan notifikasi otomatis setiap hari pukul 12.00.
      </Text>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Jadwal Pengingat</Text>
        <Text style={styles.time}>12:00 WIB</Text>
        <Text style={styles.status}>{status}</Text>
        <Text style={styles.status}>ID: {notificationId ?? 'Tidak ada'}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={scheduleDailyLunchReminder}
      >
        <Text style={styles.buttonText}>Aktifkan Pengingat</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={cancelDailyReminder}
      >
        <Text style={styles.buttonText}>Batalkan Pengingat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 23, fontWeight: 'bold', color: '#172554' },
  description: { color: '#64748b', marginTop: 10 },
  info: {
    backgroundColor: '#ffffff',
    padding: 22,
    borderRadius: 12,
    marginVertical: 25,
    alignItems: 'center',
  },
  infoTitle: { fontSize: 16, fontWeight: 'bold' },
  time: { fontSize: 36, fontWeight: 'bold', color: '#2563eb', margin: 12 },
  status: { color: '#64748b', textAlign: 'center' },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: { color: '#ffffff', fontWeight: 'bold' },
});