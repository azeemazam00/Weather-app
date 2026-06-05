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
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.emptyTitle}>No city selected yet.</Text>
        <Text style={styles.emptyText}>
          Use City Search to choose a location.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("CitySearch")}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Search City</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading weather for {city}...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorTitle}>Error</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("CitySearch")}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Choose another city</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (!weather) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.emptyTitle}>Weather data not available</Text>
      </SafeAreaView>
    );
  }

  const { location, temperature, windSpeed, conditionCode, conditionText } =
    weather;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Weather in</Text>
          <Text style={styles.location}>{location}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.weatherEmoji}>{getEmoji(conditionCode)}</Text>
          <Text style={styles.temperature}>{Math.round(temperature)}°C</Text>
          <Text style={styles.condition}>{conditionText}</Text>
          <Text style={styles.wind}>Wind {windSpeed} km/h</Text>
        </View>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate("Forecast")}
          activeOpacity={0.85}
        >
          <Text style={styles.actionButtonText}>View Forecast</Text>
        </TouchableOpacity>

        <View style={styles.rowButtons}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate("CitySearch")}
            activeOpacity={0.85}
          >
            <Text style={styles.secondaryButtonText}>City Search</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate("Settings")}
            activeOpacity={0.85}
          >
            <Text style={styles.secondaryButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    color: "#dbeafe",
    marginBottom: 4,
    fontWeight: "600",
  },
  location: {
    fontSize: 30,
    color: "#ffffff",
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  weatherEmoji: {
    fontSize: 70,
    marginBottom: 16,
  },
  temperature: {
    fontSize: 68,
    fontWeight: "900",
    color: "#1e3a8a",
  },
  condition: {
    fontSize: 18,
    color: "#475569",
    marginTop: 8,
    fontWeight: "600",
  },
  wind: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },
  actionButton: {
    backgroundColor: "#1d4ed8",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  actionButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  rowButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  secondaryButton: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  secondaryButtonText: {
    color: "#1d4ed8",
    fontWeight: "700",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#2563eb",
  },
  emptyTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
    textAlign: "center",
  },
  emptyText: {
    color: "#dbeafe",
    fontSize: 16,
    marginBottom: 24,
    textAlign: "center",
  },
  primaryButton: {
    backgroundColor: "#f8fafc",
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  primaryButtonText: {
    color: "#1d4ed8",
    fontWeight: "700",
  },
  loadingText: {
    marginTop: 16,
    color: "#ffffff",
    fontSize: 16,
  },
  errorTitle: {
    color: "#fde68a",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 12,
  },
  errorText: {
    color: "#f8fafc",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
  },
});
