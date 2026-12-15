
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  completeMissionAndCancelAlert as cancelActiveMissionReminder,
  getActiveReminderId,
  startMissionWithReminder as scheduleMissionReminder,
} from '@/services/notifications';

export default function CancelReminderScreen() {
  const [activeReminderId, setActiveReminderId] = useState(
    getActiveReminderId()
  );

  const [status, setStatus] = useState('Belum ada pengingat');

  async function startMissionWithReminder() {
    try {
      const notificationId = await scheduleMissionReminder();
      setActiveReminderId(notificationId);
      setStatus('Pengingat aktif: 30 menit');
      Alert.alert('Berhasil', 'Pengingat berhasil dijadwalkan.');
    } catch (error) {
      console.error('Gagal menjadwalkan pengingat:', error);
      Alert.alert('Error', String(error));
    }
  }

  async function completeMissionAndCancelAlert() {
    try {
      const canceled = await cancelActiveMissionReminder();
      if (!canceled) {
        Alert.alert('Informasi', 'Tidak ada pengingat yang aktif.');
        return;
      }

      setActiveReminderId(null);
      setStatus('Pengingat berhasil dibatalkan.');
      Alert.alert(
        'Misi Selesai',
        'Notifikasi terjadwal berhasil dibatalkan.'
      );
    } catch (error) {
      console.error('Gagal membatalkan pengingat:', error);
      Alert.alert('Error', String(error));
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Batalkan Pengingat</Text>

      <Text style={styles.description}>
        Buat pengingat sesi belajar selama 30 menit dan batalkan
        sebelum notifikasi berbunyi.
      </Text>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Status Pengingat</Text>
        <Text style={styles.status}>{status}</Text>
        <Text style={styles.status}>
          ID: {activeReminderId ?? 'Tidak ada'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={startMissionWithReminder}
      >
        <Text style={styles.buttonText}>Mulai Pengingat 30 Menit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={completeMissionAndCancelAlert}
      >
        <Text style={styles.buttonText}>Selesaikan & Batalkan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 23, fontWeight: 'bold', color: '#172554' },
  description: { color: '#64748b', marginTop: 10, lineHeight: 22 },
  info: {
    backgroundColor: '#ffffff',
    padding: 22,
    borderRadius: 12,
    marginVertical: 25,
  },
  infoTitle: { fontWeight: 'bold', fontSize: 16 },
  status: { color: '#2563eb', marginTop: 12 },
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