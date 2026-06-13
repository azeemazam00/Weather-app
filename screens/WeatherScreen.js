import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "../context/CityContext";
import { getWeather } from "../services/api";

const { width } = Dimensions.get("window");

export default function WeatherScreen({ navigation }) {
  const { city } = useCity();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      if (!city) {
        setWeather(null);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const data = await getWeather(city);
        setWeather(data);
      } catch (err) {
        setError(err.message || "Unable to load weather.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [city]);

  const getConditionText = (code) => {
    if (code === 0) return "Clear sky";
    if (code <= 3) return "Partly cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Light rain";
    if (code <= 86) return "Rainy";
    return "Cloudy";
  };

  const getEmoji = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 86) return "🌧️";
    return "☁️";
  };

  if (!city) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
        <SafeAreaView style={styles.centerContainer}>
          <View style={styles.emptyIconContainer}>
            <Text style={styles.emptyIcon}>📍</Text>
          </View>
          <Text style={styles.emptyTitle}>No City Selected</Text>
          <Text style={styles.emptyText}>
            Choose a location to see current weather conditions
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate("CitySearch")}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#3b82f6", "#2563eb"]}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.primaryButtonText}>Search City</Text>
            </LinearGradient>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (loading) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
        <SafeAreaView style={styles.centerContainer}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#3b82f6" />
            <Text style={styles.loadingText}>
              Loading weather for {city}...
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
        <SafeAreaView style={styles.centerContainer}>
          <View style={styles.errorCard}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorTitle}>Unable to Load</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("CitySearch")}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#3b82f6", "#2563eb"]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.primaryButtonText}>Try Another City</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (!weather) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
        <SafeAreaView style={styles.centerContainer}>
          <Text style={styles.emptyTitle}>Weather data not available</Text>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  const { location, temperature, windSpeed, conditionCode, conditionText } =
    weather;

  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Weather in</Text>
            <Text style={styles.location}>{location}</Text>
          </View>

          <View style={styles.mainCard}>
            <LinearGradient
              colors={["#1e293b", "#0f172a"]}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.weatherEmoji}>{getEmoji(conditionCode)}</Text>
              <Text style={styles.temperature}>
                {Math.round(temperature)}°C
              </Text>
              <Text style={styles.condition}>{conditionText}</Text>
              <View style={styles.divider} />
              <View style={styles.windContainer}>
                <Text style={styles.windIcon}>💨</Text>
                <Text style={styles.wind}>Wind Speed: {windSpeed} km/h</Text>
              </View>
            </LinearGradient>
          </View>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("Forecast")}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#3b82f6", "#1d4ed8"]}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.actionButtonText}>
                View Detailed Forecast
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.rowButtons}>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("CitySearch")}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryButtonText}>🔍 Search</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Settings")}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryButtonText}>⚙️ Settings</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 28,
    marginTop: 8,
  },
  title: {
    fontSize: 16,
    color: "#94a3b8",
    marginBottom: 4,
    fontWeight: "500",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  location: {
    fontSize: 34,
    color: "#ffffff",
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  mainCard: {
    marginBottom: 24,
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 15,
  },
  cardGradient: {
    padding: 28,
    alignItems: "center",
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.2)",
  },
  weatherEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  temperature: {
    fontSize: 72,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -2,
    marginBottom: 8,
  },
  condition: {
    fontSize: 20,
    color: "#94a3b8",
    marginTop: 4,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: "rgba(59,130,246,0.3)",
    marginVertical: 20,
    borderRadius: 2,
  },
  windContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  windIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  wind: {
    fontSize: 16,
    color: "#64748b",
    fontWeight: "500",
  },
  actionButton: {
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 20,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  actionGradient: {
    paddingVertical: 16,
    alignItems: "center",
  },
  actionButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  rowButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "rgba(30,41,59,0.8)",
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.3)",
    backdropFilter: "blur(10px)",
  },
  secondaryButtonText: {
    color: "#60a5fa",
    fontWeight: "600",
    fontSize: 15,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(59,130,246,0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyTitle: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: 16,
    marginBottom: 32,
    textAlign: "center",
    lineHeight: 22,
  },
  primaryButton: {
    borderRadius: 24,
    overflow: "hidden",
    width: 200,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  loadingCard: {
    backgroundColor: "rgba(30,41,59,0.9)",
    padding: 32,
    borderRadius: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.2)",
  },
  loadingText: {
    marginTop: 16,
    color: "#cbd5e1",
    fontSize: 16,
    fontWeight: "500",
  },
  errorCard: {
    backgroundColor: "rgba(30,41,59,0.9)",
    padding: 32,
    borderRadius: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.3)",
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    color: "#f87171",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  errorText: {
    color: "#cbd5e1",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 28,
    lineHeight: 22,
  },
});
