import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "../context/CityContext";

export default function SettingsScreen() {
  const { city, setCity } = useCity();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.label}>Current city</Text>
        <Text style={styles.value}>{city || "No city selected"}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setCity("")}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Reset City</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    padding: 24,
  },
  panel: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1e3a8a",
    marginBottom: 16,
  },
  label: {
    color: "#64748b",
    textTransform: "uppercase",
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#1d4ed8",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  note: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 22,
  },
});
