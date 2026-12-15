import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>NOTIFICATION SYSTEM</Text>

      <Text style={styles.description}>
        Pengujian sistem notifikasi menggunakan Expo.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/local")}
      >
        <Text style={styles.buttonText}>Local Notification</Text>
        <Text style={styles.subtext}>CODELAB 1 dan CODELAB 2</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/push")}
      >
        <Text style={styles.buttonText}>Push Notification</Text>
        <Text style={styles.subtext}>Pengujian Expo Push Tool</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/dailyReminder")}
      >
        <Text style={styles.buttonText}>Pengingat Harian</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/cancelReminder")}
      >
        <Text style={styles.buttonText}>Pengingat Sesi Belajar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/notificationNavigation")}
      >
        <Text style={styles.buttonText}>Navigasi Notifikasi</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
    textAlign: "center",
  },
  description: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#172554",
    padding: 20,
    borderRadius: 12,
    marginBottom: 18,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
  },
  subtext: {
    color: "#cbd5e1",
    marginTop: 7,
    fontSize: 12,
  },
});
