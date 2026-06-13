import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "../context/CityContext";
import { getForecast } from "../services/api";

export default function ForecastScreen({ navigation }) {
  const { city } = useCity();
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      if (!city) {
        setForecast([]);
        return;
      }
      setLoading(true);
      setError(null);

      try {
        const data = await getForecast(city);
        setForecast(data.daily || []);
      } catch (err) {
        setError(err.message || "Unable to load forecast.");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [city]);

  const getWeatherEmoji = (condition) => {
    const lowerCondition = condition?.toLowerCase() || "";
    if (lowerCondition.includes("clear") || lowerCondition.includes("sun"))
      return "☀️";
    if (lowerCondition.includes("cloud") || lowerCondition.includes("overcast"))
      return "☁️";
    if (lowerCondition.includes("rain") || lowerCondition.includes("drizzle"))
      return "🌧️";
    if (lowerCondition.includes("snow")) return "❄️";
    if (lowerCondition.includes("thunder") || lowerCondition.includes("storm"))
      return "⛈️";
    if (lowerCondition.includes("fog") || lowerCondition.includes("mist"))
      return "🌫️";
    return "🌡️";
  };

  if (!city) {
    return (
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
        <SafeAreaView style={styles.centerContainer}>
          <View style={styles.emptyIconContainer}>
            <Text style={styles.emptyIcon}>🌤️</Text>
          </View>
          <Text style={styles.title}>No City Selected</Text>
          <Text style={styles.subtitle}>
            Select a city to view the 7-day forecast
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("CitySearch")}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#3b82f6", "#2563eb"]}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>Search City</Text>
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
              Loading forecast for {city}...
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
            <Text style={styles.errorTitle}>Unable to Load Forecast</Text>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("CitySearch")}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={["#3b82f6", "#2563eb"]}
                style={styles.buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.buttonText}>Choose Another City</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heading}>7-Day Forecast</Text>
          <Text style={styles.subheading}>{city}</Text>
        </View>

        <FlatList
          data={forecast}
          keyExtractor={(item) => item.date}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <View style={[styles.card, index === 0 && styles.firstCard]}>
              <LinearGradient
                colors={["rgba(30,41,59,0.9)", "rgba(15,23,42,0.8)"]}
                style={styles.cardGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardDate}>{item.date}</Text>
                  <Text style={styles.cardEmoji}>
                    {getWeatherEmoji(item.condition)}
                  </Text>
                </View>

                <Text style={styles.cardDescription}>{item.condition}</Text>

                <View style={styles.divider} />

                <View style={styles.cardRow}>
                  <View style={styles.tempContainer}>
                    <Text style={styles.tempLabel}>🌡️ High</Text>
                    <Text style={styles.tempValue}>
                      {Math.round(item.maxTemp)}°C
                    </Text>
                  </View>
                  <View style={styles.tempSeparator} />
                  <View style={styles.tempContainer}>
                    <Text style={styles.tempLabel}>❄️ Low</Text>
                    <Text style={styles.tempValue}>
                      {Math.round(item.minTemp)}°C
                    </Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No forecast data available</Text>
            </View>
          }
        />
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
    marginBottom: 24,
    marginTop: 8,
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subheading: {
    fontSize: 14,
    color: "#94a3b8",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  list: {
    paddingBottom: 32,
  },
  card: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  firstCard: {
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
  },
  cardGradient: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.2)",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardDate: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f1f5f9",
    letterSpacing: -0.3,
  },
  cardEmoji: {
    fontSize: 28,
  },
  cardDescription: {
    fontSize: 15,
    color: "#94a3b8",
    marginBottom: 16,
    fontWeight: "500",
    textTransform: "capitalize",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(59,130,246,0.2)",
    marginVertical: 16,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tempContainer: {
    alignItems: "center",
    flex: 1,
  },
  tempLabel: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "600",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  tempValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#60a5fa",
    letterSpacing: -0.5,
  },
  tempSeparator: {
    width: 1,
    height: 30,
    backgroundColor: "rgba(59,130,246,0.2)",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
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
  title: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 15,
    marginBottom: 32,
    textAlign: "center",
    lineHeight: 22,
  },
  button: {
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
  buttonText: {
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
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    color: "#64748b",
    fontSize: 16,
    fontWeight: "500",
  },
});
