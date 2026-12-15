
/* 
import { useState } from 'react';
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';

export default function PushNotificationScreen() {
    const [expoPushToken, setExpoPushToken] = useState('');
    const [status, setStatus] = useState('Belum mengambil token');

    async function registerForPushNotifications() {
        try {
            if (!Device.isDevice) {
                Alert.alert(
                    'Perhatian',
                    'Push notification harus diuji menggunakan perangkat fisik.'
                );
                return;
            }

            if (Platform.OS === 'android') {
                await Notifications.setNotificationChannelAsync('push-channel', {
                    name: 'Push Notification',
                    importance: Notifications.AndroidImportance.MAX,
                    vibrationPattern: [0, 250, 250, 250],
                });
            }

            const { status: existingStatus } =
                await Notifications.getPermissionsAsync();

            let finalStatus = existingStatus;

            if (existingStatus !== 'granted') {
                const { status } =
                    await Notifications.requestPermissionsAsync();

                finalStatus = status;
            }

            if (finalStatus !== 'granted') {
                setStatus('Izin notifikasi ditolak.');
                Alert.alert('Izin Ditolak', 'Aktifkan izin notifikasi.');
                return;
            }

            const projectId =
                Constants.expoConfig?.extra?.eas?.projectId ??
                Constants.easConfig?.projectId;

            if (!projectId) {
                throw new Error(
                    'Project ID belum tersedia. Konfigurasikan EAS Project ID.'
                );
            }

            const token = (
                await Notifications.getExpoPushTokenAsync({
                    projectId,
                })
            ).data;

            setExpoPushToken(token);
            setStatus('Token berhasil diperoleh.');

            console.log('Expo Push Token:', token);

            Alert.alert('Berhasil', 'Expo Push Token berhasil diperoleh.');
        } catch (error) {
            setStatus('Gagal mendapatkan token.');
            Alert.alert('Error', String(error));
        }
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Push Notification</Text>

            <Text style={styles.description}>
                Dapatkan token perangkat untuk menerima notifikasi
                jarak jauh melalui Expo Push Service.
            </Text>

            <View style={styles.info}>
                <Text style={styles.infoTitle}>Status Registrasi</Text>
                <Text style={styles.status}>{status}</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={registerForPushNotifications}
            >
                <Text style={styles.buttonText}>
                    Ambil Expo Push Token
                </Text>
            </TouchableOpacity>

            <View style={styles.tokenBox}>
                <Text style={styles.infoTitle}>Expo Push Token</Text>

                <Text selectable style={styles.token}>
                    {expoPushToken || 'Token belum tersedia'}
                </Text>
            </View>

            <Text style={styles.hint}>
                Salin token di atas dan masukkan ke Expo Push Tool
                untuk menguji pengiriman notifikasi jarak jauh.
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 23, fontWeight: 'bold', color: '#172554' },
    description: { color: '#64748b', marginTop: 10, lineHeight: 22 },
    info: {
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 12,
        marginVertical: 20,
    },
    infoTitle: { fontWeight: 'bold', fontSize: 16, color: '#172554' },
    status: { color: '#2563eb', marginTop: 10 },
    button: {
        backgroundColor: '#2563eb',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: { color: '#ffffff', fontWeight: 'bold' },
    tokenBox: {
        backgroundColor: '#ffffff',
        padding: 18,
        borderRadius: 12,
        marginTop: 20,
    },
    token: {
        color: '#334155',
        fontSize: 12,
        marginTop: 12,
        lineHeight: 20,
    },
    hint: {
        color: '#64748b',
        marginTop: 15,
        lineHeight: 21,
    },
});
*/