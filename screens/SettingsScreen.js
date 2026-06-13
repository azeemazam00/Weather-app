import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "../context/CityContext";

export default function SettingsScreen() {
  const { city, setCity } = useCity();

  return (
    <LinearGradient
      colors={['#0f172a', '#1e293b']}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your weather experience</Text>
        </View>

        <View style={styles.panel}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>📍</Text>
            <Text style={styles.sectionTitle}>Location Settings</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Current city</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.valueIcon}>🏙️</Text>
              <Text style={styles.value}>{city || "No city selected"}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setCity("")}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={city ? ['#ef4444', '#dc2626'] : ['#64748b', '#475569']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonIcon}>🗑️</Text>
              <Text style={styles.buttonText}>Reset City</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.noteContainer}>
            <Text style={styles.noteIcon}>ℹ️</Text>
            <Text style={styles.note}>
              Resetting your city will clear the selected location. You can search for a new city from the main screen.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Weather App © 2026</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 32,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#94a3b8',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  panel: {
    backgroundColor: 'rgba(30,41,59,0.8)',
    borderRadius: 28,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.2)',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59,130,246,0.2)',
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: -0.3,
  },
  infoRow: {
    marginBottom: 28,
  },
  label: {
    color: '#94a3b8',
    textTransform: 'uppercase',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 12,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15,23,42,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.15)',
  },
  valueIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f1f5f9',
    letterSpacing: -0.2,
  },
  button: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#ef4444',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  buttonIcon: {
    fontSize: 18,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  noteContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(59,130,246,0.1)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.2)',
    gap: 12,
  },
  noteIcon: {
    fontSize: 18,
    color: '#60a5fa',
  },
  note: {
    flex: 1,
    color: '#94a3b8',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '500',
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});