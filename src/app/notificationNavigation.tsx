
import * as Notifications from 'expo-notifications';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function NotificationNavigationScreen() {

    async function testNavigation() {
        try {
            const { status } =
                await Notifications.requestPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert('Izin Ditolak', 'Izinkan notifikasi terlebih dahulu.');
                return;
            }

            await Notifications.scheduleNotificationAsync({
                content: {
                    title: 'Navigation Test',
                    body: 'Ketuk notifikasi ini untuk membuka halaman Daily Reminder.',
                    data: {
                        screen: '/dailyReminder',
                    },
                    sound: true,
                },
                trigger: null,
            });

            Alert.alert(
                'Berhasil',
                'Notifikasi pengujian dikirim. Ketuk notifikasi untuk menguji navigasi.'
            );
        } catch (error) {
            Alert.alert('Error', String(error));
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Navigasi Notifikasi</Text>

            <Text style={styles.description}>
                Pengujian ini menggunakan data screen pada notifikasi
                untuk menentukan halaman tujuan.
            </Text>

            <View style={styles.info}>
                <Text style={styles.infoTitle}>Halaman Tujuan</Text>
                <Text style={styles.destination}>Daily Reminder</Text>
                <Text style={styles.path}>/dailyReminder</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={testNavigation}
            >
                <Text style={styles.buttonText}>
                    Kirim Notifikasi Pengujian
                </Text>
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
    destination: {
        color: '#2563eb',
        fontWeight: 'bold',
        fontSize: 20,
        marginTop: 12,
    },
    path: { color: '#64748b', marginTop: 5 },
    button: {
        backgroundColor: '#2563eb',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: { color: '#ffffff', fontWeight: 'bold' },
});