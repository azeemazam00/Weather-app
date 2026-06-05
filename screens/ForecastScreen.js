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

  if (!city) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.title}>Select a city first.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("CitySearch")}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>Search City</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={styles.loadingText}>Loading forecast for {city}...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.title}>Error</Text>
        <Text style={styles.errorText}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>7-Day Forecast</Text>
      <FlatList
        data={forecast}
        keyExtractor={(item) => item.date}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardDate}>{item.date}</Text>
            <Text style={styles.cardDescription}>{item.condition}</Text>
            <View style={styles.cardRow}>
              <Text style={styles.cardValue}>
                High {Math.round(item.maxTemp)}°C
              </Text>
              <Text style={styles.cardValue}>
                Low {Math.round(item.minTemp)}°C
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 16,
  },
  list: {
    paddingBottom: 32,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  cardDate: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 8,
  },
  cardDescription: {
    color: "#475569",
    marginBottom: 16,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2563eb",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#2563eb",
  },
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  buttonText: {
    color: "#1d4ed8",
    fontWeight: "700",
    fontSize: 16,
  },
  loadingText: {
    marginTop: 16,
    color: "#ffffff",
    fontSize: 16,
  },
  errorText: {
    color: "#f8fafc",
    fontSize: 16,
    textAlign: "center",
  },
});
